/* ==========================================================================
   Maison Aura — Renklere Göre Mevsimsel Kombin Önerileri
   Tüm kombin verileri aşağıdaki tek dizi (kombinler) içinde tutulur;
   yeni kombin eklemek veya mevcutları düzenlemek son derece kolaydır.
   ========================================================================== */

const mevsimBilgileri = {
  ilkbahar: {
    ad: 'İlkbahar',
    baslik: 'İlkbahar Kombinleri',
    not: 'Pastel tonlar, keten-triko geçişleri ve çikolata kahve ya da kremle yumuşatılmış taze bahar silüetleri.'
  },
  yaz: {
    ad: 'Yaz',
    baslik: 'Yaz Kombinleri',
    not: 'Nefes alan ketenler, akışkan saten etekler ve güneşin enerjisini yansıtan canlı sahil-şehir paletleri.'
  },
  sonbahar: {
    ad: 'Sonbahar',
    baslik: 'Sonbahar Kombinleri',
    not: 'Trençkotlar, deri dokular, zengin toprak tonları ve beklenmedik sıcak renk dokunuşlarıyla katmanlı şıklık.'
  },
  kis: {
    ad: 'Kış',
    baslik: 'Kış Kombinleri',
    not: 'Uzun yün kabanlar, kaşmir atkılar ve deri eldivenlerle soğuk günlerde dahi güçlü bir stil ifadesi.'
  }
};

/* ==========================================================================
   KOMBIN VERİ DİZİSİ (35 Özgün Lookbook)
   ========================================================================== */
const kombinler = [
  /* ----------------------------- İLKBAHAR (8) ----------------------------- */
  {
    id: 1,
    mevsim: 'ilkbahar',
    renk: 'yesil',
    renkAdi: 'Yeşil',
    renkHex: '#2E4335',
    ikincilRenkAdi: 'Kemik Beyazı',
    ikincilRenkHex: '#EFE9DE',
    renkEtiketi: 'Orman Yeşili & Kemik Beyazı',
    fotograf: 'images/ilkbahar/orman-yesili-krem.jpeg',
    baslik: 'Botanik Zarafet: Orman Yeşili & Krem',
    kisaAciklama: 'Pilili krem pantolonlar, düğmeli yelekler ve derin orman yeşili ketenlerle zamansız bir bahar şıklığı.',
    detayliStilNotu:
      'Derin orman yeşilinin sofistike dinginliğini kemik beyazının ferahlığıyla dengeleyen bu palet, baharın en zarif "quiet luxury" görünümünü sunar. Fitilli yeşil hırkayı yüksek bel pilili krem pantolonla kombinleyebilir veya kolsuz krem yeleği uçuşan yeşil maksi etekle eşleştirebilirsin. Koyu acı kahve süet çanta, ince deri kemer ve altın zincir kolyelerle kombini sıcak bir bitişle tamamla.',
    parcalar: ['Keten Gömlek', 'Pilili Krem Pantolon', 'Krem Yelek & Maksi Etek', 'Süet Kahve Çanta', 'Altın Takılar']
  },
  {
    id: 2,
    mevsim: 'ilkbahar',
    renk: 'mercan',
    renkAdi: 'Mercan',
    renkHex: '#F3967E',
    ikincilRenkAdi: 'Pastel Mint',
    ikincilRenkHex: '#9ECAC1',
    renkEtiketi: 'Mercan Somon & Pastel Mint',
    fotograf: 'images/ilkbahar/mercan-mint.jpeg',
    baslik: 'Çiçek Pazarı Enerjisi: Mercan & Mint',
    kisaAciklama: 'Pastel mint pantolon ve tüylü hırkalarla buluşan taze mercan tonları bahara neşeli bir ritim katar.',
    detayliStilNotu:
      'Sıcak mercan ve serin pastel mint ikilisi, ilkbahar güneşinin en enerjik pastel kontrastını yaratır. Beyaz basic tişört üzerine atılan yumuşak mint hırkayı somon pilili pantolonla giyebilir ya da mercan bir blazer ceketi bol kesim mint pantolon ve pastel sneaker ile hafta sonu stiline uyarlayabilirsin. İnce altın katmanlı kolyeler ve dokulu mint mini çanta görünümü bütünler.',
    parcalar: ['Mercan Blazer', 'Pastel Mint Hırka', 'Bol Paça Pantolon', 'Pastel Sneaker', 'Dokulu Mini Çanta']
  },
  {
    id: 3,
    mevsim: 'ilkbahar',
    renk: 'lila',
    renkAdi: 'Lila',
    renkHex: '#C5B4D8',
    ikincilRenkAdi: 'Tereyağı Sarısı',
    ikincilRenkHex: '#EFE0B1',
    renkEtiketi: 'Lavanta Lila & Tereyağı Sarısı',
    fotograf: 'images/ilkbahar/lavanta-tereyagi.jpeg',
    baslik: 'Pastel Rüyası: Tereyağı Sarısı & Lavanta',
    kisaAciklama: 'Yumuşak tereyağı sarısı blazer ve üstleri lavanta tonlarıyla buluşturan rüya gibi bir geçiş stili.',
    detayliStilNotu:
      'Baharın en trend iki pasteli olan tereyağı sarısı ve lavanta lila, birlikte kullanıldığında hem feminen hem de modern bir dergi kapağı etkisi yaratır. Günlük şehir temposunda halter sarı üstü lila düz paça jean ve topuklu sandaletle eşleştirebilir; serin sabahlarda ise tereyağı sarısı blazer altına triko elbise ve lila sivri burun ayakkabılarla sofistike bir silüet yakalayabilirsin.',
    parcalar: ['Tereyağı Sarısı Blazer', 'Lila Jean & Pantolon', 'Triko Midi Elbise', 'İnce Bantlı Sandalet', 'Mini Sarı Çanta']
  },
  {
    id: 4,
    mevsim: 'ilkbahar',
    renk: 'pembe',
    renkAdi: 'Pembe',
    renkHex: '#F2C7D5',
    ikincilRenkAdi: 'Lacivert',
    ikincilRenkHex: '#12315E',
    renkEtiketi: 'Pudra Pembe & Lacivert',
    fotograf: 'images/ilkbahar/pudra-pembe-lacivert.jpeg',
    baslik: 'Parisien Romantizm: Pudra Pembe & Lacivert',
    kisaAciklama: 'Koyu denim ve lacivert dokuların ciddiyetini yumuşacık pudra pembe gömlek ve aksesuarlarla kır.',
    detayliStilNotu:
      'Lacivertin klasik ve güçlü duruşu, pudra pembenin romantik kız enerjisiyle birleştiğinde ortaya zahmetsiz bir şehir şıklığı çıkar. Açık pembe gömlek üzerine giyilen lacivert kapitone yeleği geniş paça denim pantolon, pembe sneaker ve mini çanta ile tamamla. Serin bahar rüzgarlarında ise lacivert kazak üzerine sarılan yumuşak pembe şal anında sıcak bir odak noktası oluşturur.',
    parcalar: ['Pembe Poplin Gömlek', 'Lacivert Yelek & Kazak', 'Geniş Paça Denim', 'Pembe Sneaker', 'Püsküllü Pembe Şal']
  },
  {
    id: 5,
    mevsim: 'ilkbahar',
    renk: 'yesil',
    renkAdi: 'Yeşil',
    renkHex: '#9CC05F',
    ikincilRenkAdi: 'Buz Mavisi',
    ikincilRenkHex: '#8EC1E8',
    renkEtiketi: 'Fıstık Yeşili & Buz Mavisi',
    fotograf: 'images/ilkbahar/fistik-yesili-buz-mavisi.jpeg',
    baslik: 'Taze Bahar Esintisi: Fıstık Yeşili & Buz Mavisi',
    kisaAciklama: 'Canlı fıstık yeşili trikolar ve açık mavi denimlerle enerji dolu, modern sokak stili.',
    detayliStilNotu:
      'Doğanın uyanışını anımsatan fıstık yeşili ile gökyüzü serinliğindeki buz mavisi, bahar gardırobuna anında tazelik getirir. Kısa kesim fıstık yeşili hırkayı rahat açık mavi jeanlerle eşleştir ya da buz mavisi kısa ceketi yeşil bol pantolon ve burnu açık mule terliklerle kombinle. Renkli ince güneş gözlükleri ve lime tonlarında sivri burun topuklularla stilini bir üst seviyeye taşı.',
    parcalar: ['Fıstık Yeşili Hırka', 'Buz Mavisi Kısa Ceket', 'Açık Mavi Jean', 'Burnu Açık Mule', 'Limon Yeşili Detaylar']
  },
  {
    id: 6,
    mevsim: 'ilkbahar',
    renk: 'sari',
    renkAdi: 'Sarı',
    renkHex: '#F7DF92',
    ikincilRenkAdi: 'Çikolata Kahve',
    ikincilRenkHex: '#4E3C35',
    renkEtiketi: 'Güneş Sarısı & Çikolata Kahve',
    fotograf: 'images/ilkbahar/gunes-sarisi-cikolata.jpeg',
    baslik: 'Güneşli Kahve Molası: Tereyağı Sarısı & Çikolata',
    kisaAciklama: 'Pileli kahve mini etekler, süet ceketler ve kremsi sarı trikolarla sıcak ve feminen bir bahar uyumu.',
    detayliStilNotu:
      'Sarıyı en zarif ve olgun haliyle taşımanın sırrı, onu koyu çikolata kahveyle eşleştirmektir. Tereyağı sarısı ince hırkayı kahverengi pileli mini etekle, ya da sarı triko takımı süet kahve ceket ve leopar desenli babetlerle kombinleyebilirsin. Kahverengi bir takım elbisenin içine sarı gömlek giyip omuzlara sarı kazak atarak veya yumuşak sarı deri çanta ekleyerek zahmetsiz bir kontrast elde et.',
    parcalar: ['Tereyağı Sarısı Triko', 'Kahve Pileli Mini Etek', 'Süet Ceket', 'Sarı Deri Çanta', 'Leopar Babet & Sneaker']
  },
  {
    id: 7,
    mevsim: 'ilkbahar',
    renk: 'mavi',
    renkAdi: 'Mavi',
    renkHex: '#8AA4C2',
    ikincilRenkAdi: 'Çikolata Kahve',
    ikincilRenkHex: '#4A3127',
    renkEtiketi: 'Pudra Mavisi & Çikolata Kahve',
    fotograf: 'images/ilkbahar/pudra-mavisi-cikolata.jpeg',
    baslik: 'Ortanca Zarafeti: Pudra Mavisi & Kahve',
    kisaAciklama: 'Pudra mavisi gömlek ve yumuşak trikoları çikolata kahve pantolon ve deri çantalarla buluşturan duru şıklık.',
    detayliStilNotu:
      'Serin pudra mavisi ile derin çikolata kahvenin uyumu, ilkbaharın en rafine renk hikâyelerinden biridir. Açık mavi düğmeli gömleği veya yumuşacık mavi trikoyu yüksek bel koyu kahve kumaş pantolonun içine sokarak belini altın tokalı ince bir kemerle vurgula. Örgü kahverengi deri çanta, mavi detaylı süet sneaker ve minimal altın yüzüklerle modern bir Parisian dokunuş yakala.',
    parcalar: ['Pudra Mavisi Gömlek', 'Yumuşak Mavi Kazak', 'Kahve Kumaş Pantolon', 'Örgü Deri Çanta', 'Süet Sneaker']
  },
  {
    id: 8,
    mevsim: 'ilkbahar',
    renk: 'pembe',
    renkAdi: 'Pembe',
    renkHex: '#DFB2B8',
    ikincilRenkAdi: 'Adaçayı Yeşili',
    ikincilRenkHex: '#7F8D6F',
    renkEtiketi: 'Gül Kurusu & Adaçayı Yeşili',
    fotograf: 'images/ilkbahar/gul-kurusu-adacayi.jpeg',
    baslik: 'Bahar Bahçesi: Gül Kurusu, Adaçayı & Kahve',
    kisaAciklama: 'Pembe gömlek, adaçayı yeşili triko ve kahverengi loafer üçlüsüyle yumuşacık bir "soft girl" kombini.',
    detayliStilNotu:
      'Gül kurusu pembe, adaçayı yeşili ve çikolata kahvenin üçlü armonisi adeta bir bahar buketini gardıroba taşır. Pembe poplin gömlek üzerine omuzlara atılmış adaçayı yeşili kazak ve bol kahve pantolonla ofisten kahve buluşmasına uzanan şık bir silüet oluşturabilirsin. Beyaz çorapla giyilen kahverengi loafer ayakkabılar, pembe kumaş pantolonlar ve altın halka küpelerle feminen sıcaklığı zirveye çıkar.',
    parcalar: ['Gül Kurusu Gömlek', 'Adaçayı V Yaka Kazak', 'Kahve Blazer & Pantolon', 'Pembe Bol Pantolon', 'Kahve Loafer']
  },

  /* ------------------------------- YAZ (11) ------------------------------- */
  {
    id: 9,
    mevsim: 'yaz',
    renk: 'mavi',
    renkAdi: 'Mavi',
    renkHex: '#18388A',
    ikincilRenkAdi: 'Siyah',
    ikincilRenkHex: '#18181A',
    renkEtiketi: 'Saks Mavisi & Siyah',
    fotograf: 'images/yaz/saks-mavisi-siyah.jpeg',
    baslik: 'Akdeniz Gecesi: Saks Mavisi & Siyah',
    kisaAciklama: 'Saten askılı bluzlar, halter kesimler ve uçuşan saks mavisi maksi eteklerle çarpıcı yaz zarafeti.',
    detayliStilNotu:
      'Kraliyet mavisi ile siyahın keskin ve asil kontrastı, özellikle sıcak yaz akşamlarında tüm bakışları üzerine çeker. İnce askılı degaje yaka saks mavisi saten bluzu siyah bol pantolonla ya da siyah düğmeli yeleği yerlere uzanan saks mavisi kloş etekle eşleştir. Siyah ince bantlı düz sandaletler, şık bir güneş gözlüğü ve gümüş saat ile minimal ama son derece iddialı bir görünüm yarat.',
    parcalar: ['Saten Saks Bluz', 'Saks Maksi Etek', 'Siyah Yelek & Saten Etek', 'İnce Bantlı Sandalet', 'Minimal Siyah Çanta']
  },
  {
    id: 10,
    mevsim: 'yaz',
    renk: 'bej',
    renkAdi: 'Bej',
    renkHex: '#D7CBB6',
    ikincilRenkAdi: 'Siyah',
    ikincilRenkHex: '#1C1B1A',
    renkEtiketi: 'Yulaf Beji & Siyah',
    fotograf: 'images/yaz/yulaf-beji-siyah.jpeg',
    baslik: 'Şehirde Yaz Minimalizmi: Yulaf Beji & Siyah',
    kisaAciklama: 'Keten maksi etekler, kısa kollu trikolar ve siyah yeleklerle ferah, sade ve ultra şık yaz kombinleri.',
    detayliStilNotu:
      'Yaz sıcağında hem serin kalmak hem de kusursuz görünmek için yulaf beji ketenleri net siyah parçalarla dengele. Siyah kolsuz yeleği hacimli bej keten maksi etekle giyebilir veya siyah basic tişörtü pilili bej pantolon ve ince siyah kemerle birleştirebilirsin. Büyük siyah deri tote çanta, parmak arası deri terlikler ve toplu bir ense topuzu ile zahmetsiz şehir zarafeti seninle.',
    parcalar: ['Bej Keten Maksi Etek', 'Siyah Kolsuz Yelek', 'Pilili Bej Pantolon', 'Kısa Kollu Polo Üst', 'Siyah Deri Tote']
  },
  {
    id: 11,
    mevsim: 'yaz',
    renk: 'mor',
    renkAdi: 'Mor',
    renkHex: '#693E8E',
    ikincilRenkAdi: 'Limon Yeşili',
    ikincilRenkHex: '#9DB84C',
    renkEtiketi: 'Menekşe Moru & Limon Yeşili',
    fotograf: 'images/yaz/menekse-moru-limon.jpeg',
    baslik: 'Cesur Yaz Işıltısı: Menekşe & Limon Yeşili',
    kisaAciklama: 'Yırtmaçlı şifon etekler, orkide detaylı terlikler ve canlı mor-limon uyumuyla yüksek enerjili yaz stili.',
    detayliStilNotu:
      'Sıra dışı ve iddialı bir yaz görünümü arıyorsan menekşe moru ile limon yeşilinin elektrikli kontrastına şans ver. Asimetrik mor bir üstü uçuşan derin yırtmaçlı limon yeşili maksi etek ve altın metalik topuklu sandaletlerle tamamlayarak yaz davetlerinin yıldızı olabilirsin. Gündüzleri ise ince limon yeşili gömleği dantel detaylarla ya da çiçek aplikeli topuklu terliklerle kombinleyip eğlenceli bir dokunuş kat.',
    parcalar: ['Şifon Yırtmaçlı Etek', 'Menekşe Asimetrik Üst', 'Çiçekli Topuklu Terlik', 'Lime Keten Gömlek', 'Altın Mini Çanta']
  },
  {
    id: 12,
    mevsim: 'yaz',
    renk: 'turuncu',
    renkAdi: 'Turuncu',
    renkHex: '#C65929',
    ikincilRenkAdi: 'Yosun Yeşili',
    ikincilRenkHex: '#6F7A4D',
    renkEtiketi: 'Yanık Turuncu & Yosun Yeşili',
    fotograf: 'images/yaz/yanik-turuncu-yosun.jpeg',
    baslik: 'Gün Batımı Tatili: Yanık Turuncu & Yosun',
    kisaAciklama: 'Tığ işi büstiyerler, keten pantolonlar ve hasır çantalarla Akdeniz kıyılarını yansıtan bohem yaz stili.',
    detayliStilNotu:
      'Bronzlaşmış tene en çok yakışan ikililerden yanık turuncu ve yosun yeşili, tatil bavulunun vazgeçilmezi olmaya aday. Kiremit tonunda tığ işi bir büstiyeri yosun yeşili mini etek veya uçuşan yırtmaçlı maksi etekle giy; sahilde ise turuncu bikinini yosun yeşili pareo ve hasır sepet çantayla tamamla. Desenli ipek fular, rahat keten gömlek ve doğal düz sandaletlerle gün batımına hazırsın.',
    parcalar: ['Tığ İşi Büstiyer', 'Yosun Yeşili Etek & Pareo', 'Kiremit Keten Pantolon', 'Hasır Plaj Çantası', 'İpek Fular']
  },
  {
    id: 13,
    mevsim: 'yaz',
    renk: 'pembe',
    renkAdi: 'Pembe',
    renkHex: '#EBC4D9',
    ikincilRenkAdi: 'Buz Beyazı',
    ikincilRenkHex: '#F7F5F0',
    renkEtiketi: 'Tül Pembe & Beyaz',
    fotograf: 'images/yaz/tul-pembe-beyaz.jpeg',
    baslik: 'Sahilde Şeker Pembe: Tül Pembe & Beyaz',
    kisaAciklama: 'Beyaz şortlar, uçuşan pembe keten gömlekler ve hasır şapkalarla ferah ve romantik bir yaz görünümü.',
    detayliStilNotu:
      'Tül pembe ve saf beyaz ikilisi, sıcak yaz günlerinde taze, temiz ve son derece feminen bir aura yaratır. Beyaz büstiyer ve pileli şort ya da beyaz mayo üzerine önü açık oversize pembe keten gömlek giyerek plajdan sahil kafesine zahmetsizce geçebilirsin. Çizgili pembe gömlekler, ipek saç eşarpları, pembe şapka ve hasır plaj çantasıyla romantik yaz enerjisini tamamla.',
    parcalar: ['Pembe Keten Gömlek', 'Beyaz Keten Şort & Pantolon', 'Çizgili Plaj Gömleği', 'Hasır Güneş Şapkası', 'Pembe İpek Eşarp']
  },
  {
    id: 14,
    mevsim: 'yaz',
    renk: 'kirmizi',
    renkAdi: 'Kırmızı',
    renkHex: '#E12B22',
    ikincilRenkAdi: 'Gökyüzü Mavisi',
    ikincilRenkHex: '#8BBEE8',
    renkEtiketi: 'Canlı Kırmızı & Gökyüzü Mavisi',
    fotograf: 'images/yaz/kirmizi-gokyuzu-mavisi.jpeg',
    baslik: 'İtalyan Yazı Neşesi: Kırmızı & Gökyüzü',
    kisaAciklama: 'Çizgili şortlar, grafik tişörtler ve kırmızı Mary Jane babetlerle oyunbaz ve enerjik yaz kombinleri.',
    detayliStilNotu:
      'Dondurma molalarını ve sahil yürüyüşlerini çağrıştıran gökyüzü mavisi ile canlı domates kırmızısı, yazın en neşeli renk bloğudur. Bol kesim açık mavi keten gömleği kırmızı-beyaz çizgili şort ve file babetlerle kombinleyebilir ya da mavi polo üstü parlak kırmızı bol pantolonla giyebilirsin. Kırmızı saten toka, kırmızı şapka ve rugan Mary Jane ayakkabılarla nostaljik bir yaz ruhu yakala.',
    parcalar: ['Açık Mavi Keten Gömlek', 'Çizgili Kırmızı Şort', 'Kırmızı Bol Pantolon', 'Kırmızı Mary Jane', 'Kırmızı Saç Tokası']
  },
  {
    id: 15,
    mevsim: 'yaz',
    renk: 'kirmizi',
    renkAdi: 'Kırmızı',
    renkHex: '#D13B33',
    ikincilRenkAdi: 'Parlak Beyaz',
    ikincilRenkHex: '#F9F8F5',
    renkEtiketi: 'Domates Kırmızısı & Beyaz',
    fotograf: 'images/yaz/domates-kirmizisi-beyaz.jpeg',
    baslik: 'Malibu Esintisi: Domates Kırmızısı & Beyaz',
    kisaAciklama: 'Bembeyaz keten takımlara canlılık katan kırmızı şapka, askılı bluz ve bez çanta dokunuşları.',
    detayliStilNotu:
      'Baştan aşağı beyaz keten giymenin en çarpıcı yolu, kombini domates kırmızısı vurgu parçalarla canlandırmaktır. Beyaz keten gömlek ve şort ikilisini kırmızı beyzbol şapkası, kırmızı bez tote çanta ve kırmızı sneaker ile eşleştirerek taze bir hafta sonu görünümü yakala. Akşam yemeğinde ise kırmızı fitilli askılı üstü beyaz keten pantolon ve kırmızı çiçekli saç tokasıyla tamamla.',
    parcalar: ['Beyaz Keten Gömlek & Şort', 'Kırmızı Fitilli Atlet', 'Kırmızı Beyzbol Şapkası', 'Kırmızı Bez Çanta', 'Kırmızı Çiçek Toka']
  },
  {
    id: 16,
    mevsim: 'yaz',
    renk: 'mavi',
    renkAdi: 'Mavi',
    renkHex: '#9AC0DF',
    ikincilRenkAdi: 'Vanilya Krem',
    ikincilRenkHex: '#F4EDE0',
    renkEtiketi: 'Buz Mavisi & Vanilya Krem',
    fotograf: 'images/yaz/buz-mavisi-krem.jpeg',
    baslik: 'Sahil Bisikleti: Buz Mavisi & Krem',
    kisaAciklama: 'Çizgili mavi gömlekler, krem keten pantolonlar ve uçuşan mavi şortlarla ferah sahil kasabası stili.',
    detayliStilNotu:
      'Buz mavisi ile yumuşacık vanilya kremin buluşması, yaz sıcaklarında gözü yormayan huzurlu bir zarafet sunar. Krem dantelli veya fitilli atlet üzerine açık mavi ya da ince çizgili poplin gömlek giy; altına krem keten pantolon ve rahat sandalet ekle. Bisiklet turlarında ise krem baskılı tişörtü açık mavi büzgülü şort ve omuza atılan çizgili triko ile kombinleyerek doğal bir sahil şıklığı yarat.',
    parcalar: ['Çizgili Mavi Gömlek', 'Krem Keten Pantolon', 'Mavi Büzgülü Şort', 'Mavi Şapka', 'Kanvas Plaj Çantası']
  },
  {
    id: 17,
    mevsim: 'yaz',
    renk: 'yesil',
    renkAdi: 'Yeşil',
    renkHex: '#AFC7BE',
    ikincilRenkAdi: 'Kum Beji',
    ikincilRenkHex: '#E3D7C4',
    renkEtiketi: 'Deniz Köpüğü & Kum Beji',
    fotograf: 'images/yaz/deniz-kopugu-kum-beji.jpeg',
    baslik: 'Okyanus Ferahlığı: Deniz Köpüğü & Kum Beji',
    kisaAciklama: 'Deniz kabuğu kolyeler, kum beji keten şortlar ve su yeşili çizgili gömleklerle doğal plaj zarafeti.',
    detayliStilNotu:
      'Kumsalın ve dalga köpüklerinin renklerini bir araya getiren bu dingin palet, doğallıktan yana olanlar için kusursuz. Kum beji keten gömlek ve şort takımının içine deniz köpüğü renginde fitilli büstiyer giyip hasır veya file omuz çantasıyla tamamlayabilirsin. Deniz kabuğu kolyeler, su yeşili çizgili oversize gömlekler ve hafif dalgalı saçlarla zahmetsiz bir "coastal girl" havası yakala.',
    parcalar: ['Deniz Köpüğü Büstiyer', 'Kum Beji Keten Şort', 'Çizgili Su Yeşili Gömlek', 'File & Hasır Çanta', 'Deniz Kabuğu Kolye']
  },
  {
    id: 18,
    mevsim: 'yaz',
    renk: 'kahverengi',
    renkAdi: 'Kahverengi',
    renkHex: '#503527',
    ikincilRenkAdi: 'Bebek Mavisi',
    ikincilRenkHex: '#9EC5E6',
    renkEtiketi: 'Çikolata Kahve & Bebek Mavisi',
    fotograf: 'images/yaz/cikolata-bebek-mavisi.jpeg',
    baslik: 'Saten & Çiçekler: Çikolata Kahve & Bebek Mavisi',
    kisaAciklama: 'Akışkan saten slip etekler, büstiyerler ve peplum yeleklerle sofistike ve çekici bir yaz ikilisi.',
    detayliStilNotu:
      'Çikolata kahveyi yaza uyarlamanın en romantik yolu, onu serin bebek mavisi saten ve pamuklu dokularla buluşturmaktır. Kahverengi straplez veya bağcıklı üstü bebek mavisi saten midi ya da katlı maksi etekle giyebilir; tersine kısa bebek mavisi gömleği kahverengi saten slip etekle eşleştirebilirsin. Küçük hasır sepet çanta, zarif topuklu terlikler ve ince kahve kemerle yaz akşamlarında parılda.',
    parcalar: ['Saten Slip Etek', 'Kahve Peplum Yelek', 'Katlı Mavi Maksi Etek', 'Kısa Mavi Gömlek', 'Hasır Sepet Çanta']
  },
  {
    id: 19,
    mevsim: 'yaz',
    renk: 'sari',
    renkAdi: 'Sarı',
    renkHex: '#F3E09B',
    ikincilRenkAdi: 'Gökyüzü Mavisi',
    ikincilRenkHex: '#9BC4E6',
    renkEtiketi: 'Limon Sorbe & Gökyüzü Mavisi',
    fotograf: 'images/yaz/limon-sarisi-gokyuzu.jpeg',
    baslik: 'Limonata Tadında Yaz: Limon Sarısı & Mavi',
    kisaAciklama: 'Limon sarısı keten şortlar, açık mavi tişörtler ve şapkalarla güneş gibi parlayan dinamik yaz stili.',
    detayliStilNotu:
      'Limon sorbe sarısı ve gökyüzü mavisi, yaz tatilinin en ferahlatıcı ve enerjik kombinasyonudur. Sarı fitilli askılı üstü açık mavi çizgili şort ve mavi keten gömlekle katmanlayabilir, ya da mavi basic atleti uçuşan limon sarısı keten pantolon ve sarı şapka ile tamamlayabilirsin. İnci-altın karışık ince kolyeler, file tote çanta ve beyaz sneaker ile gün boyu konforlu ve ışıltılı kal.',
    parcalar: ['Limon Sarısı Keten Şort', 'Sarı Keten Pantolon', 'Mavi Grafik Tişört', 'Mavi Keten Gömlek', 'İnci & Altın Kolyeler']
  },

  /* ---------------------------- SONBAHAR (8) ---------------------------- */
  {
    id: 20,
    mevsim: 'sonbahar',
    renk: 'yesil',
    renkAdi: 'Yeşil',
    renkHex: '#464F38',
    ikincilRenkAdi: 'Siyah',
    ikincilRenkHex: '#171718',
    renkEtiketi: 'Haki Yeşil & Siyah',
    fotograf: 'images/sonbahar/haki-yesil-siyah.jpeg',
    baslik: 'Şehirli Cool: Haki Trençkot & Siyah',
    kisaAciklama: 'Haki trençkotlar, deri blazer ceketler, siyah ince çoraplar ve uzun çizmelerle güçlü sonbahar tavrı.',
    detayliStilNotu:
      'Sonbaharın tartışmasız en havalı ikilisi haki yeşil ve siyahtır. Baştan aşağı siyah mini elbise ve transparan siyah külotlu çorap üzerine uzun haki trençkot veya haki deri blazer atarak anında keskin bir silüet oluştur. Sivri burun siyah diz altı çizmeler, parlak siyah omuz çantası ve katmanlı altın madalyon kolyelerle hem gece hem gündüz göz alıcı bir şehir şıklığı yakala.',
    parcalar: ['Haki Trençkot', 'Haki Deri Blazer', 'Siyah Mini Elbise', 'Siyah Diz Altı Çizme', 'Transparan Siyah Çorap']
  },
  {
    id: 21,
    mevsim: 'sonbahar',
    renk: 'gri',
    renkAdi: 'Gri',
    renkHex: '#6F7174',
    ikincilRenkAdi: 'Çikolata Kahve',
    ikincilRenkHex: '#3B2821',
    renkEtiketi: 'Füme Gri & Çikolata Kahve',
    fotograf: 'images/sonbahar/fume-gri-cikolata.jpeg',
    baslik: 'Modern Minimalizm: Füme Gri & Çikolata',
    kisaAciklama: 'Yumuşak gri trikolar, kahverengi blazerlar ve bol paça kumaş pantolonlarla zahmetsiz ofis-sokak stili.',
    detayliStilNotu:
      'Genellikle ayrı düşünülen soğuk füme gri ile sıcak çikolata kahve bir araya geldiğinde son derece modern ve rafine bir sonbahar paleti doğar. Oversize gri yün kazağı koyu kahverengi geniş paça pantolon ve rugan Mary Jane babetlerle eşleştir ya da gri kumaş pantolon üzerine kahverengi blazer ceket al. Örgü dokulu kahve el çantası ve gümüş-altın minimal takılarla sakin bir lüks etkisi oluştur.',
    parcalar: ['Oversize Gri Triko', 'Kahverengi Blazer', 'Geniş Paça Pantolon', 'Örgü El Çantası', 'Babet & Loafer']
  },
  {
    id: 22,
    mevsim: 'sonbahar',
    renk: 'kahverengi',
    renkAdi: 'Kahverengi',
    renkHex: '#4C3628',
    ikincilRenkAdi: 'Krem',
    ikincilRenkHex: '#E9DFCF',
    renkEtiketi: 'Espresso Kahve & Krem',
    fotograf: 'images/sonbahar/espresso-krem.jpeg',
    baslik: 'Sıcak Espresso Molası: Kahve & Krem',
    kisaAciklama: 'Süet ceketler, krem kalın örgüler ve espresso pantolonlarla sıcacık, konforlu sonbahar estetiği.',
    detayliStilNotu:
      'Sonbahar yapraklarıyla kusursuz uyum sağlayan espresso kahve ve krem ikilisi, sıcak ve samimi bir zarafet sunar. Kalın dokulu krem kazağı pilili kahverengi pantolon ve kahve süet ya da kadife ceketle katmanla; serin akşamlarda yumuşak kahve kaşmir atkı ekle. Altın detaylı kahve deri omuz çantası, krem-kahve retro sneaker ve kahverengi şapka ile hafta sonu kahve yürüyüşlerinin en şık kombinini oluştur.',
    parcalar: ['Krem Kalın Triko', 'Espresso Süet Ceket', 'Kahve Pilili Pantolon', 'Retro Sneaker', 'Kahve Kaşmir Atkı']
  },
  {
    id: 23,
    mevsim: 'sonbahar',
    renk: 'yesil',
    renkAdi: 'Yeşil',
    renkHex: '#666E43',
    ikincilRenkAdi: 'Espresso',
    ikincilRenkHex: '#3B2A21',
    renkEtiketi: 'Zeytin Yeşili & Espresso',
    fotograf: 'images/sonbahar/zeytin-yesili-espresso.jpeg',
    baslik: 'Doğal Lüks: Zeytin Yeşili & Espresso Deri',
    kisaAciklama: 'Zeytin yeşili balıkçı yaka kazaklar ve kahverengi deri pantolonlarla zengin dokulu sonbahar görünümü.',
    detayliStilNotu:
      'Doku oyununun zirveye çıktığı bu sonbahar kombininde yumuşak zeytin yeşili trikolar, parlak espresso deri parçalarla buluşuyor. Zeytin yeşili balıkçı yaka kazak üzerine kahverengi deri blazer veya uzun yün kaban giyip, altına kahverengi deri pantolon ya da yırtmaçlı deri midi etek seç. Örgü kahve veya zeytin yeşili clutch çanta ve kemik çerçeveli gözlüklerle baş döndürücü bir zarafet yakala.',
    parcalar: ['Zeytin Balıkçı Kazak', 'Kahve Deri Pantolon', 'Deri Blazer & Midi Etek', 'Zeytin Uzun Kaban', 'Örgü Deri Çanta']
  },
  {
    id: 24,
    mevsim: 'sonbahar',
    renk: 'bordo',
    renkAdi: 'Bordo',
    renkHex: '#5D1E27',
    ikincilRenkAdi: 'Antrasit Gri',
    ikincilRenkHex: '#4F5056',
    renkEtiketi: 'Merlot Bordo & Antrasit',
    fotograf: 'images/sonbahar/merlot-bordo-antrasit.jpeg',
    baslik: 'Şehirde Sonbahar: Merlot Bordo & Antrasit',
    kisaAciklama: 'İnce çizgili antrasit pantolonlar, bordo kazaklar ve şapkalarla sofistike ve modern sonbahar enerjisi.',
    detayliStilNotu:
      'Sonbaharın imza tonu merlot bordo, antrasit grinin modern maskülen kesimleriyle buluştuğunda büyüleyici bir denge kurar. Rahat kesim bordo kazak veya fermuarlı sweatshirt’ü ince çizgili gri yün pantolon ve bordo detaylı sneaker ile gündelik şıklığa taşı. Akşam planları için ise gri triko takım üzerine uzun merlot kaban, transparan siyah çorap ve parlak bordo çanta ekleyerek çekici bir kontrast yarat.',
    parcalar: ['Merlot Yün Kazak', 'Çizgili Antrasit Pantolon', 'Bordo Uzun Kaban', 'Bordo Şapka & Çanta', 'Bordo Detaylı Sneaker']
  },
  {
    id: 25,
    mevsim: 'sonbahar',
    renk: 'kirmizi',
    renkAdi: 'Kırmızı',
    renkHex: '#CF1B22',
    ikincilRenkAdi: 'Toprak Kahve',
    ikincilRenkHex: '#553D30',
    renkEtiketi: 'Canlı Kırmızı & Toprak Kahve',
    fotograf: 'images/sonbahar/canli-kirmizi-toprak.jpeg',
    baslik: 'Enerjik Sokak Ritmi: Kırmızı & Toprak Kahve',
    kisaAciklama: 'Kahve deri ceketler, jeanler ve ateş kırmızısı atkı-sneaker vurgularıyla dinamik sonbahar stili.',
    detayliStilNotu:
      'Nötr toprak kahvesi parçalarına tek hamlede yüksek enerji katmak için parlak kırmızı aksesuarların gücünden yararlan. Kahverengi deri ceket ve açık mavi jean kombinini büyük püsküllü kırmızı atkı, kırmızı sneaker ve kırmızı omuz çantasıyla canlandır. Daha cesur bir gün için kahve deri ceketi leopar mini etek, kırmızı şapka veya kırmızı çorap detayıyla eşleştirerek trendlerin öncüsü ol.',
    parcalar: ['Kahve Deri Ceket', 'Kırmızı Püsküllü Atkı', 'Kırmızı Sneaker & Çorap', 'Leopar Mini Etek', 'Kırmızı Şapka']
  },
  {
    id: 26,
    mevsim: 'sonbahar',
    renk: 'mor',
    renkAdi: 'Mor',
    renkHex: '#682039',
    ikincilRenkAdi: 'Lila',
    ikincilRenkHex: '#9A83B5',
    renkEtiketi: 'Mürdüm & Lavanta Lila',
    fotograf: 'images/sonbahar/murdum-lila.jpeg',
    baslik: 'Ton Sür Ton Büyü: Mürdüm & Lila',
    kisaAciklama: 'Mürdüm bomber ceketler, deri midi etekler ve lila trikolarla katmanlı, feminen ve özgün sonbahar kombini.',
    detayliStilNotu:
      'Aynı renk ailesinin açık ve koyu tonlarını birleştirmek sonbaharda anında editoryal bir derinlik kazandırır. Yumuşak lila kısa hırkayı veya dantelli mini elbiseyi mürdüm bomber ceket ve opak mürdüm çoraplarla kombinle. Daha klasik bir dokunuş için mor kazağı parlak mürdüm deri midi etek ve aynı tonda yapısal çantayla eşleştirerek zengin, özgün bir silüet yakala.',
    parcalar: ['Mürdüm Bomber Ceket', 'Lila Tüylü Kazak', 'Mürdüm Deri Midi Etek', 'Opak Mürdüm Çorap', 'Çizgili Mürdüm Pantolon']
  },
  {
    id: 27,
    mevsim: 'sonbahar',
    renk: 'turuncu',
    renkAdi: 'Turuncu',
    renkHex: '#DF7433',
    ikincilRenkAdi: 'Bebek Mavisi',
    ikincilRenkHex: '#9EC5E3',
    renkEtiketi: 'Alev Turuncusu & Bebek Mavisi',
    fotograf: 'images/sonbahar/alev-turuncusu-bebek-mavisi.jpeg',
    baslik: 'Cesur Kontrast: Alev Turuncusu & Bebek Mavisi',
    kisaAciklama: 'Turuncu blazerlar, mini etekler ve bebek mavisi triko-çizme eşleşmeleriyle göz alıcı sonbahar enerjisi.',
    detayliStilNotu:
      'Renk çemberinin birbirini en iyi tamamlayan zıt ikilisi turuncu ve bebek mavisi, kapalı sonbahar havasına anında güneş getirir. Yumuşak bebek mavisi kalın kazağı turuncu mini etek ve bebek mavisi uzun çizmelerle eşleştirerek dergi çekiminden fırlamış gibi görün. Günlük kombinlerde ise mavi gömleği turuncu bol jeanle, ya da alev turuncusu blazer ceketi açık mavi denim ve beyaz sneaker ile dengele.',
    parcalar: ['Alev Turuncusu Blazer', 'Bebek Mavisi Kazak', 'Turuncu Mini Etek & Jean', 'Bebek Mavisi Çizme', 'Mavi Boncuk Kolye']
  },

  /* -------------------------------- KIŞ (8) ------------------------------- */
  {
    id: 28,
    mevsim: 'kis',
    renk: 'bordo',
    renkAdi: 'Bordo',
    renkHex: '#7D191F',
    ikincilRenkAdi: 'Siyah',
    ikincilRenkHex: '#151517',
    renkEtiketi: 'Şarap Bordosu & Siyah',
    fotograf: 'images/kis/bordo-siyah.jpeg',
    baslik: 'Kış Klasiği: Siyah Yün Kaban & Şarap Bordosu',
    kisaAciklama: 'Baştan aşağı siyah kış kombinlerini bordo ipek gömlek, atkı, bot ve deri çantayla büyüleyici kıl.',
    detayliStilNotu:
      'Siyahın zamansız kış asaletini bir adım öteye taşımanın en zarif sırrı, derin şarap bordosu dokunuşlardır. Siyah yün kaban, siyah balıkçı kazak ve siyah kumaş pantolon temelini; kalın bordo kaşmir atkı, topuklu bordo deri bot ve altın kilitli bordo omuz çantasıyla zenginleştir. Blazer içine giyeceğin akışkan bordo saten gömlek ve ince altın zincir kolyelerle soğuk kış günlerine sofistike bir sıcaklık kat.',
    parcalar: ['Siyah Yün Kaban', 'Bordo Deri Çanta', 'Bordo Topuklu Bot', 'Bordo Kaşmir Atkı', 'Bordo Saten Gömlek']
  },
  {
    id: 29,
    mevsim: 'kis',
    renk: 'kahverengi',
    renkAdi: 'Kahverengi',
    renkHex: '#43332D',
    ikincilRenkAdi: 'Buz Mavisi',
    ikincilRenkHex: '#C2D9EB',
    renkEtiketi: 'Acı Kahve & Buz Mavisi',
    fotograf: 'images/kis/aci-kahve-buz-mavisi.jpeg',
    baslik: 'Kış Masalı: Acı Kahve Kaban & Buz Mavisi',
    kisaAciklama: 'Uzun acı kahve yün kabanlar, tüvit ceketler ve buz mavisi deri eldivenlerle rafine kış lüksü.',
    detayliStilNotu:
      'Kışın en lüks görünen renk eşleşmelerinden biri, koyu acı kahve kabanların buz mavisi detaylarla aydınlatılmasıdır. Yere uzanan çikolata kahve yün kabanını buz mavisi yumuşak deri eldivenler ve krem mini çanta ile tamamlayarak anında "old money" estetiği yakala. Günlük şehir stilinde ise kahve tüvit ceket veya maksi kaban içine açık mavi gömlek ve denim pantolon giyip konforlu şıklığı hisset.',
    parcalar: ['Acı Kahve Maksi Kaban', 'Buz Mavisi Deri Eldiven', 'Kahve Tüvit Ceket', 'Açık Mavi Gömlek', 'Krem Mini Çanta']
  },
  {
    id: 30,
    mevsim: 'kis',
    renk: 'mavi',
    renkAdi: 'Mavi',
    renkHex: '#849BB5',
    ikincilRenkAdi: 'Şarap Bordosu',
    ikincilRenkHex: '#4D1F28',
    renkEtiketi: 'Buz Mavisi & Şarap Bordosu',
    fotograf: 'images/kis/buz-mavisi-sarap-bordosu.jpeg',
    baslik: 'Soğukta Sıcak Armoni: Buz Mavisi & Bordo',
    kisaAciklama: 'Pastel mavi yün kaban ve yumuşak trikoları şarap bordosu eldiven, atkı ve pantolonla buluşturan asil kış stili.',
    detayliStilNotu:
      'Kış gardırobundaki koyu tonlara ferah bir soluk getiren buz mavisi, şarap bordosunun sıcak derinliğiyle kusursuz bir denge kurar. Açık mavi uzun yün kaban ve yumuşak mavi kazağı; bordo bol paça kumaş pantolon, püsküllü bordo atkı ve bordo deri eldivenlerle birleştir. Örgü bordo tote çanta, rugan sivri burun ayakkabılar veya hafta sonu için beyaz sneaker ile görünümünü günün temposuna uyarla.',
    parcalar: ['Buz Mavisi Yün Kaban', 'Bordo Bol Pantolon', 'Bordo Deri Eldiven', 'Örgü Bordo Çanta', 'Bordo Kaşmir Atkı']
  },
  {
    id: 31,
    mevsim: 'kis',
    renk: 'lila',
    renkAdi: 'Lila',
    renkHex: '#CBBBD6',
    ikincilRenkAdi: 'Gri',
    ikincilRenkHex: '#8E8E92',
    renkEtiketi: 'Lavanta Lila & Gri',
    fotograf: 'images/kis/lavanta-gri.jpeg',
    baslik: 'Kış Pasteli: Gri Kaban & Lavanta Triko',
    kisaAciklama: 'Uzun gri yün kabanlar, kalın lavanta balıkçı kazaklar ve mor çantalarla yumuşacık bir kış feminenliği.',
    detayliStilNotu:
      'Pastel tonlar sadece bahara ait değil; soğuk gri yün kabanlarla birleşen lavanta lila, kışın en zarif ve feminen stil hamlesidir. Uzun gri veya ince çizgili kabanın içine lavanta hırka ya da kalın dokulu geniş kollu lavanta balıkçı kazak giyip gri kumaş pantolonla tamamla. Süet mor çapraz çanta, lavanta atkı ve kahverengi loafer ayakkabılarla soğuk günlerde dahi zarafetinden ödün verme.',
    parcalar: ['Uzun Gri Yün Kaban', 'Kalın Lavanta Balıkçı Kazak', 'Lavanta Hırka & Atkı', 'Mor Deri & Süet Çanta', 'Gri Kumaş Etek & Pantolon']
  },
  {
    id: 32,
    mevsim: 'kis',
    renk: 'turuncu',
    renkAdi: 'Turuncu',
    renkHex: '#EA721B',
    ikincilRenkAdi: 'Gri',
    ikincilRenkHex: '#8F9196',
    renkEtiketi: 'Canlı Turuncu & Gri',
    fotograf: 'images/kis/canli-turuncu-gri.jpeg',
    baslik: 'Kışın Vitamin Dozu: Gri Kaban & Canlı Turuncu',
    kisaAciklama: 'Gri yün kaban ve çizgili takımları ateşli turuncu bere, atkı ve balıkçı kazaklarla aydınlat.',
    detayliStilNotu:
      'Kapalı kış gökyüzüne meydan okumak için nötr gri dış giyimini enerjik turuncu parçalarla canlandır. Uzun gri yün kabanın içine giyeceğin canlı turuncu balıkçı kazak ya da gri çizgili takım elbise üzerine takacağın turuncu örgü bere ve atkı anında dinamik bir sokak modası etkisi yaratır. Turuncu deri eldiven ve mini çanta dokunuşuyla hem sıcacık kal hem de tüm dikkatleri üzerine topla.',
    parcalar: ['Gri Uzun Yün Kaban', 'Turuncu Balıkçı Kazak', 'Turuncu Bere & Atkı', 'Turuncu Deri Eldiven', 'Gri Çizgili Takım']
  },
  {
    id: 33,
    mevsim: 'kis',
    renk: 'kirmizi',
    renkAdi: 'Kırmızı',
    renkHex: '#D8191E',
    ikincilRenkAdi: 'Bitter Çikolata',
    ikincilRenkHex: '#473028',
    renkEtiketi: 'Canlı Kırmızı & Bitter Çikolata',
    fotograf: 'images/kis/kirmizi-bitter-cikolata.jpeg',
    baslik: 'İddialı Kış İkonu: Kırmızı Kaban & Çikolata',
    kisaAciklama: 'Çarpıcı kırmızı yün kabanlar, bitter kahve balıkçı kazaklar ve uzun atkılarla göz kamaştıran kış silüeti.',
    detayliStilNotu:
      'Kırmızıyı siyah yerine bitter çikolata kahveyle eşleştirmek, kış kombinine çok daha zengin, sıcak ve haute-couture bir hava katar. Kahverengi balıkçı kazak ve pilili pantolon üzerine çarpıcı kırmızı uzun yün kaban giy; ya da tam tersi koyu kahve maksi kabanını uzun kırmızı yün atkı ve siyah deri eldivenlerle tamamla. Kırmızı topuklu bot ve keskin hatlı kırmızı el çantası ile kışın en unutulmaz görünümüne imza at.',
    parcalar: ['Kırmızı Yün Kaban', 'Bitter Kahve Balıkçı Kazak', 'Kahve Maksi Kaban', 'Uzun Kırmızı Atkı', 'Kırmızı El Çantası & Bot']
  },
  {
    id: 34,
    mevsim: 'kis',
    renk: 'mavi',
    renkAdi: 'Mavi',
    renkHex: '#123896',
    ikincilRenkAdi: 'Koyu Kahve',
    ikincilRenkHex: '#3F2D24',
    renkEtiketi: 'Elektrik Mavisi & Koyu Kahve',
    fotograf: 'images/kis/elektrik-mavisi-koyu-kahve.jpeg',
    baslik: 'Modern Kış Kontrastı: Elektrik Mavisi & Kahve',
    kisaAciklama: 'Koyu kahve kabanlar ve tüylü trikolarla çarpıcı bir uyum yakalayan elektrik mavisi bere, eldiven ve kazaklar.',
    detayliStilNotu:
      'Derin kahvenin sakin sıcaklığı ile elektrik mavisinin enerjik parıltısı, kış sokaklarında modern ve stil sahibi bir imza yaratır. Kahverengi yün kaban ve düz jean kombinini kobalt mavisi bere, atkı ve deri eldivenlerle anında yükselt. İç mekân kombinlerinde ise elektrik mavisi kalın örgü kazağı koyu kahve kumaş pantolon veya saten etekle eşleştirip gümüş zincir kolyelerle parlat.',
    parcalar: ['Elektrik Mavisi Kazak', 'Kahverengi Yün Kaban', 'Kobalt Bere & Atkı', 'Mavi Deri Eldiven', 'Kahve Deri Bot']
  },
  {
    id: 35,
    mevsim: 'kis',
    renk: 'yesil',
    renkAdi: 'Yeşil',
    renkHex: '#73A042',
    ikincilRenkAdi: 'Kahve Çekirdeği',
    ikincilRenkHex: '#43332C',
    renkEtiketi: 'Canlı Yeşil & Kahve Çekirdeği',
    fotograf: 'images/kis/canli-yesil-kahve.jpeg',
    baslik: 'Doğanın Kış Yorumu: Canlı Yeşil & Kahve',
    kisaAciklama: 'Kahve kürk ve deri kabanlar, canlı yeşil yün atkılar ve eldivenlerle sıcacık ve sofistike kış kombinleri.',
    detayliStilNotu:
      'Kışın doğadan ilham alan en taze ikilisi canlı yeşil ve kahve çekirdeği tonudur. Peluş kahverengi kaban, bere ve kahve deri eldivenlerle oluşturduğun sıcak kış bazını canlı yeşil uzun atkıyla canlandır; ya da tam tersi iddialı yeşil bir yün kabanı kahve triko, denim ve büyük kahve süet çanta ile dengele. Dokulu yeşil clutch çanta ve deri ceket katmanlarıyla her ortamda özgün bir stil sergile.',
    parcalar: ['Yeşil Yün Kaban & Atkı', 'Kahve Kürk & Deri Kaban', 'Kahve Deri Eldiven', 'Yeşil Dokulu Clutch', 'Kahve Bere']
  }
];

/* ==========================================================================
   UYGULAMA DURUMU (STATE) & DOM ELEMANLARI
   ========================================================================== */
let aktifMevsim = 'ilkbahar';
let aktifRenk = 'tumu';
let filtrelenmisKombinler = [];
let aktifModalIndex = -1;

const seasonCards = document.querySelectorAll('.season-card');
const navLinks = document.querySelectorAll('.nav-link');
const colorFiltersEl = document.getElementById('color-filters');
const outfitGridEl = document.getElementById('outfit-grid');
const activeSeasonTitleEl = document.getElementById('active-season-title');
const activeSeasonNoteEl = document.getElementById('active-season-note');
const visibleCountEl = document.getElementById('visible-count');
const totalOutfitCountEl = document.getElementById('total-outfit-count');

/* Modal Elemanları */
const modalBackdrop = document.getElementById('outfit-modal');
const modalCloseBtn = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');
const modalSeasonBadge = document.getElementById('modal-season-badge');
const modalIndexBadge = document.getElementById('modal-index-badge');
const modalTitle = document.getElementById('modal-title');
const modalShortDesc = document.getElementById('modal-short-desc');
const modalSwatches = document.getElementById('modal-swatches');
const modalAdvice = document.getElementById('modal-advice');
const modalPieces = document.getElementById('modal-pieces');
const modalPrevBtn = document.getElementById('modal-prev');
const modalNextBtn = document.getElementById('modal-next');

/* ==========================================================================
   YARDIMCI FONKSİYONLAR
   ========================================================================== */
function mevsimSayilariniGuncelle() {
  if (totalOutfitCountEl) {
    totalOutfitCountEl.textContent = kombinler.length;
  }

  Object.keys(mevsimBilgileri).forEach((mevsimKey) => {
    const adet = kombinler.filter((item) => item.mevsim === mevsimKey).length;
    const badge = document.querySelector(`[data-count-for="${mevsimKey}"]`);
    if (badge) {
      badge.textContent = adet;
    }
  });
}

function aktifMevsimGorunumunuGuncelle() {
  seasonCards.forEach((card) => {
    const isActive = card.dataset.season === aktifMevsim;
    card.classList.toggle('active', isActive);
    card.setAttribute('aria-selected', String(isActive));
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.navSeason === aktifMevsim);
  });

  const bilgi = mevsimBilgileri[aktifMevsim];
  activeSeasonTitleEl.textContent = bilgi.baslik;
  activeSeasonNoteEl.textContent = bilgi.not;
}

function renkFiltreleriniOlustur() {
  const mevsimKombinleri = kombinler.filter((item) => item.mevsim === aktifMevsim);

  // Seçili mevsimde yer alan benzersiz renk kategorilerini topla
  const renkHaritasi = new Map();
  mevsimKombinleri.forEach((item) => {
    if (!renkHaritasi.has(item.renk)) {
      renkHaritasi.set(item.renk, {
        key: item.renk,
        ad: item.renkAdi,
        hex: item.renkHex,
        adet: 1
      });
    } else {
      renkHaritasi.get(item.renk).adet += 1;
    }
  });

  colorFiltersEl.innerHTML = '';

  // "Tümü" butonu
  const tumuBtn = document.createElement('button');
  tumuBtn.type = 'button';
  tumuBtn.className = `color-chip${aktifRenk === 'tumu' ? ' active' : ''}`;
  tumuBtn.dataset.color = 'tumu';
  tumuBtn.setAttribute('aria-pressed', String(aktifRenk === 'tumu'));
  tumuBtn.innerHTML = `
    <span class="color-swatch color-swatch-all" aria-hidden="true"></span>
    <span>Tümü</span>
    <span class="color-chip-count">(${mevsimKombinleri.length})</span>
  `;
  tumuBtn.addEventListener('click', () => renkSec('tumu'));
  colorFiltersEl.appendChild(tumuBtn);

  // Dinamik mevsim renk butonları
  renkHaritasi.forEach((renkObj) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const secili = aktifRenk === renkObj.key;
    btn.className = `color-chip${secili ? ' active' : ''}`;
    btn.dataset.color = renkObj.key;
    btn.setAttribute('aria-pressed', String(secili));
    btn.innerHTML = `
      <span class="color-swatch" style="background-color: ${renkObj.hex};" aria-hidden="true"></span>
      <span>${renkObj.ad}</span>
      <span class="color-chip-count">(${renkObj.adet})</span>
    `;
    btn.addEventListener('click', () => renkSec(renkObj.key));
    colorFiltersEl.appendChild(btn);
  });
}

function galeriyiOlustur() {
  filtrelenmisKombinler = kombinler.filter((item) => {
    const mevsimUygun = item.mevsim === aktifMevsim;
    const renkUygun = aktifRenk === 'tumu' || item.renk === aktifRenk;
    return mevsimUygun && renkUygun;
  });

  visibleCountEl.textContent = filtrelenmisKombinler.length;
  outfitGridEl.innerHTML = '';

  if (filtrelenmisKombinler.length === 0) {
    outfitGridEl.innerHTML = `
      <div class="empty-state">
        Bu filtreye uygun kombin bulunamadı. Başka bir renk tonu seçebilirsin.
      </div>
    `;
    return;
  }

  filtrelenmisKombinler.forEach((kombin, index) => {
    const card = document.createElement('article');
    card.className = 'outfit-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${kombin.baslik} — stil detaylarını aç`);
    card.style.animationDelay = `${Math.min(index * 45, 320)}ms`;

    card.innerHTML = `
      <div class="outfit-media">
        <img src="${kombin.fotograf}" alt="${kombin.baslik} (${kombin.renkEtiketi})" loading="lazy" />
        <div class="outfit-media-overlay" aria-hidden="true"></div>

        <span class="card-color-badge">
          <span class="duo-dots" aria-hidden="true">
            <span class="duo-dot" style="background-color: ${kombin.renkHex};"></span>
            <span class="duo-dot" style="background-color: ${kombin.ikincilRenkHex};"></span>
          </span>
          <span>${kombin.renkAdi}</span>
        </span>

        <span class="card-hover-cta" aria-hidden="true">Stil Notu →</span>
      </div>

      <div class="outfit-info">
        <span class="outfit-duo-label">${kombin.renkEtiketi}</span>
        <h3 class="outfit-title">${kombin.baslik}</h3>
        <p class="outfit-desc">${kombin.kisaAciklama}</p>
      </div>
    `;

    card.addEventListener('click', () => modaliAc(index));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        modaliAc(index);
      }
    });

    outfitGridEl.appendChild(card);
  });
}

function mevsimSec(mevsimKey, kaydir = false) {
  if (!mevsimBilgileri[mevsimKey]) return;
  aktifMevsim = mevsimKey;
  aktifRenk = 'tumu';
  aktifMevsimGorunumunuGuncelle();
  renkFiltreleriniOlustur();
  galeriyiOlustur();

  if (kaydir) {
    const hedef = document.getElementById('mevsim-secimi');
    if (hedef) {
      hedef.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

function renkSec(renkKey) {
  aktifRenk = renkKey;
  renkFiltreleriniOlustur();
  galeriyiOlustur();
}

/* ==========================================================================
   MODAL YÖNETİMİ
   ========================================================================== */
function modalIceriginiDoldur(index) {
  const kombin = filtrelenmisKombinler[index];
  if (!kombin) return;

  aktifModalIndex = index;
  modalImage.src = kombin.fotograf;
  modalImage.alt = `${kombin.baslik} — ${kombin.renkEtiketi}`;

  const mevsimAdi = mevsimBilgileri[kombin.mevsim]?.ad || kombin.mevsim;
  modalSeasonBadge.textContent = mevsimAdi;
  modalIndexBadge.textContent = `${index + 1} / ${filtrelenmisKombinler.length}`;

  modalTitle.textContent = kombin.baslik;
  modalShortDesc.textContent = kombin.kisaAciklama;
  modalAdvice.textContent = kombin.detayliStilNotu;

  modalSwatches.innerHTML = `
    <span class="modal-swatch-item">
      <span class="modal-swatch-dot" style="background-color: ${kombin.renkHex};"></span>
      <span>${kombin.renkEtiketi.split('&')[0].trim()}</span>
    </span>
    <span class="modal-swatch-item">
      <span class="modal-swatch-dot" style="background-color: ${kombin.ikincilRenkHex};"></span>
      <span>${kombin.ikincilRenkAdi}</span>
    </span>
  `;

  modalPieces.innerHTML = '';
  (kombin.parcalar || []).forEach((parca) => {
    const tag = document.createElement('span');
    tag.className = 'piece-tag';
    tag.textContent = parca;
    modalPieces.appendChild(tag);
  });

  const coklu = filtrelenmisKombinler.length > 1;
  modalPrevBtn.style.visibility = coklu ? 'visible' : 'hidden';
  modalNextBtn.style.visibility = coklu ? 'visible' : 'hidden';
}

function modaliAc(index) {
  modalIceriginiDoldur(index);
  modalBackdrop.hidden = false;
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => {
    modalBackdrop.classList.add('open');
  });
  modalCloseBtn.focus();
}

function modaliKapat() {
  modalBackdrop.classList.remove('open');
  document.body.classList.remove('modal-open');
  setTimeout(() => {
    if (!modalBackdrop.classList.contains('open')) {
      modalBackdrop.hidden = true;
    }
  }, 260);
}

function modalGecis(yon) {
  if (filtrelenmisKombinler.length <= 1) return;
  const yeniIndex =
    (aktifModalIndex + yon + filtrelenmisKombinler.length) % filtrelenmisKombinler.length;
  modalIceriginiDoldur(yeniIndex);
}

/* ==========================================================================
   OLAY DİNLEYİCİLERİ (EVENT LISTENERS)
   ========================================================================== */
seasonCards.forEach((card) => {
  card.addEventListener('click', () => mevsimSec(card.dataset.season));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => mevsimSec(link.dataset.navSeason, true));
});

modalCloseBtn.addEventListener('click', modaliKapat);

modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) {
    modaliKapat();
  }
});

modalPrevBtn.addEventListener('click', () => modalGecis(-1));
modalNextBtn.addEventListener('click', () => modalGecis(1));

document.addEventListener('keydown', (e) => {
  if (modalBackdrop.hidden) return;
  if (e.key === 'Escape') {
    modaliKapat();
  } else if (e.key === 'ArrowLeft') {
    modalGecis(-1);
  } else if (e.key === 'ArrowRight') {
    modalGecis(1);
  }
});

/* ==========================================================================
   BAŞLATMA (INIT)
   ========================================================================== */
mevsimSayilariniGuncelle();
mevsimSec(aktifMevsim);
