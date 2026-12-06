// ALLY public storefront checkout endpoint.
// Deploy with: supabase functions deploy create-checkout
// Required Supabase Edge Function secrets: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
// This endpoint creates an unpaid order only. It does not process payments.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function response(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return response({ error: "Method not allowed" }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) return response({ error: "Server is not configured" }, 500);

    const body = await req.json();
    // Honeypot field: legitimate forms leave this empty.
    if (typeof body.website !== "string" || body.website.length > 0) {
      return response({ error: "Request rejected" }, 400);
    }

    const siteId = String(body.site_id || "");
    const customerName = String(body.customer_name || "").trim();
    const customerPhone = String(body.customer_phone || "").trim();
    const customerNote = String(body.customer_note || "").trim().slice(0, 1000);
    const items = Array.isArray(body.items) ? body.items : [];

    if (!/^[0-9a-f-]{36}$/i.test(siteId)) return response({ error: "Invalid website" }, 400);
    if (customerName.length < 2 || customerName.length > 120) return response({ error: "Enter a valid name" }, 400);
    if (customerPhone.length < 3 || customerPhone.length > 40) return response({ error: "Enter a valid contact number" }, 400);
    if (items.length < 1 || items.length > 30) return response({ error: "Cart must contain 1–30 items" }, 400);

    const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
    const { data: site, error: siteError } = await admin
      .from("sites").select("id, workspace_id, status, currency")
      .eq("id", siteId).maybeSingle();
    if (siteError) throw siteError;
    if (!site || site.status !== "published") return response({ error: "Website is not available for orders" }, 404);

    const quantities = new Map<string, number>();
    for (const item of items) {
      const productId = String(item.product_id || "");
      const quantity = Number(item.quantity);
      if (!/^[0-9a-f-]{36}$/i.test(productId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
        return response({ error: "Invalid cart item" }, 400);
      }
      quantities.set(productId, (quantities.get(productId) || 0) + quantity);
    }
    const ids = [...quantities.keys()];
    const { data: products, error: productsError } = await admin
      .from("products").select("id, name, price, currency, is_available, site_id, workspace_id")
      .in("id", ids).eq("site_id", siteId).eq("workspace_id", site.workspace_id).eq("is_available", true);
    if (productsError) throw productsError;
    if (!products || products.length !== ids.length) return response({ error: "One or more products are unavailable" }, 400);

    const currency = site.currency || products[0]?.currency || "USD";
    if (products.some(p => p.currency !== currency)) return response({ error: "Cart currency mismatch" }, 400);
    const orderItems = products.map(p => ({
      product_id: p.id,
      product_name: p.name,
      quantity: quantities.get(p.id)!,
      unit_price: Number(p.price),
    }));
    const total = orderItems.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);
    if (!Number.isFinite(total) || total < 0) return response({ error: "Invalid order total" }, 400);

    const { data: order, error: orderError } = await admin.from("orders").insert({
      workspace_id: site.workspace_id,
      site_id: site.id,
      customer_name: customerName,
      customer_phone: customerPhone,
      customer_note: customerNote,
      status: "new",
      total_amount: total,
      currency,
    }).select("id, status, total_amount, currency, created_at").single();
    if (orderError) throw orderError;

    const rows = orderItems.map(item => ({ ...item, order_id: order.id }));
    const { error: itemError } = await admin.from("order_items").insert(rows);
    if (itemError) {
      await admin.from("orders").delete().eq("id", order.id);
      throw itemError;
    }
    return response({ order: { id: order.id, status: order.status, total: order.total_amount, currency: order.currency, created_at: order.created_at } }, 201);
  } catch (error) {
    console.error("create-checkout failed", error);
    return response({ error: "Could not create order" }, 500);
  }
});
