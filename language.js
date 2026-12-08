(() => {
  const LANGS = [
    ["ru","Русский"],["en","English"],["zh","中文"],["hi","हिन्दी"],["es","Español"],
    ["ar","العربية"],["fr","Français"],["pt","Português"],["bn","বাংলা"],["id","Bahasa Indonesia"],["ur","اردو"]
  ];
  // Curated, editable translations for the SUPCOROS website. Russian remains the source language.
  const R = {
    "Главная":["Home","首页","होम","Inicio","الرئيسية","Accueil","Início","হোম","Beranda","ہوم"],
    "Каталог":["Catalog","产品目录","कैटलॉग","Catálogo","الكتالوج","Catalogue","Catálogo","ক্যাটালগ","Katalog","کیٹلاگ"],
    "О бренде":["About the brand","品牌介绍","ब्रांड के बारे में","Sobre la marca","عن العلامة التجارية","À propos de la marque","Sobre a marca","ব্র্যান্ড সম্পর্কে","Tentang merek","برانڈ کے بارے میں"],
    "Криотехнология":["Cryotechnology","低温冷冻技术","क्रायोटेक्नोलॉजी","Criotecnología","تقنية التبريد","Cryotechnologie","Criotecnologia","ক্রায়োটেকনোলজি","Krioteknologi","کرائیو ٹیکنالوجی"],
    "Природа":["Nature","自然","प्रकृति","Naturaleza","الطبيعة","Nature","Natureza","প্রকৃতি","Alam","فطرت"],
    "Подарочная карта":["Gift card","礼品卡","उपहार कार्ड","Tarjeta regalo","بطاقة هدية","Carte cadeau","Cartão-presente","উপহার কার্ড","Kartu hadiah","گفٹ کارڈ"],
    "Лояльность":["Loyalty","会员计划","वफादारी कार्यक्रम","Fidelidad","الولاء","Fidélité","Fidelidade","লয়্যালটি","Loyalitas","وفاداری"],
    "Доставка":["Delivery","配送","डिलीवरी","Envío","التوصيل","Livraison","Entrega","ডেলিভারি","Pengiriman","ترسیل"],
    "Контакты":["Contact","联系","संपर्क","Contacto","اتصل بنا","Contact","Contato","যোগাযোগ","Kontak","رابطہ"],
    "Найти свой состав ↗":["Find your blend ↗","找到适合您的配方 ↗","अपना मिश्रण खोजें ↗","Encuentra tu fórmula ↗","اكتشف تركيبتك ↗","Trouver votre formule ↗","Encontre sua fórmula ↗","আপনার উপাদান খুঁজুন ↗","Temukan racikan Anda ↗","اپنا فارمولا تلاش کریں ↗"],
    "ПРИРОДА И КРИОТЕХНОЛОГИЯ":["NATURE AND CRYOTECHNOLOGY","自然与低温技术","प्रकृति और क्रायोटेक्नोलॉजी","NATURALEZA Y CRIOTECNOLOGÍA","الطبيعة وتقنية التبريد","NATURE ET CRYOTECHNOLOGIE","NATUREZA E CRIOTECNOLOGIA","প্রকৃতি ও ক্রায়োটেকনোলজি","ALAM DAN KRIOTEKNOLOGI","فطرت اور کرائیو ٹیکنالوجی"],
    "Сила природы.":["The power of nature.","自然的力量。","प्रकृति की शक्ति।","La fuerza de la naturaleza.","قوة الطبيعة.","La force de la nature.","A força da natureza.","প্রকৃতির শক্তি।","Kekuatan alam.","قدرت کی طاقت۔"],
    "В каждой":["In every","蕴藏于每一","हर","En cada","في كل","Dans chaque","Em cada","প্রতিটি","Dalam setiap","ہر"],
    "частице.":["particle.","微粒之中。","कण में।","partícula.","جسيم.","particule.","partícula.","কণায়।","partikel.","ذرے میں۔"],
    "Натуральные криокомплексы SUPCOROS. Растительные ингредиенты и бережный подход к вашему ежедневному рациону.":["Natural SUPCOROS cryocomplexes. Plant-based ingredients and a thoughtful approach to your daily diet.","SUPCOROS天然冷冻复合配方。植物成分，以细致周到的方式融入日常饮食。","प्राकृतिक SUPCOROS क्रायोकॉम्प्लेक्स। पौधों से प्राप्त सामग्री और आपके दैनिक आहार के प्रति सावधान दृष्टिकोण।","Criocomplejos naturales SUPCOROS. Ingredientes vegetales y un enfoque cuidadoso para su alimentación diaria.","مركبات SUPCOROS الطبيعية. مكونات نباتية ونهج مدروس لنظامك الغذائي اليومي.","Cryocomplexes naturels SUPCOROS. Ingrédients végétaux et approche attentive de votre alimentation quotidienne.","Criocomplexos naturais SUPCOROS. Ingredientes vegetais e uma abordagem cuidadosa à sua alimentação diária.","প্রাকৃতিক SUPCOROS ক্রায়োকমপ্লেক্স। উদ্ভিজ্জ উপাদান এবং দৈনন্দিন খাদ্যের প্রতি যত্নশীল দৃষ্টিভঙ্গি।","Kriokompleks alami SUPCOROS. Bahan nabati dan pendekatan cermat untuk pola makan harian Anda.","قدرتی SUPCOROS کرائیو کمپلیکس۔ نباتاتی اجزاء اور روزمرہ غذا کے لیے محتاط انداز۔"],
    "Смотреть продукты":["Explore products","查看产品","उत्पाद देखें","Ver productos","استكشف المنتجات","Voir les produits","Ver produtos","পণ্য দেখুন","Lihat produk","مصنوعات دیکھیں"],
    "Натуральные ингредиенты":["Natural ingredients","天然成分","प्राकृतिक सामग्री","Ingredientes naturales","مكونات طبيعية","Ingrédients naturels","Ingredientes naturais","প্রাকৃতিক উপাদান","Bahan alami","قدرتی اجزاء"],
    "Создано по криотехнологии":["Made using cryotechnology","采用低温技术制成","क्रायोटेक्नोलॉजी से निर्मित","Elaborado con criotecnología","مصنوع بتقنية التبريد","Élaboré par cryotechnologie","Produzido com criotecnologia","ক্রায়োটেকনোলজিতে তৈরি","Dibuat dengan krioteknologi","کرائیو ٹیکنالوجی سے تیار کردہ"],
    "Без искусственных добавок":["No artificial additives","不含人工添加剂","कृत्रिम योजक नहीं","Sin aditivos artificiales","خالٍ من الإضافات الصناعية","Sans additifs artificiels","Sem aditivos artificiais","কৃত্রিম সংযোজনমুক্ত","Tanpa bahan tambahan buatan","مصنوعی اضافے کے بغیر"],
    "ПРОДУКТЫ SUPCOROS":["SUPCOROS PRODUCTS","SUPCOROS 产品","SUPCOROS उत्पाद","PRODUCTOS SUPCOROS","منتجات SUPCOROS","PRODUITS SUPCOROS","PRODUTOS SUPCOROS","SUPCOROS পণ্য","PRODUK SUPCOROS","SUPCOROS مصنوعات"],
    "Зелень, ягоды, проростки и белковые сочетания. Познакомьтесь с составами и найдите свой вкус.":["Greens, berries, sprouts and protein blends. Explore the formulas and find your favourite.","绿叶蔬菜、浆果、芽苗与蛋白质组合。了解不同配方，找到适合自己的风味。","साग, बेरी, अंकुर और प्रोटीन मिश्रण। फ़ॉर्मूले जानें और अपना पसंदीदा चुनें।","Verduras, bayas, brotes y combinaciones con proteínas. Descubra las fórmulas y encuentre su favorita.","الخضروات الورقية والتوت والبراعم ومزيج البروتين. تعرّف على التركيبات واختر ما يناسبك.","Légumes verts, baies, pousses et associations protéinées. Découvrez les formules et trouvez votre préférée.","Verduras, frutas vermelhas, brotos e combinações proteicas. Conheça as fórmulas e encontre a sua favorita.","শাকসবজি, বেরি, অঙ্কুর ও প্রোটিনের মিশ্রণ। ফর্মুলাগুলো জানুন এবং পছন্দেরটি বেছে নিন।","Sayuran hijau, beri, kecambah, dan kombinasi protein. Kenali formulanya dan temukan pilihan Anda.","سبزیاں، بیریز، کونپلیں اور پروٹین کے امتزاج۔ فارمولے جانیں اور اپنی پسند منتخب کریں۔"],
    "Все продукты →":["All products →","所有产品 →","सभी उत्पाद →","Todos los productos →","كل المنتجات →","Tous les produits →","Todos os produtos →","সব পণ্য →","Semua produk →","تمام مصنوعات →"],
    "Состав и описание":["Ingredients and details","成分与说明","सामग्री और विवरण","Ingredientes y descripción","المكونات والتفاصيل","Composition et description","Composição e descrição","উপাদান ও বিবরণ","Komposisi dan deskripsi","اجزاء اور تفصیل"],
    "Узнать о технологии →":["Discover the technology →","了解这项技术 →","तकनीक के बारे में जानें →","Conocer la tecnología →","اكتشف التقنية →","Découvrir la technologie →","Conheça a tecnologia →","প্রযুক্তি সম্পর্কে জানুন →","Pelajari teknologinya →","ٹیکنالوجی کے بارے میں جانیں →"],
    "Познакомиться с SUPCOROS ↗":["Discover SUPCOROS ↗","了解 SUPCOROS ↗","SUPCOROS को जानें ↗","Conocer SUPCOROS ↗","تعرّف على SUPCOROS ↗","Découvrir SUPCOROS ↗","Conheça a SUPCOROS ↗","SUPCOROS সম্পর্কে জানুন ↗","Kenali SUPCOROS ↗","SUPCOROS سے تعارف ↗"],
    "Природа в основе.":["Nature at the core.","自然为本。","प्रकृति मूल में।","La naturaleza es la base.","الطبيعة في الأساس.","La nature au cœur.","A natureza como base.","প্রকৃতিই ভিত্তি।","Alam sebagai dasar.","فطرت بنیاد ہے۔"],
    "Наука в деталях.":["Science in every detail.","科学体现在细节。","हर विवरण में विज्ञान।","La ciencia en cada detalle.","العلم في كل التفاصيل.","La science dans chaque détail.","Ciência em cada detalhe.","প্রতিটি খুঁটিনাটিতে বিজ্ঞান।","Sains dalam setiap detail.","ہر تفصیل میں سائنس۔"],
    "Продукты":["Products","产品","उत्पाद","Productos","المنتجات","Produits","Produtos","পণ্য","Produk","مصنوعات"],
    "Доставка по России":["Delivery across Russia","俄罗斯境内配送","रूस भर में डिलीवरी","Envíos por Rusia","التوصيل في أنحاء روسيا","Livraison en Russie","Entrega em toda a Rússia","রাশিয়া জুড়ে ডেলিভারি","Pengiriman ke seluruh Rusia","روس بھر میں ترسیل"],
    "Розница и опт":["Retail and wholesale","零售与批发","खुदरा और थोक","Venta minorista y mayorista","التجزئة والجملة","Vente au détail et en gros","Varejo e atacado","খুচরা ও পাইকারি","Ritel dan grosir","پرچون اور تھوک"],
    "Пищевая продукция. Не является лекарственным средством.":["Food product. Not a medicinal product.","食品。本产品不是药品。","खाद्य उत्पाद। यह औषधीय उत्पाद नहीं है।","Producto alimenticio. No es un medicamento.","منتج غذائي، وليس دواءً.","Produit alimentaire. Ne constitue pas un médicament.","Produto alimentar. Não é um medicamento.","খাদ্যপণ্য। এটি কোনো ওষুধ নয়।","Produk pangan. Bukan produk obat.","غذائی مصنوعات۔ دوا نہیں ہے۔"],
    "Не заменяет полноценный рацион и лечение.":["Does not replace a balanced diet or medical treatment.","不能替代均衡饮食或医疗治疗。","संतुलित आहार या चिकित्सा का विकल्प नहीं है।","No sustituye una dieta equilibrada ni un tratamiento médico.","لا يغني عن نظام غذائي متوازن أو العلاج الطبي.","Ne remplace pas une alimentation équilibrée ni un traitement médical.","Não substitui uma alimentação equilibrada nem tratamento médico.","সুষম খাদ্য বা চিকিৎসার বিকল্প নয়।","Tidak menggantikan pola makan seimbang atau perawatan medis.","متوازن غذا یا طبی علاج کا متبادل نہیں۔"],
    "Главная / Продукты":["Home / Products","首页 / 产品","होम / उत्पाद","Inicio / Productos","الرئيسية / المنتجات","Accueil / Produits","Início / Produtos","হোম / পণ্য","Beranda / Produk","ہوم / مصنوعات"],
    "Подарочная карта SUPCOROS — подарок с природой внутри":["SUPCOROS Gift Card — a gift with nature inside","SUPCOROS 礼品卡——将自然作为礼物","SUPCOROS उपहार कार्ड — प्रकृति से भरा उपहार","Tarjeta regalo SUPCOROS: un regalo con naturaleza","بطاقة هدايا SUPCOROS — هدية من الطبيعة","Carte cadeau SUPCOROS — un cadeau inspiré par la nature","Cartão-presente SUPCOROS — um presente com a natureza","SUPCOROS উপহার কার্ড — প্রকৃতির ছোঁয়ায় উপহার","Kartu hadiah SUPCOROS — hadiah dengan sentuhan alam","SUPCOROS گفٹ کارڈ — فطرت سے بھرپور تحفہ"],
    "ПОДАРОК ОТ SUPCOROS":["A GIFT FROM SUPCOROS","来自 SUPCOROS 的礼物","SUPCOROS की ओर से उपहार","UN REGALO DE SUPCOROS","هدية من SUPCOROS","UN CADEAU DE SUPCOROS","UM PRESENTE DA SUPCOROS","SUPCOROS-এর উপহার","HADIAH DARI SUPCOROS","SUPCOROS کی جانب سے تحفہ"],
    "Желаемый номинал":["Preferred amount","选择金额","वांछित राशि","Importe deseado","القيمة المطلوبة","Montant souhaité","Valor desejado","পছন্দের মূল্য","Nominal yang diinginkan","مطلوبہ رقم"],
    "Для кого карта":["Who is the card for?","礼品卡送给谁？","कार्ड किसके लिए है?","¿Para quién es la tarjeta?","لمن هذه البطاقة؟","Pour qui est la carte ?","Para quem é o cartão?","কার্ডটি কার জন্য?","Untuk siapa kartu ini?","یہ کارڈ کس کے لیے ہے؟"],
    "Это подарок":["It's a gift","作为礼物","यह उपहार है","Es un regalo","إنها هدية","C'est un cadeau","É um presente","এটি উপহার","Ini hadiah","یہ تحفہ ہے"],
    "Для себя":["For myself","给自己","अपने लिए","Para mí","لنفسي","Pour moi","Para mim","নিজের জন্য","Untuk diri sendiri","اپنے لیے"],
    "Электронная почта получателя":["Recipient's email","收件人邮箱","प्राप्तकर्ता का ईमेल","Correo del destinatario","البريد الإلكتروني للمستلم","E-mail du destinataire","E-mail do destinatário","প্রাপকের ইমেইল","Email penerima","وصول کنندہ کا ای میل"],
    "Добавьте поздравление":["Add a greeting","添加祝福语","शुभकामना संदेश जोड़ें","Añada una felicitación","أضف تهنئة","Ajoutez un message","Adicione uma mensagem","শুভেচ্ছা যোগ করুন","Tambahkan ucapan","مبارک باد کا پیغام شامل کریں"],
    "Имя отправителя":["Sender's name","发送者姓名","प्रेषक का नाम","Nombre del remitente","اسم المرسل","Nom de l'expéditeur","Nome do remetente","প্রেরকের নাম","Nama pengirim","بھیجنے والے کا نام"],
    "Сообщить мне, когда подарочная карта будет подготовлена":["Notify me when the gift card is ready","礼品卡准备好后通知我","गिफ्ट कार्ड तैयार होने पर मुझे सूचित करें","Avíseme cuando la tarjeta esté lista","أبلغني عند تجهيز بطاقة الهدية","Me prévenir lorsque la carte sera prête","Avise-me quando o cartão estiver pronto","উপহার কার্ড প্রস্তুত হলে আমাকে জানান","Beri tahu saya saat kartu hadiah siap","کارڈ تیار ہونے پر مجھے اطلاع دیں"],
    "Желаемое время отправки":["Preferred sending time","希望发送时间","भेजने का पसंदीदा समय","Fecha de envío preferida","وقت الإرسال المفضل","Date d'envoi souhaitée","Data de envio desejada","পাঠানোর পছন্দের সময়","Waktu pengiriman yang diinginkan","بھیجنے کا پسندیدہ وقت"],
    "После согласования":["After confirmation","确认后","पुष्टि के बाद","Tras la confirmación","بعد التأكيد","Après confirmation","Após confirmação","নিশ্চিত হওয়ার পর","Setelah dikonfirmasi","تصدیق کے بعد"],
    "Выбрать дату позже":["Choose a later date","稍后选择日期","बाद की तारीख चुनें","Elegir una fecha posterior","اختر تاريخًا لاحقًا","Choisir une date ultérieure","Escolher uma data posterior","পরে তারিখ বেছে নিন","Pilih tanggal nanti","بعد کی تاریخ منتخب کریں"],
    "ОБСУДИТЬ ОФОРМЛЕНИЕ ↗":["DISCUSS YOUR ORDER ↗","咨询办理方式 ↗","ऑर्डर पर चर्चा करें ↗","CONSULTAR LA SOLICITUD ↗","ناقش تفاصيل الطلب ↗","DISCUTER DE LA COMMANDE ↗","FALAR SOBRE O PEDIDO ↗","অর্ডার নিয়ে আলোচনা ↗","DISKUSIKAN PESANAN ↗","آرڈر کے بارے میں بات کریں ↗"],
    "Подарок с природой внутри":["A gift inspired by nature","自然灵感之礼","प्रकृति से प्रेरित उपहार","Un regalo inspirado en la naturaleza","هدية مستوحاة من الطبيعة","Un cadeau inspiré par la nature","Um presente inspirado na natureza","প্রকৃতি থেকে অনুপ্রাণিত উপহার","Hadiah yang terinspirasi alam","فطرت سے متاثر تحفہ"],
    "Посмотреть каталог →":["View catalog →","查看产品目录 →","कैटलॉग देखें →","Ver catálogo →","عرض الكتالوج →","Voir le catalogue →","Ver catálogo →","ক্যাটালগ দেখুন →","Lihat katalog →","کیٹلاگ دیکھیں →"],
    "КАК ЭТО РАБОТАЕТ?":["HOW DOES IT WORK?","如何运作？","यह कैसे काम करता है?","¿CÓMO FUNCIONA?","كيف يعمل ذلك؟","COMMENT ÇA MARCHE ?","COMO FUNCIONA?","এটি কীভাবে কাজ করে?","BAGAIMANA CARANYA?","یہ کیسے کام کرتا ہے؟"],
    "ЧАСТЫЕ ВОПРОСЫ":["FREQUENTLY ASKED QUESTIONS","常见问题","अक्सर पूछे जाने वाले प्रश्न","PREGUNTAS FRECUENTES","الأسئلة الشائعة","QUESTIONS FRÉQUENTES","PERGUNTAS FREQUENTES","প্রায়শই জিজ্ঞাসিত প্রশ্ন","PERTANYAAN UMUM","اکثر پوچھے گئے سوالات"],
    "К продуктам ↗":["Explore products ↗","查看产品 ↗","उत्पाद देखें ↗","Ver productos ↗","استكشف المنتجات ↗","Voir les produits ↗","Ver produtos ↗","পণ্য দেখুন ↗","Lihat produk ↗","مصنوعات دیکھیں ↗"],
    "Состав":["Ingredients","成分","सामग्री","Ingredientes","المكونات","Composition","Composição","উপাদান","Komposisi","اجزاء"],
    "О продукте":["About the product","产品介绍","उत्पाद के बारे में","Sobre el producto","عن المنتج","À propos du produit","Sobre o produto","পণ্য সম্পর্কে","Tentang produk","مصنوعات کے بارے میں"],
    "← ВЕРНУТЬСЯ В КАТАЛОГ":["← BACK TO CATALOG","← 返回产品目录","← कैटलॉग पर वापस जाएँ","← VOLVER AL CATÁLOGO","← العودة إلى الكتالوج","← RETOUR AU CATALOGUE","← VOLTAR AO CATÁLOGO","← ক্যাটালগে ফিরে যান","← KEMBALI KE KATALOG","← کیٹلاگ پر واپس جائیں"],
    "← Все продукты SUPCOROS":["← All SUPCOROS products","← 所有 SUPCOROS 产品","← सभी SUPCOROS उत्पाद","← Todos los productos SUPCOROS","← جميع منتجات SUPCOROS","← Tous les produits SUPCOROS","← Todos os produtos SUPCOROS","← সব SUPCOROS পণ্য","← Semua produk SUPCOROS","← تمام SUPCOROS مصنوعات"],
    "Контакты и информация →":["Contact and information →","联系与信息 →","संपर्क और जानकारी →","Contacto e información →","الاتصال والمعلومات →","Contact et informations →","Contato e informações →","যোগাযোগ ও তথ্য →","Kontak dan informasi →","رابطہ اور معلومات →"]
  };
  const LANG_INDEX = Object.fromEntries(LANGS.map((x,i)=>[x[0],i-1]));
  const norm = s => s.replace(/\s+/g," ").trim();
  function apply(lang){
    const idx=LANG_INDEX[lang];
    if(lang==="ru" || idx==null){document.documentElement.lang="ru";return;}
    document.documentElement.lang=lang;
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n=>{const key=norm(n.nodeValue);const v=R[key];if(v && v[idx]) n.nodeValue=n.nodeValue.replace(key,v[idx]);});
    document.querySelectorAll("[placeholder],[aria-label],[title],img[alt]").forEach(el=>{
      ["placeholder","aria-label","title","alt"].forEach(a=>{const k=el.getAttribute(a);if(k&&R[norm(k)]?.[idx])el.setAttribute(a,R[norm(k)][idx]);});
    });
    document.querySelectorAll(".language-menu [data-lang]").forEach(b=>b.setAttribute("aria-current",b.dataset.lang===lang?"true":"false"));
  }
  function install(){
    document.querySelectorAll("button.language").forEach(btn=>{
      if(btn.dataset.i18nReady)return;btn.dataset.i18nReady="1";
      btn.textContent="◎ "+(localStorage.getItem("supcoros-lang")||"ru").toUpperCase()+"⌄";
      btn.addEventListener("click",()=>{
        let menu=btn.parentElement.querySelector(".language-menu");
        if(menu){menu.remove();return;}
        menu=document.createElement("div");menu.className="language-menu";
        Object.entries(LANGS).forEach(([i,[code,name]])=>{
          const b=document.createElement("button");b.type="button";b.dataset.lang=code;b.textContent=name;
          b.addEventListener("click",()=>{localStorage.setItem("supcoros-lang",code);location.reload();});
          menu.appendChild(b);
        });
        btn.parentElement.style.position="relative";btn.parentElement.appendChild(menu);
      });
    });
    const css=document.createElement("style");css.textContent=".language-menu{position:absolute;z-index:1000;right:0;top:calc(100% + 8px);display:grid;grid-template-columns:1fr 1fr;gap:3px;min-width:220px;max-height:70vh;overflow:auto;padding:8px;background:#fbfaf5;border:1px solid #dfe4d8;border-radius:8px;box-shadow:0 10px 30px #243b291c}.language-menu button{border:0;background:transparent;text-align:left;padding:8px 9px;border-radius:5px;color:#40513e;font:12px var(--sans);cursor:pointer}.language-menu button:hover,.language-menu button[aria-current=true]{background:#e9eee2}.language-menu button[aria-current=true]:after{content:' ✓'}";
    document.head.appendChild(css);
    const saved=localStorage.getItem("supcoros-lang")||"ru";apply(saved);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install);else install();
})();