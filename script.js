// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum Dolaşım 3. Döngü 3. Grup 22-23)
// NOT: PDF'te cevap anahtarı olmadığı için varsayılan olarak A şıkkı doğru kabul edilmiştir.
// Lütfen cevap anahtarını kontrol ederek 'correctAnswer' alanlarını güncelleyiniz.

const questions = [
  {
    "qNumber": "1",
    "question": "Aşağıdakilerden hangisi ARDS Berlin kriterlerinden değildir?",
    "options": [
      "PaO2/FiO2 oranı > 300 mmHg olmalıdır",
      "Pulmoner ödeme bilateral opasiteler eşlik etmeli",
      "Solunumsal şikayetler en az 1 hf olmalı veya bir önceki haftaya göre kötüleşmeli",
      "Zeminde Kalp yetmezliği olmamalı (EKO ile dışlanmalı)",
      "PaO2/FiO2 oranı < 300 mmHg olmalıdır"
    ],
    "correctAnswer": "PaO2/FiO2 oranı > 300 mmHg olmalıdır"
  },
  {
    "qNumber": "2",
    "question": "Aşağıdakilerden hangisi aspirasyon pnömonisi ve pnömonitisi tanımları arasındaki farkı ifade eder?",
    "options": [
      "Aspirasyon pnömonitisi akciğere toksik maddelerin aspirasyonu ile gelişen kimyasal bir pnömonitis iken aspirasyon pnömonisi, Enfeksiyon etkenleriyle kolonize olmuş orofarengeal sekresyonun aspirasyonunu ifade eder",
      "Aspirasyon pnömonitisi daha çok genç bireylerde görülürken aspirasyon pnömonisi daha çok ileri yaşta görülür",
      "Aspirasyon pnömonisi uzun süren hastane yatışına neden olurken, aspirasyon pnömonitisi ayaktan tedavi edilebilir",
      "Aspirasyon pnömonisi akciğere toksik maddelerin aspirasyonu ile gelişen kimyasal bir pnömonitis iken, aspirasyon pnömonisi enfeksiyon etkenleriyle kolonize olmuş orofarengeal sekresyonun aspirasyonunu ifade eder",
      "Aspirasyon pnömonisi ve pnömonitisi aynı klinik tabloyu ifade eder"
    ],
    "correctAnswer": "Aspirasyon pnömonitisi akciğere toksik maddelerin aspirasyonu ile gelişen kimyasal bir pnömonitis iken aspirasyon pnömonisi, Enfeksiyon etkenleriyle kolonize olmuş orofarengeal sekresyonun aspirasyonunu ifade eder"
  },
  {
    "qNumber": "3",
    "question": "Aşağıdakilerden hangilerinde esas solunumsal problem Tip-II solunum yetmezliği değildir?",
    "options": [
      "Alveoler hemoraji",
      "KOAH",
      "OSAS",
      "Kifoskolyoz",
      "Hipoventilasyon"
    ],
    "correctAnswer": "Alveoler hemoraji"
  },
  {
    "qNumber": "4",
    "question": "Aşağıdakilerden hangisi solunum yetmezliğinin tanımıdır?",
    "options": [
      "Deniz seviyesinde, oda havası solurken arter kanında PaO2'nin <60mmHg ve/veya PaCO2'nin >45 mmHg olması",
      "Deniz seviyesinde, oksijen tedavisine rağmen arter kanında PaO2'nin <55mmHg ve/veya PaCO2'nin >45 mmHg olması",
      "Deniz seviyesinde, oksijen tedavisine rağmen arter kanında PaO2'nin <60mmHg ve/veya PaCO2'nin >45 mmHg olması",
      "Deniz seviyesinde, oda havasında venöz kanda PaO2'nin <60mmHg ve/veya PaCO2'nin >50 mmHg olması",
      "Deniz seviyesinde, oda havasında venöz kanda PaO2'nin <55mmHg ve/veya PaCO2'nin >45 mmHg olması"
    ],
    "correctAnswer": "Deniz seviyesinde, oda havası solurken arter kanında PaO2'nin <60mmHg ve/veya PaCO2'nin >45 mmHg olması"
  },
  {
    "qNumber": "5",
    "question": "Aşağıdakilerden hangisi yüksek akımlı oksijen verme sistemidir?",
    "options": [
      "Yüksek akışlı nazal kanül",
      "Nazal Kanül",
      "Rezervuarlı maske",
      "Oronazal maske",
      "Orofarengeal kateter"
    ],
    "correctAnswer": "Yüksek akışlı nazal kanül"
  },
  {
    "qNumber": "6",
    "question": "Noninvaziv mekanik ventilasyon uygulaması sırasında hangisi doğru olamaz?",
    "options": [
      "Bilinci ve kooperasyonu olmayan hastalarda invaziv mekanik ventilasyona gidişi engeller",
      "Kapalı alveoller açılır",
      "Oksijenasyonda iyileşme",
      "Açık alveollerin distansiyonu",
      "İnterstisyumdaki sıvının mekanik etkiyle yanlara itilmesiyle alveolden gaz geçişinin kolaylaşması"
    ],
    "correctAnswer": "Bilinci ve kooperasyonu olmayan hastalarda invaziv mekanik ventilasyona gidişi engeller"
  },
  {
    "qNumber": "7",
    "question": "Aşağıdakilerden hangisi KOAH alevlenmesinde hastaneye yatış endikasyonlarından biri değildir?",
    "options": [
      "FEV1 değerinin %50'nin altında olması",
      "Eşlik eden ciddi komorbiditelerin olması",
      "Akut solunum yetmezliği gelişmiş olması",
      "Siyanoz, periferik ödem gibi yeni fizik muayene bulgularının eklenmiş olması",
      "Takipne, oksijen saturasyonu düşüklüğü gibi bulguların varlığı"
    ],
    "correctAnswer": "FEV1 değerinin %50'nin altında olması"
  },
  {
    "qNumber": "8",
    "question": "Aşağıdaki durumlardan hangisi palpasyon ile saptanamaz?",
    "options": [
      "Plevral efüzyon",
      "Servikal lenfadenopati",
      "Trakeal deviasyon",
      "Tek taraflı solunumda azalma",
      "Cilt altı amfizem"
    ],
    "correctAnswer": "Plevral efüzyon"
  },
  {
    "qNumber": "9",
    "question": "Aşağıdakilerden hangisi Astım ve KOAH arasındaki farklar açısından yanlıştır?",
    "options": [
      "Hava yolu hiperreaktivitesi KOAH'da daha belirgindir",
      "Hava yolu obstrüksiyonun reversibl özelliği astımda daha belirgindir",
      "Parankim harabiyeti KOAH'da mevcuttur",
      "KOAH'lı hastalar genellikle daha ileri yaştadır",
      "Sigara öyküsü KOAH'da daha sıktır"
    ],
    "correctAnswer": "Hava yolu hiperreaktivitesi KOAH'da daha belirgindir"
  },
  {
    "qNumber": "10",
    "question": "Aşağıdaki PA AC grafisi bulgularından hangisi KOAH'a özgü değildir?",
    "options": [
      "Alt zonlarda retiküler gölgelenme artışı",
      "Diyafragmalarda düzleşme",
      "Damla kalp bulgusu",
      "Retrosternal havalı alanda genişleme (Lateral grafi bulgusu)",
      "İnterkostal aralıklarda genişleme"
    ],
    "correctAnswer": "Alt zonlarda retiküler gölgelenme artışı"
  },
  {
    "qNumber": "11",
    "question": "Aşağıdaki durumlardan hangisinde vibrasyon torasik artmış olarak saptanır?",
    "options": [
      "Pnömoni",
      "Pnömotoraks",
      "Plevral efüzyon",
      "Ampiyem",
      "Yaygın plevral kalınlaşma"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "12",
    "question": "Aşağıdakilerden hangisi restriktif solunum kusurunda görülebilecek anormalliklerden biri değildir?",
    "options": [
      "Rezidüel volüm artar",
      "FVC azalır",
      "Total akciğer kapasitesi azalır",
      "Akım volüm eğrisinin eğimi artar",
      "FEV1/FVC normaldir"
    ],
    "correctAnswer": "Rezidüel volüm artar"
  },
  {
    "qNumber": "13",
    "question": "Aşağıdaki durumlardan hangisinde DLCO'da azalma beklenmez?",
    "options": [
      "Yatar pozisyon",
      "İleri yaş",
      "Amfizem",
      "Pulmoner Ödem",
      "İnterstisyel akciğer hastalıkları"
    ],
    "correctAnswer": "Yatar pozisyon"
  },
  {
    "qNumber": "14",
    "question": "Aşağıdakilerden hangisi astım için yanlış bilgidir?",
    "options": [
      "En sık ileri yaş erkeklerde görülür",
      "Öksürük, hırıltı solunum, nefes darlığı en sık görülen semptomlardır",
      "Semptomların şiddeti mevsimlere göre değişebilir",
      "Gece ve sabaha karşı semptomlar daha şiddetlidir",
      "Allerjen maruziyeti semptomların şiddetlenmesinde önemli rol oynar"
    ],
    "correctAnswer": "En sık ileri yaş erkeklerde görülür"
  },
  {
    "qNumber": "15",
    "question": "Aşağıdaki durumlardan hangisi KOAH'da inhaler steroid kullanım endikasyonlarından biri değildir?",
    "options": [
      "Hastanın sık pnömoni geçirmesi",
      "Alevlenme nedeni ile hastaneye yatış öyküsü olması",
      "Kan eozinofil sayısı >300/mL",
      "Eşlik eden astım varlığı",
      "Yılda 2 kezden fazla alevlenme öyküsü"
    ],
    "correctAnswer": "Hastanın sık pnömoni geçirmesi"
  },
  {
    "qNumber": "16",
    "question": "Aşağıdakilerden hangisi KOAH'da gözlenebilecek SFT (Solunum Fonksiyon testi) bulgularından biri değildir?",
    "options": [
      "RV/TLC oranı düşer",
      "RV (Rezidüel volüm) artar",
      "Total Akciğer Kapasitesi (TLC) artar",
      "DLCO (Karbonmonoksit Difüzyon Kapasitesi) azalır",
      "FEV1/FVC değeri düşer"
    ],
    "correctAnswer": "RV/TLC oranı düşer"
  },
  {
    "qNumber": "17",
    "question": "Aşağıdakilerden hangisi Alfa 1 Antitripsin eksikliği düşündüren durumlardan biri değildir?",
    "options": [
      "Üst lob amfizemi",
      "Ailede AAT eksikliği",
      "Sigara içmeyen hastada gelişen KOAH",
      "Erken yaşta KOAH (<50 yaş)",
      "Ailede erken yaşta KOAH (<50 yaş)"
    ],
    "correctAnswer": "Üst lob amfizemi"
  },
  {
    "qNumber": "18",
    "question": "Hemoptizi ile ilgili aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Kanın asidik pH'da olması hemoptiziyi destekler",
      "En sık bronşial arterlerden kaynaklanır",
      "Hastanın tek seferde 150 ml den fazla kan tükürmesi masif hemoptizi olarak tanımlanır",
      "İatrojenik nedenli hemoptiziler de olabilir",
      "Bronşiektazi sık görülen hemoptizi nedenlerinden biridir"
    ],
    "correctAnswer": "Kanın asidik pH'da olması hemoptiziyi destekler"
  },
  {
    "qNumber": "19",
    "question": "Pnömokonyoz gelişimiyle hangisi ilişkili değildir?",
    "options": [
      "İşyerinin büyüklüğü",
      "Çalışanın işyerinde bulunma süresi",
      "İşyeri ortam havasındaki fibrozan partikül yoğunluğu",
      "İşyeri ortam havasındaki fibrozan partikül çapı",
      "Çalışanın sigara kullanıyor olması"
    ],
    "correctAnswer": "İşyerinin büyüklüğü"
  },
  {
    "qNumber": "20",
    "question": "İnfluenza için yanlışı işaretleyiniz?",
    "options": [
      "Çocuklarda bebeklerde pek hastalık yapmaz, yapsa da hafif seyreder",
      "Ülkemizde her yıl güz ve kış mevsimlerinde salgın yapar",
      "Son 10 gün içinde başlayan ateş ve öksürük en sık rastlanan klinik tablodur",
      "Bazen pnömoniye dönüşebilir",
      "Kronik kardiyopulmoner hastalıklarda alevlenmeye yol açabilir"
    ],
    "correctAnswer": "Çocuklarda bebeklerde pek hastalık yapmaz, yapsa da hafif seyreder"
  },
  {
    "qNumber": "21",
    "question": "Akciğer tüberkülozu tanısıyla tedavi başlanan hastanın bulaştırıcılığı ortalama ne zaman sona erer?",
    "options": [
      "15-20 günde",
      "2-3 ayda",
      "5-6 günde",
      "5-6 ayda",
      "60-90 günde"
    ],
    "correctAnswer": "15-20 günde"
  },
  {
    "qNumber": "22",
    "question": "Hangisi tüberküloz için yeterince tanı koydurucu değildir?",
    "options": [
      "Hastanın akciğer tüberkülozuyla uyumlu radyolojik bulgularının olması",
      "Uygun kliniği olan hastada balgamda ARB pozitifliği",
      "Biyopside tüberkülozla uyumlu kazeifikasyon nekrozu içeren granülom varlığı",
      "Balgam kültüründe tüberküloz basilinin üremesi",
      "Hasta örneklerinde nükleik asit çoğaltma testlerinin tüberküloz için pozitif bulunması"
    ],
    "correctAnswer": "Hastanın akciğer tüberkülozuyla uyumlu radyolojik bulgularının olması"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdakilerden hangisinde dirençli tüberküloz olasılığı güçlü değildir?",
    "options": [
      "65 yaş üzerindeki tüberküloz hastaları",
      "Başlangıç tedavisine yetersiz yanıt olması",
      "Negatifleşen balgamın tekrar ARB (+) olması",
      "Dirençli tüberküloz hastası ile temas öyküsü olanlar",
      "Önceden antitüberküloz tedavi almış olgular"
    ],
    "correctAnswer": "65 yaş üzerindeki tüberküloz hastaları"
  },
  {
    "qNumber": "24",
    "question": "Hangisi hastanede gelişen pnömonidir?",
    "options": [
      "Hastaneye yattıktan 48 saat sonra pnömoni gelişen olgular",
      "Hastaneye yatışı takiben 48 içinde pnömoni gelişen olgular",
      "Hastaneye son 48 saat içinde pnömoni tanısıyla yatırılan olgular",
      "Hastaneden taburcu olduktan 48 saat sonrasında pnömoni olan olgular",
      "Hastaneye 48 saatten önce pnömoni tanısıyla yatırılan olgular"
    ],
    "correctAnswer": "Hastaneye yattıktan 48 saat sonra pnömoni gelişen olgular"
  },
  {
    "qNumber": "25",
    "question": "Nefes darlığı ile başvuran 28 yaşındaki kadın hastanın akciğer grafisinde tipik hampton hörgücü opasite izlendi. Bu olguda en olası tanı hangisidir?",
    "options": [
      "Pulmoner tromboemboli",
      "Akciğer karsinomu",
      "Ampiyem",
      "Reaktivasyon tüberkülozu",
      "Sarkoidoz"
    ],
    "correctAnswer": "Pulmoner tromboemboli"
  },
  {
    "qNumber": "26",
    "question": "Aşağıdakilerden hangisi yıllık grip aşısı yapılması tıbben önerilen kişilerden biri değildir?",
    "options": [
      "Gebe olmayan doğurganlık çağındaki kadınlar",
      "65 yaş üzeri kişiler",
      "Kronik akciğer kalp hastalığı olanlar",
      "Sağlık personeli",
      "Diyabetes mellitus ve kronik böbrek hastalığı olanlar"
    ],
    "correctAnswer": "Gebe olmayan doğurganlık çağındaki kadınlar"
  },
  {
    "qNumber": "27",
    "question": "Plevral sıvı nedeniyle sevk edilen 33 yaşındaki kadın hastanın plevral sıvı örneğinde %80 lenfosit, %20 diğer hücresel elemanlar tespit edildi. Tüberküloz olduğu düşünülen bu olguda tanıyı güçlendirmek için, plevral sıvıda ayrıca hangi biyokimyasal tetkik yapılmalıdır?",
    "options": [
      "Adenozin deaminaz",
      "Anjiyotensin konverting enzim",
      "Proteinaz aktivitesi",
      "Laktik dehidrogenaz",
      "Alfa-1 antitripsin"
    ],
    "correctAnswer": "Adenozin deaminaz"
  },
  {
    "qNumber": "28",
    "question": "\"COVID-19 ile uyumlu bir enfeksiyon sırasında veya sonrasında gelişen belirti ve semptomlar 12 haftadan fazla sürer ve alternatif bir tanı ile açıklanmaz\" Bu tanım aşağıdakilerden hangisini ifade eder?",
    "options": [
      "Post COVID-19",
      "Ongoing COVID-19",
      "Long COVID-19",
      "Late COVID-19",
      "Prolonged COVID-19"
    ],
    "correctAnswer": "Post COVID-19"
  },
  {
    "qNumber": "29",
    "question": "Wells skoru 1 olarak hesaplanan olguda D-Dimer normal bulundu. Bu olguda sonraki adım ne olmalıdır?",
    "options": [
      "Ek tetkik gerekmez",
      "Pulmoner CT anjiyo",
      "Alt ekstremite doppler",
      "V/P Sintigrafisi",
      "Ekokardiyografi"
    ],
    "correctAnswer": "Ek tetkik gerekmez"
  },
  {
    "qNumber": "30",
    "question": "Bir işyerinde çalışan veya o işyerinden emekli olan bir kişide ortaya çıkan bir hastalık aşağıdakilerden hangi durumda \"meslek hastalığı\" tanımına uymaz?",
    "options": [
      "O iş için belirlenen yükümlülük süresinin geçmiş olması",
      "O iş için tanımlanan mesleki ajanların o işyerinde bulunması",
      "O hastalığın o iş kolunda çalışanlarda sık görülmesi",
      "O işe girdikten sonra o hastalığın gelişmesi",
      "O işle ilgili tanımlanan meslek hastalığı ile uyumlu klinik bulguların varlığı"
    ],
    "correctAnswer": "O iş için belirlenen yükümlülük süresinin geçmiş olması"
  },
  {
    "qNumber": "31",
    "question": "Aşağıda verilenlerden hangisi Virchow triadı (üçlüsü) maddeleri arasında yer alır?",
    "options": [
      "Endotel hasarı",
      "Hemoraji",
      "Permeabilite artışı",
      "Vazodilatasyon",
      "Konjesyon"
    ],
    "correctAnswer": "Endotel hasarı"
  },
  {
    "qNumber": "32",
    "question": "Toplumda gelişmiş ve ayaktan tedavi edilen bir bakteriyel pnömonide -beklenmedik bir durum olmamak koşuluyla- tedaviye başladıktan yaklaşık kaç gün sonra röntgen kontrolü önerilir?",
    "options": [
      "20 gün",
      "3 gün",
      "7 gün",
      "5 gün",
      "60 gün"
    ],
    "correctAnswer": "20 gün"
  },
  {
    "qNumber": "33",
    "question": "Sağ akciğer total atelektazisi ile başvuran 72 yaşındaki erkek hastada etyolojik neden olarak akciğer kanseri düşünüldü ve histopatolojik tanı için invaziv işlem planlandı. Bu olguda en uygun invaziv tanı yöntemi hangisidir?",
    "options": [
      "Bronkoskopi",
      "Transtorasik iğne biyopsisi",
      "Plevral sıvı örnekleme",
      "Periferik kan sitolojisi",
      "Lenf nodu aspirasyonu"
    ],
    "correctAnswer": "Bronkoskopi"
  },
  {
    "qNumber": "34",
    "question": "Rezolüsyonu geciken pnömoni ne anlama gelir?",
    "options": [
      "Klinik olarak iyileşmiş ama röntgen bulguları henüz yeterince düzelmemiş olgu",
      "Röntgen bulguları iyileşmiş ama kliniği henüz yeterince düzelmemiş olgu",
      "Kliniği iyileşmiş ama laboratuvar testleri henüz yeterince düzelmemiş olgu",
      "Röntgen bulguları düzelmiş ama laboratuvar testleri henüz yeterince iyileşmemiş olgu",
      "Röntgen bulguları düzelmiş ama laboratuvar testleri ve klinik bulguları henüz yeterince iyileşmemiş olgu"
    ],
    "correctAnswer": "Klinik olarak iyileşmiş ama röntgen bulguları henüz yeterince düzelmemiş olgu"
  },
  {
    "qNumber": "35",
    "question": "Akciğer kanseri tanısı konulan 65 yaşındaki erkek hastanın bronkoskopi sırasında kort vokal paralizisinin olduğu saptandı. Bu olgunun TNM durumu ile ilgili olarak aşağıdakilerden hangisi söylenebilir?",
    "options": [
      "T4 olgusudur",
      "N3 olgusudur",
      "T1 olgusudur",
      "M1 olgusudur",
      "N0 olgusudur"
    ],
    "correctAnswer": "T4 olgusudur"
  },
  {
    "qNumber": "36",
    "question": "BCG aşısının yapılmaması gereken kişiler arasında hangisi yer almaz?",
    "options": [
      "5 yaş altı çocuklar",
      "Kortikosteroid tedavi alanlar",
      "Tüberküloz geçirmiş kişiler",
      "PPD testi 6 mm ve üzerinde pozitif olanlar",
      "Daha önce BCG yapılmış kişiler"
    ],
    "correctAnswer": "5 yaş altı çocuklar"
  },
  {
    "qNumber": "37",
    "question": "Akciğer kanserinde balgam sitolojisi ile tanı koyma olasılığı hangisinde daha yüksektir?",
    "options": [
      "Küçük hücreli akciğer karsinomu",
      "Büyük hücreli karsinom",
      "Karsinoid tümör",
      "Adenokarsinom",
      "Adenoid kistik karsinom"
    ],
    "correctAnswer": "Küçük hücreli akciğer karsinomu"
  },
  {
    "qNumber": "38",
    "question": "Aşağıda verilenlerden hangisi hemorajik plevral efüzyon nedenleri arasında yer alır?",
    "options": [
      "Pulmoner tromboemboli",
      "Kalp yetmezliği",
      "Romatoid arthrit",
      "Nefrotik sendrom",
      "Pnömoni"
    ],
    "correctAnswer": "Pulmoner tromboemboli"
  },
  {
    "qNumber": "39",
    "question": "Aşağıda verilen plevral sıvılardan hangisi kapiller permebilite artışı sonucu gelişir?",
    "options": [
      "Tüberkülöz plörezi",
      "Kalp yetmezliği",
      "Nefrotik sendrom",
      "Hipoalbüminemi",
      "Şilöz plevral efüzyon"
    ],
    "correctAnswer": "Tüberkülöz plörezi"
  },
  {
    "qNumber": "40",
    "question": "Aşağıda verilen radyografide gözlenen patoloji için en uygun seçenek hangisidir?",
    "options": [
      "Plevral efüzyon",
      "Pnömotoraks",
      "Akciğer ödemi",
      "Kitle",
      "Kavite"
    ],
    "correctAnswer": "Plevral efüzyon"
  },
  {
    "qNumber": "41",
    "question": "Dekübitis akciğer grafisi hangi durumda istenir?",
    "options": [
      "Az miktar plevral sıvıyı görüntülemek için",
      "Kalp arkası lezyonları görüntülemek için",
      "Apikal yerleşimli kot ve klavikula arkasına gizlenen lezyonlar için",
      "Pnömotoraksı daha iyi görüntüleyebilmek için",
      "Endobronşiyal tümörü görüntülemek için"
    ],
    "correctAnswer": "Az miktar plevral sıvıyı görüntülemek için"
  },
  {
    "qNumber": "42",
    "question": "Plöretik ağrı için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Yan ağrı tipik değildir",
      "Göğüs ön bölgede hissedilir",
      "Visseral plevra ağrılıdır",
      "Ağrı dermatomal düzen göstermez",
      "Analjezik cevabı vardır"
    ],
    "correctAnswer": "Yan ağrı tipik değildir"
  },
  {
    "qNumber": "43",
    "question": "Aşağıdakilerden hangisi dispne patogenezinde yanlış eşleştirilmiştir?",
    "options": [
      "Kompliyans artışı Medullar kemoreseptörler",
      "Havayolu basıncında artış-Havayolu reseptörleri",
      "Hipoksemi-Karotis arter cisimciği",
      "Hiperkarbi-Medullar kemoreseptörler",
      "Kompliyans azalması-Akciğer mekanoreseptörler"
    ],
    "correctAnswer": "Kompliyans artışı Medullar kemoreseptörler"
  },
  {
    "qNumber": "44",
    "question": "Aşağıdakilerden hangisi nikotinin pozitif güçlendirici etkilerinden değildir?",
    "options": [
      "Anksiyete azalma",
      "Konsantrasyonda artma",
      "Hafızada iyileşme",
      "Zevk alma",
      "İş performansında artma"
    ],
    "correctAnswer": "Anksiyete azalma"
  },
  {
    "qNumber": "45",
    "question": "Aşağıdakilerden hangisi nikotin molekülü için doğrudur?",
    "options": [
      "Alkali ortamda kolay emilir",
      "Sıvı formu yoktur",
      "Kotinin kanda 64 saat kalır",
      "Bir sigarada ortalama 40mg vardır",
      "Vazodilatatör etkilidir"
    ],
    "correctAnswer": "Alkali ortamda kolay emilir"
  },
  {
    "qNumber": "46",
    "question": "Tütün bağımlılığı sendromunun tedavisinde kullanılan Bupropion için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Başlangıç dozu 3 gün tok karnına tek doz 150mg tablettir",
      "Başlangıç dozu 3 gün tok karnına tek doz 250mg tablettir",
      "Başlangıç dozu 3 gün tok karnına tek doz 350mg tablettir",
      "Başlangıç dozu 3 gün tok karnına tek doz 600mg tablettir",
      "Başlangıç dozu 3 gün tok karnına çift doz 150mg tablettir"
    ],
    "correctAnswer": "Başlangıç dozu 3 gün tok karnına tek doz 150mg tablettir"
  },
  {
    "qNumber": "47",
    "question": "Bağ Doku Hastalıkların'da en sık bronşektazi birlikteliği olan hangisidir?",
    "options": [
      "Sjögren",
      "RA",
      "SLE",
      "Dermatomiyozit",
      "Polikondritit"
    ],
    "correctAnswer": "Sjögren"
  },
  {
    "qNumber": "48",
    "question": "Aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Komplike plevral sıvıda pH<7.1",
      "Plevral sıvı LDH<800",
      "Kan LDH>1000",
      "Plevral glukoz>55",
      "Plevral lökosit sayısı <100"
    ],
    "correctAnswer": "Komplike plevral sıvıda pH<7.1"
  },
  {
    "qNumber": "49",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 64 yaşında kadın hasta başvuruyor. Daha önce bırakma girişimi olmamış. Son 4 yıldır günde 25 adet sigara içiyormuş. İlk sigarasını sabah uyandıktan 15 dakika sonra içiyormuş. Son 1 yıldır HT (Beta blokör kullanıyor) ve Sedef tanısı (20 yıldır) varmış. Tetkiklerinde patoloji saptamadığınız bu hastanın davranış tedavisine ek olarak hangi tedaviyi önerirdiniz?",
    "options": [
      "Nikotin sakızı 4 mg",
      "Nikotin bandı 20TTS",
      "Nikotin Bandı 30TTS",
      "Nikotin bandı 10TTS",
      "Nikotin sakızı 2mg"
    ],
    "correctAnswer": "Nikotin sakızı 4 mg"
  },
  {
    "qNumber": "50",
    "question": "Aşağıdakilerden hangisi rüptüre Kist Hidatik görüntü bulgusudur?",
    "options": [
      "Çift kubbe",
      "Hampton",
      "Satellit",
      "Galaxy",
      "Yumurta kabuğu"
    ],
    "correctAnswer": "Çift kubbe"
  },
  {
    "qNumber": "51",
    "question": "Size gelmeden 20 gün önce grip geçiren 64 yaşındaki erkek hastanın hastanın son 10 gündür kuru vasıfta başlayan ve özellikle sabahları şiddetini artıran öksürüğü olmaya başlamış. FM'de farinksini hiperemik ve postanazal akıntısını (+) saptadıktan sonra tedavisini nasıl planlarsınız?",
    "options": [
      "Birinci kuşak antihistaminikler ve nazal dekonjestan",
      "Birinci kuşak antihistaminikler ve sistemik steroid",
      "Birinci kuşak antihistaminikler ve tiotroprium",
      "Birinci kuşak antihistaminikler ve amoksisilin",
      "Birinci kuşak antihistaminikler ve salbutamol"
    ],
    "correctAnswer": "Birinci kuşak antihistaminikler ve nazal dekonjestan"
  },
  {
    "qNumber": "52",
    "question": "Aşağıdakilerden hangisi 5R'nin müdahalesi değildir?",
    "options": [
      "Önderlik etme",
      "Engeller",
      "Yararlar",
      "Riskler",
      "İlişkilendirme"
    ],
    "correctAnswer": "Önderlik etme"
  },
  {
    "qNumber": "53",
    "question": "Acil servise 30 dk dır devam eden anginal vasıflı göğüs ağrısı ile başvuran 72 y. erkek hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Yaygın anterior MI",
      "Akut perikardit",
      "Inferoposterolateral MI",
      "Yüksek lateral MI",
      "Inferior Ml+Sağ ventrikül Mi"
    ],
    "correctAnswer": "Yaygın anterior MI"
  },
  {
    "qNumber": "54",
    "question": "Acil servise çarpıntı ve nefes darlığı şikayeti ile başvuran 22 yaşındaki kadın hastanın EKG'si aşağıdaki gibidir olası tanınız nedir?",
    "options": [
      "AVNRT",
      "Sinüs taşikardisi",
      "Ventriküler taşikardi",
      "Hızlı ventrikül cevaplı AF",
      "Multifokal atrial taşikardi"
    ],
    "correctAnswer": "AVNRT"
  },
  {
    "qNumber": "55",
    "question": "Acil servise anginal vasıflı göğüs ağrısı ile başvuran 48 yaşındakı kadın hastanın EKG'si aşağıdaki gibidir. olası tanınız nedir?",
    "options": [
      "Inferior MI+Sağ ventrikül MI",
      "Inferior Ml+Anterior MI",
      "Inferoposterolateral Ml+Sağ ventrikül Mİ",
      "Akut perikardit",
      "Yaygın anterior MI"
    ],
    "correctAnswer": "Inferior MI+Sağ ventrikül MI"
  },
  {
    "qNumber": "56",
    "question": "Taşiaritmi ve hipertansiyonu olan bir hastada antihipertansif tedavi için en uygun ilaç aşağıdakilerden hangisidir?",
    "options": [
      "Beta bloker",
      "Anjiotensin converting enzim inhibitörü",
      "Anjiotensin reseptör blokörü",
      "Diüretik",
      "Alfa Bloker"
    ],
    "correctAnswer": "Beta bloker"
  },
  {
    "qNumber": "57",
    "question": "Acil servise senkop atağı ile başvuran hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "AV tam blok",
      "Mobitz tip 2, 2. dereceden AV blok",
      "Wenkebach AV blok",
      "AV tam blok + Atrial fibrilasyon",
      "Sinüs bradikardisi"
    ],
    "correctAnswer": "AV tam blok"
  },
  {
    "qNumber": "58",
    "question": "Aşağıdakilerden hangisi hipertansiyon gelişimi için risk faktörü değildir ?",
    "options": [
      "Düzenli egzersiz",
      "Obesite",
      "İleri yaş",
      "Ebeveynlerde hipertansiyon öyküsü",
      "Diyette sodyum tüketiminin fazla olması"
    ],
    "correctAnswer": "Düzenli egzersiz"
  },
  {
    "qNumber": "59",
    "question": "Aşağıdakilerden hangisinin hipertrofik kardiyomyopati tedavisinde yeri yoktur ?",
    "options": [
      "Digoxin",
      "Metoprolol",
      "Verapamil",
      "Disopramid",
      "LAD septal dalının alkol ile ablasyonu"
    ],
    "correctAnswer": "Digoxin"
  },
  {
    "qNumber": "60",
    "question": "Aşağıdakilerden hangisi diyastolik üfürüme neden olur?",
    "options": [
      "Aort yetmezliği",
      "Aort darlığı",
      "Mitral yetmezliği",
      "Hipertrofik kardiyomyopati",
      "Ventriküler septal defekt"
    ],
    "correctAnswer": "Aort yetmezliği"
  },
  {
    "qNumber": "61",
    "question": "Aşağıdakilerden hangisi mitral yetmezliği için yanlıştır?",
    "options": [
      "Sol ventrikülde dilatasyon olmaz.",
      "Pansistolik üfürüme neden olur",
      "Sağ ventrikül dilatasyonuna neden olur",
      "Pulmoner hipertansiyona neden olur.",
      "Sol atriyum dilatasyonuna neden olur."
    ],
    "correctAnswer": "Sol ventrikülde dilatasyon olmaz."
  },
  {
    "qNumber": "62",
    "question": "Aşağıdakilerden hangisi mitral darlığının sebebi değildir ?",
    "options": [
      "Aort Yetmezliği",
      "Bicuspit mitral kapak",
      "Akut romatimal ateş sonrası postinflamatuar tutulum",
      "Mitral kapağın kalsifik dejenerasyonu",
      "Lutembacher sendromu"
    ],
    "correctAnswer": "Aort Yetmezliği"
  },
  {
    "qNumber": "63",
    "question": "Akut ST elevasyonlu miyokard infarktüsü geçiren bir hastanın, taburcu olduktan sonra 4. haftada çekilen EKG'sinde V 1-3' te 3 mm'lik ST elevasyonu izleniyor. Bu hastada en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Anteroseptal anevrizma",
      "Serebral emboli",
      "Dressler sendromu",
      "Papiller kas rüptürü",
      "Ventriküler septal defekt"
    ],
    "correctAnswer": "Anteroseptal anevrizma"
  },
  {
    "qNumber": "64",
    "question": "Aşağıdakilerden hangisi akut ST yükselmeli miyokard infarktüsü sonrası mortaliteyi azaltıp sağkalımı İyileştirdiği klinik çalışmalarla kanıtlanmış İlaçlardan biri değildir?",
    "options": [
      "Nitratlar",
      "Statinler",
      "Aspirin",
      "Beta blokerler",
      "ACE inhibitörleri"
    ],
    "correctAnswer": "Nitratlar"
  },
  {
    "qNumber": "65",
    "question": "Göğüs ağrısıyla acil servise gelen bir hastada aşağıdaki durumların hangisinde, ilk çekilen standart EKG'de ST çökmesi olmasına rağmen, ST yükselmeli miyokard infarktüsü ihtimali düşünülmelidir?",
    "options": [
      "V1 ve V2 derivasyonlarında ST çökmesi",
      "D1 ve D2 derivasyonlarında ST çökmesi",
      "D1 ve AVL derivasyonlarında ST çökmesi",
      "D2, D3 ve AVF derivasyonlarında ST çökmesi",
      "V5, V6 derivasyonlarında ST çökmesi"
    ],
    "correctAnswer": "V1 ve V2 derivasyonlarında ST çökmesi"
  },
  {
    "qNumber": "66",
    "question": "Anjinal göğüs ağrısı ile birlikte yoğun bulantı ve kusma şikayetleriyle acile başvuran bir hastada arteriyel kan basıncı 70/50 mmHg ölçülüyor. EKG'de D2, D3 ve AVF derivasyonlarında anlamlı ST elevasyonu izleniyor. Bu hastada hipotansiyon nedeni aşağıdakilerden hangisi olamaz?",
    "options": [
      "Sol ventrikül disfonksiyonuna bağlı akut kalp yetmezliği",
      "Sağ ventrikül infarktüsü",
      "Vagal aktivasyon",
      "Kusmaya bağlı dehidratasyon",
      "Ml ile gelişen akut ileri mitral yetmezliği"
    ],
    "correctAnswer": "Sol ventrikül disfonksiyonuna bağlı akut kalp yetmezliği"
  },
  {
    "qNumber": "67",
    "question": "Kan basıncı 240/120 mmhg'ya çıktığı İçin acile getirilen bir hastada EKG'de hızlı ventrikül cevaplı AF (kalp hızı 150/dak) ve iskemik değişiklikler izleniyor. Hastanın troponin düzeyleri yüksek tespit ediliyor. Hastada hangi tip miyokard infarktüsü (Mİ) mevcuttur ?",
    "options": [
      "Tip 2 MI",
      "Tip 1 Ml",
      "Tip 3 MI",
      "Tip 4 Ml",
      "Tip 5 Ml"
    ],
    "correctAnswer": "Tip 2 MI"
  },
  {
    "qNumber": "68",
    "question": "SCORE risk değerlendirmesine göre kardiyovasküler hastalık riski % 12 olan bir kişinin LDL kolesterol düzeyi hedefi kaç olmalıdır?",
    "options": [
      "55 mg/dL altında olması hedeflenir",
      "70 mg/dL altında olması hedeflenir",
      "100 mg/dL altında olması hedeflenir",
      "115 mg/dL altında olması hedeflenir",
      "130 mg/dL altında olması hedeflenir"
    ],
    "correctAnswer": "55 mg/dL altında olması hedeflenir"
  },
  {
    "qNumber": "69",
    "question": "ATP (Antitaşikardik pacing) uygulaması hangi aritmilerde etkili olabilecek bir tedavidir?",
    "options": [
      "VENTRİKÜLER TAŞİKARDİ",
      "ATRIAL ERKEN VURU",
      "ATRIAL FİBRİLASYON",
      "VENTRİKÜLER ERKEN VURU",
      "SINÜS TAŞİKARDİSİ"
    ],
    "correctAnswer": "VENTRİKÜLER TAŞİKARDİ"
  },
  {
    "qNumber": "70",
    "question": "Aşağıdaki ritm bozukluklarından hangisinde Beta Bloker bir ilaçla tedavi önerilmez ?",
    "options": [
      "ANTIDROMİK AVRT",
      "AVNRT",
      "SİNŪS TAŞİKARDİSİ",
      "ATRİAL TAŞİKARDİ",
      "ORTODROMİK AVRT"
    ],
    "correctAnswer": "ANTIDROMİK AVRT"
  },
  {
    "qNumber": "71",
    "question": "Aşağıdaki tedavi metodlarından hangisi ventriküler taşlaritmilerin tedavisinde kullanılmaz?",
    "options": [
      "Digoksin",
      "Defibrilasyon",
      "Kardiyoversiyon",
      "Antitaşikardik pace tedavisi",
      "Sınıf III anti aritmik ilaçlar"
    ],
    "correctAnswer": "Digoksin"
  },
  {
    "qNumber": "72",
    "question": "Aşağıdaki tedavi metodlarından hangisi supraventriküler aritmi tedavisinde kullanılmaz?",
    "options": [
      "Defibrilasyon",
      "Kardiyoversiyon",
      "Kalsiyum kanal blokerleri",
      "Betablokerler",
      "Vagal manevralar"
    ],
    "correctAnswer": "Defibrilasyon"
  },
  {
    "qNumber": "73",
    "question": "Bayılma şikayeti ile kardiyoloji polikliniğe başvuran 24 yaşındaki erkek hastanın öyküsünde kısa süreli ve prodromal dönemi olmayan kısa süreli senkop atakları olduğu öğrenilmiştir. Fizik muayenesinde S2 'de çiftleşme dışında bir bulgu saptanmamış, ekokardiyografisi normal bulgular olarak raporlanmıştır. Çekilen EKG 'sinde görülen anomali nedir? Hastaya nasıl bir tedavi yaklaşımı önerirsiniz?",
    "options": [
      "WPW sendromu, elektrofizyolojik çalışma ve aksesuar yol ablasyonu..",
      "Kısa PR sendromu, amiodarone verilmeli yetersiz kalırsa digoksin verilmelidir..",
      "Uzun QT sendromu, kalıcı pacemeker tedavisi ve anti aritmik ilaç...",
      "Kısa PR sendromu, betabloker veya Ca kanal blokeri verilmeli gerekirse elektrofizyolojik çalışma yapılmalıdır...",
      "WPW sendromu, önce sınıf la veya Ic antiaritmiklerle ilaç tedavisi yapılmalı yetersiz kalırsa kalıcı pacemeker takılmalıdır"
    ],
    "correctAnswer": "WPW sendromu, elektrofizyolojik çalışma ve aksesuar yol ablasyonu.."
  },
  {
    "qNumber": "74",
    "question": "Infektif endokardit ile ilgili olarak hangisi doğrudur?",
    "options": [
      "Kalp pili olan hastalar endokardit gelişimi açısından yüksek risklidir.",
      "Endokardit tanısında görüntüleme yöntemi olarak transtorasik ekokardlyografi çoğunlukla yeterli olmaktadır.",
      "Kan kültüründe herhangi bir mikrobiyal ajanın üremesi major kriter olarak kabul edilir.",
      "Kesin endokardit tanısı koyulan hastalarda kültür sonucu beklenmeden antibiyotik tedavisi başlanmamalıdır.",
      "Yüksek riskli tüm hastalara her türlü diş tedavisinden önce mutlaka antibiyotik profilaksisi önerilmelidir."
    ],
    "correctAnswer": "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir."
  },
  {
    "qNumber": "75",
    "question": "Perikardit ve miyokardit ayrımında aşağıdakilerden hangisinin yeri yoktur?",
    "options": [
      "Koroner anjiografi",
      "Troponin",
      "EKG",
      "EKO",
      "Kardiyak MR"
    ],
    "correctAnswer": "Koroner anjiografi"
  },
  {
    "qNumber": "76",
    "question": "Aşağıdaki EKG bulgularından hangisi ani kardiyak ölüm riski göstergesi olarak değerlendirilemez?",
    "options": [
      "Sağ dal bloğu",
      "Epsilon dalgası",
      "Belirgin sol ventrikül hipertrofisi",
      "Düzeltimiş QT mesafesi 500 msn olması",
      "Brugada patemi"
    ],
    "correctAnswer": "Sağ dal bloğu"
  },
  {
    "qNumber": "77",
    "question": "Tekrarlayan senkopla başvuran bir hastada anemnezdeki hangi özellik lieri inceleme gerektirmeyebilir?",
    "options": [
      "Senkopların uzun süre ayakta durunca olması",
      "Öncesinde göğüs ağrısının eşlik etmesi",
      "Kasılma ve idrar kaçırma eşlik etmesi",
      "Senkop ataklarının eforla birlikte olması",
      "Allede ani kardiyak ölüm öyküsü olması"
    ],
    "correctAnswer": "Senkopların uzun süre ayakta durunca olması"
  },
  {
    "qNumber": "78",
    "question": "Aşağıdakilerden hangisi yanlıstır?",
    "options": [
      "Akut AC ödemi ile başvuran hastanın değerlendirilmesinde EKG nin tanısal değeri yoktur",
      "Korrigan nabız aort yetersizliği, anemi, AV fistül gibi durumlarda görülür.",
      "Iskemik kalp hastalığı yeni gelişen akciğer ödeminde önemli nedenlerden biridir.",
      "Inspiryumda juguler ven dolgunluğunda azalma beklenir, azalmaması patolojiktir ve Kussmaul bulgusu olarak adlandırılır.",
      "Mitral kapak yetersizliği preload artışı yaparak sol kalp yetersizliğine neden olur."
    ],
    "correctAnswer": "Akut AC ödemi ile başvuran hastanın değerlendirilmesinde EKG nin tanısal değeri yoktur"
  },
  {
    "qNumber": "79",
    "question": "Aşağıdakilerden hangisi kalp yetersizliğinin kompansatuvar mekanizmalarından değildir ?",
    "options": [
      "Bradikardi",
      "Vazokonstruksiyon",
      "Sempatik sistem aktivasyonu",
      "Renin anjiotensin sisteminin aktivasyonu",
      "Kontraktilite artışı"
    ],
    "correctAnswer": "Bradikardi"
  },
  {
    "qNumber": "80",
    "question": "Kalp yetersizliğinin patofizyolojisi ile ilgili olarak resimde gösterilen örneklerden doğru olan eşleştirmelerin tümünün olduğu seçenek hangisidir?\n1: Resim A da preload azalmasının faydalı etkisi gösterilmiştir.\n2: Resim B de afterload artmasına örnek gösterilmiştir.\n3: Resim B de taşikardinin faydalı etkisi gösterilmiştir.\n4: Resim C de pozitif inotropinin faydalı etkisi gösterilmiştir.\n5: Resim C de ortaya çıkan taşikardi olumsuz olaylara neden olabilir.\n6: Resim D de afterload artışının zararlı etkisi gösterilmiştir.\n7: Resim A da taşikardinin faydalı etkisi gösterilmiştir.",
    "options": [
      "1,4,5,6",
      "1,2,6",
      "2, 4, 5, 6",
      "1,3,4,5,7",
      "2, 3, 4, 7"
    ],
    "correctAnswer": "1,4,5,6"
  },
  {
    "qNumber": "81",
    "question": "Aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Arteryel kan basıncı (Strok volüm) X (dakikadaki kalp atım sayısı) X (total periferik direnç) formülüyle hesaplanır.",
      "Kalp yetersizliğinde artmış basınçları yansıtan yüksek natriüretik peptit düzeyleri su tutulumuna neden olarak kalp yetersizliğini kötüleştirir.",
      "Birçok antihipertansif ilaç periferik vasküler direncin artmasını sağlayarak tansiyon üzerine etki eder.",
      "Sol kalp hastalıklarına bağlı gelişen pulmoner yetersizlik \"kor pulmonale olarak adlandırılır.",
      "Pumoner embolide hipoksiyi düzeltmek İçin mutlaka oksijen desteği sağlanmalıdır."
    ],
    "correctAnswer": "Arteryel kan basıncı (Strok volüm) X (dakikadaki kalp atım sayısı) X (total periferik direnç) formülüyle hesaplanır."
  },
  {
    "qNumber": "82",
    "question": "Illyo-femoral bölge venlerinde akut derin ven trombozu (DVT) olan bir hasta aşağıdakı belirti ve bulgulardan hangisini tasımaz?",
    "options": [
      "Parmak uçlarında reaktif hiperemi vardır.",
      "Ayağı dorsifleksiyona getirince baldırda ağrı olur.",
      "Ekstremite çapı artmıştır.",
      "Siyanotik renk değişikliği vardır.",
      "Ekstremite gergindir."
    ],
    "correctAnswer": "Parmak uçlarında reaktif hiperemi vardır."
  },
  {
    "qNumber": "83",
    "question": "Sol alt ekstremitesinde 100 metre yürüyünce ortaya çıkan baldır ve uyluk ağrısı olduğunu ifade eden 68 yaşındaki bir erkek hastada sol femoral ve distal nabızları diğer tarafa göre azalmış olarak palpe ediliyor. Bu hastada dolaşımı değerlendirmek için yapılabilecek öncelikli tetkik hangisidir?",
    "options": [
      "Bacak/kol indeksinin ölçülmesi",
      "Koşu bandında yürütülerek mesafenin teyid edilmesi",
      "Doppler USG ile damar lümeninin incelenmesi",
      "MR anjiyografi ile damar yapısının değerlendirilmesi",
      "Konvansiyonel anjiyografi ile sorunlu damar bölgesinin incelenmesi"
    ],
    "correctAnswer": "Bacak/kol indeksinin ölçülmesi"
  },
  {
    "qNumber": "84",
    "question": "Sağ uylukta dizin 15 cm proksimalinden, mediyal taraftan kesici alet yaralanması olan 38 yaşındaki bir erkek hasta acil servise getiriliyor. Bacaktaki proksimal turnike açıldığında açık kırmızı kanadığı görülüyor. Ayak soğuk, nabızları palpe edilemiyor. Tansiyon: 80/60 mmHg, nabız: 120/dk. Bu hastanın yönetiminde yapılacak İlk işlem nedir?",
    "options": [
      "Damar yolu açılması, hemogram ve kan grubu için örnek alınması",
      "Adli kayıtların alınması",
      "Sıvı ve kan replasmanı",
      "Ameliyathaneye götürmek",
      "BT anjiyografi ile görüntüleme"
    ],
    "correctAnswer": "Damar yolu açılması, hemogram ve kan grubu için örnek alınması"
  },
  {
    "qNumber": "85",
    "question": "Emboll nedeni ile en sık tıkanan damar aşağıdakı seçeneklerden hangisidir?",
    "options": [
      "Femoral arter",
      "Abdominal aort ve illyak arterier",
      "Mezenterik arter",
      "Renal arter",
      "Subklavyen arter"
    ],
    "correctAnswer": "Femoral arter"
  },
  {
    "qNumber": "86",
    "question": "Aşağıdakilerden hangisi perikardiyal efüzyon/ tamponat lle ligili doğru bir ifade değildir?",
    "options": [
      "Travma sonrası gelişen perikardiyal sıvı acil serviste erkenden boşaltılmalıdır.",
      "Kronik efüzyonlar erken dönemde semptom ve bulgu vermeyebilir.",
      "Akut efüzyonlarda çok az sıvı artışı bile tamponat kliniği oluşturabilir.",
      "Künt travmalarda en sık etkilenen kapak aort kapaktır.",
      "Açık kalp cerrahisi sonrası hastalarda perikardiyal efüzyon görülebilir."
    ],
    "correctAnswer": "Travma sonrası gelişen perikardiyal sıvı acil serviste erkenden boşaltılmalıdır."
  },
  {
    "qNumber": "87",
    "question": "Aşağıdaki seçeneklerden hangisi trofik bozukluktur?",
    "options": [
      "Adele atrofisi",
      "Lipodermatosklerozis",
      "Metatarsal ödem",
      "Corona radiata",
      "Cutis marmorata"
    ],
    "correctAnswer": "Adele atrofisi"
  },
  {
    "qNumber": "88",
    "question": "Koroner Bypass ameliyatlarında Kalp akciğer makinesinden gelen oksijenlenmiş basınçlı kanın vücut dolaşımına veriliken en sık kullanılan yol hangisidir?",
    "options": [
      "Asendan Aort",
      "Sağ atriyum",
      "Sol atriyum",
      "Pulmoner arter",
      "Vena kavalar"
    ],
    "correctAnswer": "Asendan Aort"
  },
  {
    "qNumber": "89",
    "question": "Erken dönemde gebelik planlayan kadınlarda kalp kapak replasmanı yapılacaksa seçilmesi gereken kapa türü hangisidir?",
    "options": [
      "Biyolojik kapak",
      "Mekanik Kapak",
      "Titanyum kapak",
      "Toplu-kafesli kapak",
      "Tilting disk kapak"
    ],
    "correctAnswer": "Biyolojik kapak"
  },
  {
    "qNumber": "90",
    "question": "Tip A Aort diseksiyonlarında en uygun tedavi yöntemi hangisidir?",
    "options": [
      "Acil cerrahi girişim yapılmalıdır",
      "Cerrahi girişim öncesinde mümkünse Perkütan girişim denenmelidir",
      "Semptom yoksa medikal tedavi ile devam edilmelidir",
      "TAVI yapılmalıdır",
      "Endovasküler girişim yapılmalıdır"
    ],
    "correctAnswer": "Acil cerrahi girişim yapılmalıdır"
  },
  {
    "qNumber": "91",
    "question": "Sırt bölgesinde 2 cm³ büyüklüğünde, deriden hafifçe kabarık, kırmızı renkte bir lezyonu olan 2 yaşındaki bir bebeği 1 yıl sonra gördüğünüzde lezyonun solduğunu ve küçüldüğünü izliyorsunuz. Bu lezyonun aşağıdaki tanımlardan hangisi olması en yüksek olasılıktır?",
    "options": [
      "Hemanjioma",
      "Venöz malformasyon",
      "Arteriyo-venöz malformasyon",
      "Lenfatik malformasyon",
      "Kapiller malformasyon"
    ],
    "correctAnswer": "Hemanjioma"
  },
  {
    "qNumber": "92",
    "question": "Orta mediastende en sık görülen kistik lezyon aşağıdakilerden hangisidir?",
    "options": [
      "Bronkojenik kist",
      "Hidatik kist",
      "Duktus torasikus kisti",
      "Özofagus kisti",
      "Dermoid kist"
    ],
    "correctAnswer": "Bronkojenik kist"
  },
  {
    "qNumber": "93",
    "question": "Toraks travmalarının tedavisinde yanlış olan seçenek hangisidir?",
    "options": [
      "Açık pnomotoraksta toraks duvarındaki defekt alanının kapatılması yeterlidir.",
      "Pnomotoraks mevcudiyetinde tüp torakostomi uygulanmalıdır.",
      "Masif hemotoraksta kanama kontrolü amacıyla posterolateral torakotomi yapılabilmektedir.",
      "Komplike olmayan kot fraktürlerinde öncelikle etkili bir analjezi sağlanmalıdır.",
      "Diyafragma rüptürleri posterolateral torakotomi veya VATS ile cerrahi olarak onarılmalıdırlar."
    ],
    "correctAnswer": "Açık pnomotoraksta toraks duvarındaki defekt alanının kapatılması yeterlidir."
  },
  {
    "qNumber": "94",
    "question": "Aşağıdaki patolojilerden hangisinin görüntülemede orta mediastende saptanması en az olasıdır?",
    "options": [
      "Bochdalek hernisi",
      "Lenfadenopati",
      "Arkus aorta anevrizması",
      "Bronkojenik kist",
      "Perikardiyal kist"
    ],
    "correctAnswer": "Bochdalek hernisi"
  },
  {
    "qNumber": "95",
    "question": "Aşağıdakilerden hangisi akciğer kanseri için inoperabilite kriteridir?",
    "options": [
      "Multiple kemik metastazları",
      "N1 lenf nodu tutulumu",
      "Sağ alt lobda 2cm'lik solid tümör",
      "Sol üst lobda 4cm'lik lepidik patern adenokarsinom",
      "Sol alt lobda visseral plevrayı tutan 3cm'lik yassı epitel hücreli karsinom"
    ],
    "correctAnswer": "Multiple kemik metastazları"
  },
  {
    "qNumber": "96",
    "question": "Adenokarsinomun radyolojik görünümü ile ilgili hangisi yanlıştır?",
    "options": [
      "Minimal invaziv adenokarsinomda solid kompenent 5 mm'den büyüktür.",
      "En erken dönem atipik adenomoid hiperplazidir",
      "Adenoma karsinoma insutu solid komponenti olmayan 3 Cm'den küçük buzlu cam nodülüdür",
      "Minimal invaziv adenokarsinomda buzlu cam nodülü 3 cm'den küçüktür",
      "İnvaziv müsinöz adenokarsinom multifokal olabilir"
    ],
    "correctAnswer": "Minimal invaziv adenokarsinomda solid kompenent 5 mm'den büyüktür."
  },
  {
    "qNumber": "97",
    "question": "PA akciğer grafisinin teknik olarak yeterli olması için hangisi geçerli değildir?",
    "options": [
      "Kalbin arkasındaki disk aralıkları görülmelidir.",
      "Üst dorsal kesimdeki disk aralıkları görülmelidir.",
      "Klaviküla uçları vertebral spinözlara eşit uzaklıkta olmalıdır",
      "Diyafragma 5. ve 6. önkostalar düzeyinde olmalıdır.",
      "Diyafragma 10. ve 11. kostalar düzeyinde olmalıdır."
    ],
    "correctAnswer": "Kalbin arkasındaki disk aralıkları görülmelidir."
  },
  {
    "qNumber": "98",
    "question": "Tüberkülozun Radyolojik bulguları için hangisi yanlıştır?",
    "options": [
      "Primer üst lob yerleşimlidir.",
      "Plevral efüzyon primer ve postprimerde görülür.",
      "Kavitasyon postprimer tbc' de sık görülür.",
      "Milier tbc primer ve postprimer tbe bulgusudur.",
      "Primer tbc de lenf nodu tutulumu vardır."
    ],
    "correctAnswer": "Primer üst lob yerleşimlidir."
  },
  {
    "qNumber": "99",
    "question": "Toraks BT için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz.",
      "Direkt grafiden sonra en sık kullanılan toraks görüntüleme yöntemidir.",
      "Hızlı ve ince kesitli görüntülemeye olanak sağlar.",
      "Nodül, kitle ve konsolidasyon değerlendirilmesinde kullanılır.",
      "Mediastinal ana vasküler yapıların değerlendirilmesinde kullanılır."
    ],
    "correctAnswer": "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz."
  },
  {
    "qNumber": "100",
    "question": "Çok uzun etkili beta2 mimetiklerin rutin uygulama saatleri nedir?",
    "options": [
      "24 saatte bir",
      "12 saatte bir",
      "18 saatte bir",
      "36 saatte bir",
      "48 saatte bir"
    ],
    "correctAnswer": "24 saatte bir"
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
