/* Meltem Demirel Sigorta — ürün verisi (taslak). Fiyat / teminat bilgisi içermez. */
window.MD = window.MD || {};
MD.urunler = {
  bireysel: [
    { id: "trafik", ad: "Trafik Sigortası", kat: "arac", ikon: "car", rozet: "Zorunlu", ozet: "Kazada karşı tarafa verilen zararları yasal limitlerle karşılar." },
    { id: "kasko", ad: "Kasko", kat: "arac", ikon: "carShield", ozet: "Aracınızı çarpma, hırsızlık, doğal afet gibi risklere karşı korur." },
    { id: "imm", ad: "İhtiyari Mali Mesuliyet", kat: "arac", ikon: "scale", ozet: "Trafik sigortası limitlerinin üzerindeki zararlar için ek güvence." },
    { id: "motosiklet", ad: "Motosiklet Sigortası", kat: "arac", ikon: "bike", ozet: "Motosiklet ve scooter için trafik ve kasko seçenekleri." },
    { id: "yesil-kart", ad: "Yeşil Kart", kat: "arac", ikon: "globe", ozet: "Aracınızla yurt dışına çıkarken geçerli trafik sigortası." },
    { id: "dask", ad: "DASK", kat: "konut", ikon: "quake", rozet: "Zorunlu", ozet: "Zorunlu deprem sigortası: binanızı depreme karşı güvenceye alır." },
    { id: "konut", ad: "Konut Sigortası", kat: "konut", ikon: "home", ozet: "Eviniz ve eşyalarınız için yangın, su baskını, hırsızlık güvencesi." },
    { id: "tamamlayici-saglik", ad: "Tamamlayıcı Sağlık", kat: "saglik", ikon: "heart", ozet: "SGK anlaşmalı özel hastanelerde fark ücreti ödemeden tedavi." },
    { id: "ozel-saglik", ad: "Özel Sağlık", kat: "saglik", ikon: "pulse", ozet: "Yatarak ve ayakta tedaviler için kapsamlı sağlık güvencesi." },
    { id: "seyahat", ad: "Seyahat Sağlık", kat: "seyahat", ikon: "plane", ozet: "Yurt içi ve yurt dışı seyahatlerde sağlık ve acil durum güvencesi." },
    { id: "yabanci-saglik", ad: "Yabancı Sağlık", kat: "saglik", ikon: "passport", ozet: "İkamet izni için yabancı uyruklulara özel sağlık sigortası." },
    { id: "ferdi-kaza", ad: "Ferdi Kaza", kat: "hayat", ikon: "shield", ozet: "Kaza sonucu vefat, sakatlık ve tedavi giderleri için güvence." },
    { id: "hayat", ad: "Hayat Sigortası", kat: "hayat", ikon: "users", ozet: "Sevdiklerinizin geleceğini güvenceye alın." },
    { id: "bes", ad: "Bireysel Emeklilik", kat: "hayat", ikon: "piggy", ozet: "Devlet katkısıyla emekliliğiniz için birikim yapın." },
    { id: "tekne", ad: "Tekne & Yat", kat: "diger", ikon: "boat", ozet: "Tekneniz için tekne makine ve mali sorumluluk güvencesi." },
    { id: "pati", ad: "Evcil Hayvan", kat: "diger", ikon: "paw", ozet: "Kedi ve köpekleriniz için veteriner ve sorumluluk güvencesi." },
    { id: "cep", ad: "Cep Telefonu", kat: "diger", ikon: "phone", ozet: "Ekran kırılması, sıvı teması ve hırsızlığa karşı koruma." }
  ],
  kurumsal: [
    { id: "isyeri", ad: "İş Yeri Sigortası", kat: "isyeri", ikon: "store", ozet: "Dükkân, ofis ve depolar için yangın, hırsızlık, cam kırılması paketi." },
    { id: "otel", ad: "Otel & Turizm İşletmesi", kat: "isyeri", ikon: "building", ozet: "Otel, pansiyon ve villa kiralama işletmelerine özel güvence." },
    { id: "kobi", ad: "KOBİ Paket", kat: "isyeri", ikon: "briefcase", ozet: "Küçük ve orta işletmeler için tek poliçede birden çok teminat." },
    { id: "sorumluluk", ad: "Sorumluluk Sigortaları", kat: "sorumluluk", ikon: "scale", ozet: "Üçüncü şahıslara, işverene ve mesleki sorumluluğa karşı güvence." },
    { id: "muhendislik", ad: "Mühendislik Sigortaları", kat: "sorumluluk", ikon: "crane", ozet: "İnşaat, montaj ve makine kırılmasına karşı güvence." },
    { id: "nakliyat", ad: "Nakliyat Sigortası", kat: "lojistik", ikon: "truck", ozet: "Yurt içi ve uluslararası taşınan mallarınız için güvence." },
    { id: "filo", ad: "Filo Sigortası", kat: "lojistik", ikon: "car", ozet: "Şirket araçlarınız için toplu kasko ve trafik çözümleri." },
    { id: "grup-saglik", ad: "Grup Sağlık", kat: "calisan", ikon: "heart", ozet: "Çalışanlarınıza özel sağlık sigortası ile bağlılığı artırın." },
    { id: "grup-ferdi", ad: "Grup Ferdi Kaza", kat: "calisan", ikon: "users", ozet: "Çalışanlarınızı iş kazalarına karşı toplu olarak güvenceye alın." },
    { id: "siber", ad: "Siber Güvenlik", kat: "sorumluluk", ikon: "lock", ozet: "Veri ihlali ve siber saldırı kaynaklı zararlara karşı koruma." }
  ]
};
MD.kategoriler = {
  bireysel: [["tumu", "Tümü"], ["arac", "Araç"], ["konut", "Konut"], ["saglik", "Sağlık"], ["seyahat", "Seyahat"], ["hayat", "Hayat & Birikim"], ["diger", "Diğer"]],
  kurumsal: [["tumu", "Tümü"], ["isyeri", "İş Yeri"], ["sorumluluk", "Sorumluluk"], ["lojistik", "Lojistik & Filo"], ["calisan", "Çalışanlar"]]
};
/* Anlaşmalı şirketler (25). logo: yerel dosya (assets/img/sirketler/) ya da şirketin resmî sitesi / Wikimedia Commons adresi.
   Yayından önce uzak adresteki logolar da assets/img/sirketler/ içine indirilip yerelleştirilecek. Logo yoksa ad yazı olarak gösterilir. */
MD.sirketler = [
  ["turkiye-sigorta", "Türkiye", "Sigorta", "assets/img/sirketler/turkiye-sigorta.svg"],
  ["allianz", "Allianz", "Sigorta", "assets/img/sirketler/allianz.svg"],
  ["anadolu-sigorta", "Anadolu", "Sigorta", "assets/img/sirketler/anadolu-sigorta.svg"],
  ["axa", "AXA", "Sigorta", "assets/img/sirketler/axa.svg"],
  ["aksigorta", "Aksigorta", "", "assets/img/sirketler/aksigorta.svg"],
  ["sompo", "Sompo", "Sigorta", "assets/img/sirketler/sompo.svg"],
  ["hdi", "HDI", "Sigorta", "assets/img/sirketler/hdi.svg"],
  ["mapfre", "Mapfre", "Sigorta", "assets/img/sirketler/mapfre.svg"],
  ["ray", "Ray", "Sigorta", "assets/img/sirketler/ray.svg"],
  ["quick", "Quick", "Sigorta", "assets/img/sirketler/quick.svg"],
  ["neova", "Neova", "Katılım Sigorta", "assets/img/sirketler/neova.svg"],
  ["doga", "Doğa", "Sigorta", "assets/img/sirketler/doga.svg"],
  ["unico", "Unico", "Sigorta", "assets/img/sirketler/unico.svg"],
  ["ankara", "Ankara", "Sigorta", "assets/img/sirketler/ankara.png"],
  ["bereket", "Bereket", "Sigorta", "assets/img/sirketler/bereket.svg"],
  ["corpus", "Corpus", "Sigorta", ""],
  ["hepiyi", "Hepiyi", "Sigorta", ""],
  ["magdeburger", "Magdeburger", "Sigorta", "assets/img/sirketler/magdeburger.png"],
  ["veha", "Veha", "Sigorta", "assets/img/sirketler/veha.svg"],
  ["koru", "Koru", "Sigorta", ""],
  ["gig", "GIG", "Sigorta", "assets/img/sirketler/gig.svg"],
  ["eureko", "Eureko", "Sigorta", "assets/img/sirketler/eureko.svg"],
  ["generali", "Generali", "Sigorta", "assets/img/sirketler/generali.svg"],
  ["bupa-acibadem", "Bupa Acıbadem", "Sigorta", "assets/img/sirketler/bupa-acibadem.png"],
  ["agesa", "AgeSA", "Hayat ve Emeklilik", "assets/img/sirketler/agesa.svg"]
];
MD.wm = function (s) { return '<span class="wm"><b>' + s[1] + "</b>" + (s[2] ? "<i>" + s[2] + "</i>" : "") + "</span>"; };
MD.logo = function (s) {
  var ad = s[1] + (s[2] ? " " + s[2] : ""), src = s[3] || "";
  if (!src) return MD.wm(s);
  if (src.indexOf("C:") === 0) src = "https://commons.wikimedia.org/wiki/Special:FilePath/" + src.slice(2);
  return '<img src="' + src + '" alt="' + ad + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.outerHTML=MD.wm(MD.sirketler.filter(function(x){return x[0]===\'' + s[0] + '\'})[0])">';
};
