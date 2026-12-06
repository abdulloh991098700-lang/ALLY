/* ALLY international language layer.
   Core interface strings are translated locally; English is the fallback.
   Add a new locale by adding it to LANGUAGES and translating STRINGS.
*/
(() => {
  const LANGUAGES = [
    ["en","English"],["uz","O‘zbekcha"],["ru","Русский"],["es","Español"],
    ["fr","Français"],["de","Deutsch"],["pt","Português"],["ar","العربية"],
    ["hi","हिन्दी"],["zh","简体中文"],["ja","日本語"],["ko","한국어"],
    ["tr","Türkçe"],["id","Bahasa Indonesia"],["it","Italiano"],["bn","বাংলা"]
  ];
  // Each phrase stores translations in the same order as LANGUAGES.
  const STRINGS = {
    "Explore tools":["Explore tools","Asboblarni ko‘rish","Инструменты","Explorar herramientas","Explorer les outils","Tools entdecken","Explorar ferramentas","استكشف الأدوات","टूल देखें","探索工具","ツールを見る","도구 둘러보기","Araçları keşfet","Jelajahi alat","Esplora strumenti","টুল দেখুন"],
    "Workspace":["Workspace","Ish maydoni","Рабочая область","Espacio de trabajo","Espace de travail","Arbeitsbereich","Área de trabalho","مساحة العمل","कार्यस्थल","工作区","ワークスペース","작업 공간","Çalışma alanı","Ruang kerja","Area di lavoro","কর্মক্ষেত্র"],
    "About":["About","Biz haqimizda","О платформе","Acerca de","À propos","Über uns","Sobre","حول","परिचय","关于","概要","소개","Hakkında","Tentang","Informazioni","পরিচিতি"],
    "Everything you need.":["Everything you need.","Sizga kerak bo‘lgan hamma narsa.","Всё, что вам нужно.","Todo lo que necesitas.","Tout ce qu’il vous faut.","Alles, was du brauchst.","Tudo o que você precisa.","كل ما تحتاجه.","आपकी हर ज़रूरत।","你需要的一切。","必要なものをすべて。","필요한 모든 것.","İhtiyacınız olan her şey.","Semua yang Anda butuhkan.","Tutto ciò che ti serve.","আপনার যা কিছু দরকার।"],
    "All in one place.":["All in one place.","Barchasi bir joyda.","Всё в одном месте.","Todo en un solo lugar.","Tout au même endroit.","Alles an einem Ort.","Tudo em um só lugar.","كل شيء في مكان واحد.","सब कुछ एक ही जगह।","尽在一处。","すべてを一か所に。","모든 것을 한곳에.","Hepsi tek bir yerde.","Semua dalam satu tempat.","Tutto in un unico posto.","সব এক জায়গায়।"],
    "Build a business website, explore useful code and get everyday tasks done — all in one place.":["Build a business website, explore useful code and get everyday tasks done — all in one place.","Biznes sayti yarating, foydali kodlarni o‘rganing va kundalik ishlarni bir joyda bajaring.","Создавайте сайты для бизнеса, изучайте полезный код и решайте повседневные задачи в одном месте.","Crea una web para tu negocio, explora código útil y resuelve tareas diarias en un solo lugar.","Créez un site professionnel, explorez du code utile et gérez vos tâches quotidiennes au même endroit.","Erstelle eine Geschäftswebsite, entdecke nützlichen Code und erledige Alltagsaufgaben an einem Ort.","Crie um site comercial, explore códigos úteis e resolva tarefas diárias em um só lugar.","أنشئ موقعًا لنشاطك التجاري واستكشف الأكواد المفيدة وأنجز مهامك اليومية في مكان واحد.","व्यवसाय वेबसाइट बनाएँ, उपयोगी कोड देखें और रोज़मर्रा के काम एक ही जगह करें।","创建企业网站、探索实用代码，并在一个地方完成日常任务。","ビジネスサイトを作成し、便利なコードを見つけ、日々の作業を一か所で。","비즈니스 웹사이트를 만들고 유용한 코드를 살펴보며 일상 업무를 한곳에서 처리하세요.","İşletme sitesi oluşturun, yararlı kodları keşfedin ve günlük işlerinizi tek yerde halledin.","Buat situs bisnis, jelajahi kode yang berguna, dan selesaikan tugas harian di satu tempat.","Crea un sito aziendale, esplora codice utile e completa le attività quotidiane in un unico posto.","ব্যবসার ওয়েবসাইট তৈরি করুন, দরকারি কোড দেখুন এবং দৈনন্দিন কাজ এক জায়গায় করুন।"],
    "What do you want to do today? Try “word counter”":["What do you want to do today? Try “word counter”","Bugun nima qilmoqchisiz? Masalan, “so‘z sanagich”","Что хотите сделать сегодня? Например, «счётчик слов»","¿Qué quieres hacer hoy? Prueba «contador de palabras»","Que voulez-vous faire aujourd’hui ? Essayez « compteur de mots »","Was möchtest du heute tun? Probiere „Wörter zählen“","O que você quer fazer hoje? Experimente “contador de palavras”","ماذا تريد أن تفعل اليوم؟ جرّب «عداد الكلمات»","आज आप क्या करना चाहते हैं? “शब्द गिनें” आज़माएँ","今天想做什么？试试“字数统计”","今日は何をしますか？「文字数カウント」を試してください","오늘 무엇을 할까요? ‘단어 수 세기’를 사용해 보세요","Bugün ne yapmak istersiniz? “Kelime sayacı”nı deneyin","Apa yang ingin Anda lakukan hari ini? Coba “penghitung kata”","Cosa vuoi fare oggi? Prova “contatore parole”","আজ কী করতে চান? “শব্দ গণনা” চেষ্টা করুন"],
    "Text tools":["Text tools","Matn asboblari","Работа с текстом","Herramientas de texto","Outils de texte","Textwerkzeuge","Ferramentas de texto","أدوات النص","टेक्स्ट टूल","文本工具","テキストツール","텍스트 도구","Metin araçları","Alat teks","Strumenti di testo","টেক্সট টুল"],
    "Developer tools":["Developer tools","Dasturchi asboblari","Инструменты разработчика","Herramientas de desarrollo","Outils développeur","Entwicklertools","Ferramentas para desenvolvedores","أدوات المطورين","डेवलपर टूल","开发者工具","開発者ツール","개발자 도구","Geliştirici araçları","Alat pengembang","Strumenti per sviluppatori","ডেভেলপার টুল"],
    "Calculators":["Calculators","Hisoblagichlar","Калькуляторы","Calculadoras","Calculateurs","Rechner","Calculadoras","الحاسبات","कैलकुलेटर","计算器","計算機","계산기","Hesap makineleri","Kalkulator","Calcolatrici","ক্যালকুলেটর"],
    "Color tools":["Color tools","Rang asboblari","Работа с цветом","Herramientas de color","Outils de couleur","Farbwerkzeuge","Ferramentas de cor","أدوات الألوان","रंग टूल","颜色工具","カラー ツール","색상 도구","Renk araçları","Alat warna","Strumenti colore","রঙের টুল"],
    "Build your own website":["Build your own website","O‘z saytingizni yarating","Создайте свой сайт","Crea tu propio sitio web","Créez votre propre site web","Erstelle deine eigene Website","Crie seu próprio site","أنشئ موقعك الإلكتروني","अपनी वेबसाइट बनाएँ","创建你的网站","自分のウェブサイトを作成","나만의 웹사이트 만들기","Kendi web sitenizi oluşturun","Buat situs web sendiri","Crea il tuo sito web","নিজের ওয়েবসাইট তৈরি করুন"],
    "Create a shop, cafe, barber or service website with a live preview.":["Create a shop, cafe, barber or service website with a live preview.","Do‘kon, kafe, sartaroshxona yoki xizmat sayti yarating va darhol ko‘ring.","Создайте сайт магазина, кафе, барбершопа или услуг с предпросмотром.","Crea una web para tienda, cafetería, barbería o servicios con vista previa.","Créez un site pour boutique, café, barbier ou services avec aperçu.","Erstelle eine Shop-, Café-, Friseur- oder Dienstleistungswebsite mit Vorschau.","Crie um site para loja, café, barbearia ou serviços com pré-visualização.","أنشئ موقع متجر أو مقهى أو حلاق أو خدمات مع معاينة مباشرة.","लाइव प्रीव्यू के साथ दुकान, कैफ़े, सैलून या सेवा वेबसाइट बनाएँ।","创建商店、咖啡馆、理发店或服务网站，并实时预览。","ショップ、カフェ、美容室、サービスのサイトをプレビュー付きで作成。","실시간 미리보기로 상점, 카페, 이발소 또는 서비스 웹사이트를 만드세요.","Canlı önizlemeyle mağaza, kafe, berber veya hizmet sitesi oluşturun.","Buat situs toko, kafe, pangkas rambut, atau layanan dengan pratinjau langsung.","Crea un sito per negozio, bar, barberia o servizi con anteprima.","লাইভ প্রিভিউসহ দোকান, ক্যাফে, সেলুন বা সার্ভিস ওয়েবসাইট তৈরি করুন।"],
    "Open ALLY Studio →":["Open ALLY Studio →","ALLY Studio’ni ochish →","Открыть ALLY Studio →","Abrir ALLY Studio →","Ouvrir ALLY Studio →","ALLY Studio öffnen →","Abrir ALLY Studio →","افتح ALLY Studio →","ALLY Studio खोलें →","打开 ALLY Studio →","ALLY Studioを開く →","ALLY Studio 열기 →","ALLY Studio'yu aç →","Buka ALLY Studio →","Apri ALLY Studio →","ALLY Studio খুলুন →"],
    "Telegram bot library":["Telegram bot library","Telegram botlar kutubxonasi","Библиотека Telegram-ботов","Biblioteca de bots de Telegram","Bibliothèque de bots Telegram","Telegram-Bot-Bibliothek","Biblioteca de bots do Telegram","مكتبة بوتات تيليجرام","टेलीग्राम बॉट लाइब्रेरी","Telegram 机器人库","Telegramボットライブラリ","텔레그램 봇 라이브러리","Telegram bot kütüphanesi","Pustaka bot Telegram","Libreria bot Telegram","টেলিগ্রাম বট লাইব্রেরি"],
    "Explore bot templates →":["Explore bot templates →","Bot namunalarini ko‘rish →","Посмотреть шаблоны ботов →","Explorar plantillas de bots →","Explorer les modèles de bots →","Bot-Vorlagen entdecken →","Explorar modelos de bots →","استكشف قوالب البوتات →","बॉट टेम्पलेट देखें →","浏览机器人模板 →","ボットテンプレートを見る →","봇 템플릿 둘러보기 →","Bot şablonlarını keşfet →","Jelajahi templat bot →","Esplora i modelli di bot →","বট টেমপ্লেট দেখুন →"],
    "Explore free tools":["Explore free tools","Bepul asboblarni ko‘rish","Бесплатные инструменты","Explorar herramientas gratis","Explorer les outils gratuits","Kostenlose Tools entdecken","Explorar ferramentas grátis","استكشف الأدوات المجانية","मुफ़्त टूल देखें","探索免费工具","無料ツールを見る","무료 도구 둘러보기","Ücretsiz araçları keşfet","Jelajahi alat gratis","Esplora gli strumenti gratuiti","বিনামূল্যের টুল দেখুন"],
    "Useful little helpers, ready whenever you are.":["Useful little helpers, ready whenever you are.","Kerakli yordamchi vositalar doim tayyor.","Полезные инструменты всегда под рукой.","Pequeñas herramientas útiles, listas cuando las necesites.","Des outils pratiques, prêts quand vous en avez besoin.","Nützliche Helfer, jederzeit verfügbar.","Ferramentas úteis, prontas quando você precisar.","أدوات مفيدة جاهزة متى احتجتها.","उपयोगी टूल, जब चाहें तैयार।","实用小工具，随时为你服务。","便利なツールをいつでも利用できます。","필요할 때 바로 쓸 수 있는 유용한 도구.","İhtiyacınız olduğunda hazır kullanışlı araçlar.","Alat praktis yang siap digunakan kapan saja.","Piccoli strumenti utili, pronti quando servono.","দরকারি ছোট টুল, সবসময় প্রস্তুত।"],
    "Word Counter":["Word Counter","So‘z sanagich","Счётчик слов","Contador de palabras","Compteur de mots","Wortzähler","Contador de palavras","عداد الكلمات","शब्द गणक","字数统计","文字数カウンター","단어 수 세기","Kelime sayacı","Penghitung kata","Contatore parole","শব্দ গণনা"],
    "Case Converter":["Case Converter","Harf registrini o‘zgartirish","Изменение регистра","Convertidor de mayúsculas","Convertisseur de casse","Groß-/Kleinschreibung","Conversor de maiúsculas","تحويل حالة الأحرف","अक्षर केस बदलें","大小写转换","大文字・小文字変換","대소문자 변환","Büyük/küçük harf dönüştürücü","Pengubah huruf","Converti maiuscole/minuscole","অক্ষরের ধরন পরিবর্তন"],
    "JSON Formatter":["JSON Formatter","JSON formatlagich","Форматирование JSON","Formateador JSON","Formateur JSON","JSON-Formatierer","Formatador JSON","منسق JSON","JSON फ़ॉर्मेटर","JSON 格式化","JSONフォーマッター","JSON 포맷터","JSON biçimlendirici","Pemformat JSON","Formattatore JSON","JSON ফরম্যাটার"],
    "URL Encoder":["URL Encoder","URL kodlagich","Кодировщик URL","Codificador URL","Encodeur URL","URL-Kodierer","Codificador de URL","ترميز URL","URL एन्कोडर","URL 编码器","URLエンコーダー","URL 인코더","URL kodlayıcı","Pengode URL","Codificatore URL","URL এনকোডার"],
    "Base64 Converter":["Base64 Converter","Base64 konvertor","Конвертер Base64","Convertidor Base64","Convertisseur Base64","Base64-Konverter","Conversor Base64","محول Base64","Base64 कनवर्टर","Base64 转换器","Base64変換","Base64 변환기","Base64 dönüştürücü","Konverter Base64","Convertitore Base64","Base64 কনভার্টার"],
    "Percentage Calculator":["Percentage Calculator","Foiz kalkulyatori","Калькулятор процентов","Calculadora de porcentajes","Calculateur de pourcentage","Prozentrechner","Calculadora de porcentagem","حاسبة النسبة المئوية","प्रतिशत कैलकुलेटर","百分比计算器","パーセント計算機","백분율 계산기","Yüzde hesaplayıcı","Kalkulator persentase","Calcolatore percentuale","শতাংশ ক্যালকুলেটর"],
    "Unit Converter":["Unit Converter","O‘lchov birliklari konvertori","Конвертер единиц","Conversor de unidades","Convertisseur d’unités","Einheitenumrechner","Conversor de unidades","محول الوحدات","इकाई परिवर्तक","单位换算器","単位変換","단위 변환기","Birim dönüştürücü","Konverter satuan","Convertitore di unità","একক রূপান্তরক"],
    "Color Studio":["Color Studio","Rang studiyasi","Цветовая студия","Estudio de color","Studio couleur","Farbstudio","Estúdio de cores","استوديو الألوان","रंग स्टूडियो","颜色工作室","カラースタジオ","컬러 스튜디오","Renk stüdyosu","Studio warna","Studio colori","রঙ স্টুডিও"],
    "A little more focus.":["A little more focus.","Biroz ko‘proq diqqat.","Больше концентрации.","Un poco más de enfoque.","Un peu plus de concentration.","Mehr Fokus.","Um pouco mais de foco.","مزيد من التركيز.","थोड़ा अधिक ध्यान।","更专注一点。","もっと集中。","조금 더 집중하세요.","Biraz daha odaklanma.","Lebih fokus.","Un po' più di concentrazione.","আরও একটু মনোযোগ।"],
    "A lot more done.":["A lot more done.","Ancha ko‘proq natija.","Гораздо больше сделано.","Mucho más hecho.","Beaucoup plus accompli.","Viel mehr geschafft.","Muito mais realizado.","إنجاز المزيد بكثير.","बहुत अधिक काम पूरा।","完成更多事情。","もっと多くを達成。","훨씬 더 많은 일을 해내세요.","Çok daha fazlasını tamamlayın.","Lebih banyak yang selesai.","Molto più lavoro completato.","অনেক বেশি কাজ সম্পন্ন।"],
    "Less switching.":["Less switching.","Kamroq almashish.","Меньше переключений.","Menos cambios.","Moins de changements.","Weniger Wechsel.","Menos trocas.","تنقل أقل بين الأدوات.","कम बदलाव।","减少切换。","切り替えを減らす。","전환을 줄이세요.","Daha az geçiş.","Lebih sedikit berpindah.","Meno passaggi.","কম переключение।"],
    "More creating.":["More creating.","Ko‘proq yaratish.","Больше творчества.","Más creación.","Plus de création.","Mehr gestalten.","Mais criação.","مزيد من الإبداع.","अधिक निर्माण।","创造更多。","もっと創造。","더 많이 만들어 보세요.","Daha fazla üretim.","Lebih banyak berkarya.","Più creazione.","আরও তৈরি করুন।"],
    "Close":["Close","Yopish","Закрыть","Cerrar","Fermer","Schließen","Fechar","إغلاق","बंद करें","关闭","閉じる","닫기","Kapat","Tutup","Chiudi","বন্ধ করুন"],
    "Back to ALLY":["Back to ALLY","ALLY’ga qaytish","Назад в ALLY","Volver a ALLY","Retour à ALLY","Zurück zu ALLY","Voltar ao ALLY","العودة إلى ALLY","ALLY पर वापस जाएँ","返回 ALLY","ALLYに戻る","ALLY로 돌아가기","ALLY'ye dön","Kembali ke ALLY","Torna ad ALLY","ALLY-তে ফিরে যান"],
    "Your business deserves":["Your business deserves","Biznesingiz munosib","Ваш бизнес заслуживает","Tu negocio merece","Votre entreprise mérite","Dein Unternehmen verdient","Seu negócio merece","عملك يستحق","आपका व्यवसाय योग्य है","你的企业值得拥有","あなたのビジネスにふさわしい","비즈니스에 어울리는","İşletmeniz bunu hak ediyor","Bisnis Anda layak mendapatkan","La tua attività merita","আপনার ব্যবসার প্রাপ্য"],
    "its own website.":["its own website.","o‘z veb-saytiga ega bo‘lishni.","собственный сайт.","su propio sitio web.","son propre site web.","eine eigene Website.","seu próprio site.","موقعه الإلكتروني الخاص.","अपनी वेबसाइट।","拥有自己的网站。","独自のウェブサイト。","자체 웹사이트.","kendi web sitesini.","situs web sendiri.","il proprio sito web.","নিজস্ব ওয়েবসাইট।"],
    "Choose a business template":["Choose a business template","Biznes shablonini tanlang","Выберите шаблон бизнеса","Elige una plantilla de negocio","Choisissez un modèle professionnel","Wähle eine Geschäftsvorlage","Escolha um modelo de negócio","اختر قالبًا لنشاطك التجاري","व्यवसाय टेम्पलेट चुनें","选择业务模板","ビジネステンプレートを選択","비즈니스 템플릿 선택","İşletme şablonu seçin","Pilih templat bisnis","Scegli un modello aziendale","ব্যবসার টেমপ্লেট বেছে নিন"],
    "Customize your website":["Customize your website","Saytingizni sozlang","Настройте свой сайт","Personaliza tu sitio web","Personnalisez votre site web","Passe deine Website an","Personalize seu site","خصص موقعك الإلكتروني","अपनी वेबसाइट अनुकूलित करें","自定义网站","ウェブサイトをカスタマイズ","웹사이트 맞춤 설정","Web sitenizi özelleştirin","Sesuaikan situs web","Personalizza il tuo sito","ওয়েবসাইট কাস্টমাইজ করুন"],
    "Live preview":["Live preview","Jonli ko‘rinish","Предпросмотр","Vista previa","Aperçu en direct","Live-Vorschau","Pré-visualização","معاينة مباشرة","लाइव प्रीव्यू","实时预览","ライブプレビュー","실시간 미리보기","Canlı önizleme","Pratinjau langsung","Anteprima dal vivo","লাইভ প্রিভিউ"]
  };
  const localeKey = "ally-language";
  const translate = (text, locale) => {
    const row = STRINGS[text];
    if (!row) return text;
    const index = LANGUAGES.findIndex(x => x[0] === locale);
    return row[index] || text;
  };
  function apply(locale) {
    if (!LANGUAGES.some(x => x[0] === locale)) locale = "en";
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-ally-original]").forEach(el => {
      if (el.dataset.allyOriginal) el.textContent = el.dataset.allyOriginal;
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const source = node.__allyOriginal || node.nodeValue;
      const original = source.trim();
      if (!original) return;
      if (!node.__allyOriginal) node.__allyOriginal = source;
      const leading = source.match(/^\\s*/)[0];
      const trailing = source.match(/\\s*$/)[0];
      node.nodeValue = leading + translate(original, locale) + trailing;
    });
    document.querySelectorAll("[placeholder]").forEach(el => {
      if (!el.dataset.allyPlaceholder) el.dataset.allyPlaceholder = el.placeholder;
      el.placeholder = translate(el.dataset.allyPlaceholder, locale);
    });
    document.querySelectorAll("[aria-label]").forEach(el => {
      if (!el.dataset.allyAria) el.dataset.allyAria = el.getAttribute("aria-label");
      el.setAttribute("aria-label", translate(el.dataset.allyAria, locale));
    });
    document.querySelectorAll(".ally-language").forEach(select => select.value = locale);
    try { localStorage.setItem(localeKey, locale); } catch (_) {}
  }
  function setup() {
    let saved = "en";
    try { saved = localStorage.getItem(localeKey) || "en"; } catch (_) {}
    const existing = document.querySelector("select.lang");
    let selectors = [...document.querySelectorAll(".ally-language")];
    if (existing && !existing.classList.contains("ally-language")) {
      existing.classList.add("ally-language");
      selectors.push(existing);
    }
    if (!selectors.length) {
      const header = document.querySelector(".top .shell") || document.querySelector(".topbar .wrap");
      if (header) {
        const select = document.createElement("select");
        select.className = "lang ally-language";
        select.setAttribute("aria-label","Language");
        select.style.cssText = "background:#151a2a;border:1px solid #38415d;color:#e7edff;padding:8px 10px;border-radius:10px;max-width:150px;margin-left:12px";
        header.appendChild(select);
        selectors = [select];
      }
    }
    selectors.forEach(select => {
      select.innerHTML = LANGUAGES.map(([code,name]) => '<option value="'+code+'">'+name+'</option>').join("");
      select.addEventListener("change", () => apply(select.value));
    });
    apply(saved);
    // Re-translate text inserted later by the tool dialogs and website preview.
    const observer = new MutationObserver(records => {
      const locale = document.querySelector(".ally-language")?.value || saved;
      const translateTree = root => {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(node => {
          const source = node.__allyOriginal || node.nodeValue;
          const trimmed = source.trim();
          if (!trimmed) return;
          if (!node.__allyOriginal) node.__allyOriginal = source;
          const lead = source.match(/^\\s*/)[0], tail = source.match(/\\s*$/)[0];
          node.nodeValue = lead + translate(trimmed, locale) + tail;
        });
      };
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
          const source = node.nodeValue, trimmed = source.trim();
          if (trimmed) {
            node.__allyOriginal = source;
            node.nodeValue = source.replace(trimmed, translate(trimmed, locale));
          }
        } else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node);
      }));
    });
    observer.observe(document.body,{childList:true,subtree:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",setup,{once:true});
  else setup();
  window.ALLY_LANGUAGES = LANGUAGES.map(([code,name])=>({code,name}));
})();