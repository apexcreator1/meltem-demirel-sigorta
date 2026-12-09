/* Meltem Demirel Sigorta Acenteliği — site v3 etkileşimleri (bağımlılıksız, aşamalı geliştirme).
   JS kapalıyken: tüm içerik ve formlar çalışır (sihirbazın iki adımı birlikte görünür). Ürün başına ayrı sayfa var (urun-<id>.html). */
(function () {
  "use strict";
  var az = window.matchMedia("(prefers-reduced-motion: reduce)");
  var dar = window.matchMedia("(max-width: 1199.98px)");
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  function dinle(mq, fn) { mq.addEventListener ? mq.addEventListener("change", fn) : mq.addListener(fn); }

  /* 1. Mobil menü: aç/kapa (simge X olur), Esc ya da dışarı tıklayınca kapanır, açıkken odak başlık içinde döner */
  var ust = $("#ust"), md = $(".menu-dugme");
  function menu(acik, odakGeri) {
    if (!md) return;
    md.setAttribute("aria-expanded", String(acik));
    md.setAttribute("aria-label", acik ? "Menüyü kapat" : "Menüyü aç");
    ust.classList.toggle("acik", acik);
    if (acik) { var ilk = $("#menu a"); if (ilk) ilk.focus(); }
    else if (odakGeri) md.focus();
  }
  if (md) {
    md.addEventListener("click", function () { menu(md.getAttribute("aria-expanded") !== "true", false); });
    document.addEventListener("keydown", function (e) {
      if (!ust.classList.contains("acik")) return;
      if (e.key === "Escape") { menu(false, true); return; }
      if (e.key !== "Tab") return;
      var odaklar = $$("a[href], button", ust).filter(function (el) { return el.offsetParent !== null; });
      if (!odaklar.length) return;
      var ilk = odaklar[0], son = odaklar[odaklar.length - 1];
      if (e.shiftKey && document.activeElement === ilk) { e.preventDefault(); son.focus(); }
      else if (!e.shiftKey && document.activeElement === son) { e.preventDefault(); ilk.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (ust.classList.contains("acik") && !ust.contains(e.target)) menu(false, false);
    });
    $$("#menu a").forEach(function (a) { a.addEventListener("click", function () { if (ust.classList.contains("acik")) menu(false, false); }); });
  }

  /* 2. Hero sahnesi: dar ekranda asılı sticker'lara yakınlaşan kırpım */
  var sahne = $("#sahne");
  function sahneAyarla() {
    if (!sahne) return;
    sahne.setAttribute("viewBox", dar.matches ? sahne.dataset.dar : "0 0 1440 900");
    sahne.setAttribute("preserveAspectRatio", dar.matches ? "xMidYMid meet" : "xMidYMax slice");
  }
  sahneAyarla(); dinle(dar, sahneAyarla);
  /* Önizleme çekimi için: ?goster=<ürün-id> o sticker'ı "üzerine gelinmiş" gösterir */
  var goster = new URLSearchParams(location.search).get("goster");
  if (goster && /^[a-z-]{1,40}$/.test(goster)) $$('.tilsim[data-id="' + goster + '"]').forEach(function (t) { t.classList.add("goster"); });

  /* 3. Ana sayfa ürün listeleri: üzerine gelince / odakta sticker + özet değişir */
  $$("[data-urun-kart]").forEach(function (kart) {
    var yaz = $("[data-ozet-yaz]", kart), dugme = $("[data-ozet-dugme]", kart), st = $(".urun-sahne", kart);
    $$(".urun-liste a", kart).forEach(function (a) {
      function etkin() {
        $$(".urun-liste li", kart).forEach(function (li) { li.classList.toggle("aktif", li === a.parentNode); });
        if (yaz.dataset.son === a.dataset.urun) return;
        yaz.dataset.son = a.dataset.urun;
        yaz.innerHTML = "";
        var b = document.createElement("b"); b.textContent = a.dataset.urun;
        yaz.appendChild(b); yaz.appendChild(document.createTextNode(a.dataset.ozet));
        yaz.classList.remove("yeni"); void yaz.offsetWidth; yaz.classList.add("yeni");
        dugme.dataset.urun = a.dataset.urun;
        dugme.setAttribute("aria-label", a.dataset.urun + " için teklif iste");
        if (st && a.dataset.st) {
          st.querySelector("use").setAttribute("href", "#" + a.dataset.st);
          st.classList.remove("yeni"); void st.getBoundingClientRect(); st.classList.add("yeni");
        }
      }
      a.addEventListener("mouseenter", etkin);
      a.addEventListener("focus", etkin);
    });
  });

  /* 4. data-urun taşıyan bağlantılar formdaki ürünü seçer (aynı sayfadaki #teklif formu) */
  var secim = $("#urun");
  function urunSec(deger) {
    if (!secim || !deger) return false;
    var bulundu = $$("option", secim).some(function (o) { return o.value === deger; });
    if (bulundu) secim.value = deger;
    return bulundu;
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[data-urun]");
    if (!a || !secim || a.getAttribute("href").charAt(0) !== "#") return;
    urunSec(a.dataset.urun);
    setTimeout(function () { secim.focus({ preventScroll: true }); }, az.matches ? 0 : 500);
  });

  /* 5. Kayan şirket şeridi (WCAG 2.2.2; görünür düğme yok — kullanıcı kararı):
        fareyle üzerine gelince ya da klavyeyle odaktayken durur (CSS); tıklama / dokunma / Enter / Boşluk kalıcı durdurur ya da sürdürür.
        Hareket azaltma açıksa şerit zaten sabit ızgaradır: odak durağı ve "kayan şerit" ifadesi kaldırılır. */
  var seritDurum = $("[data-serit-durum]");
  $$(".seritler").forEach(function (s) {
    function degistir() {
      var durdu = s.classList.toggle("durdu");
      if (seritDurum) seritDurum.textContent = durdu ? "Şerit durduruldu." : "Şerit yeniden kayıyor.";
      s.setAttribute("aria-label", "Anlaşmalı şirket logoları, kayan şerit. " + (durdu ? "Durduruldu; sürdürmek için Enter'a basın." : "Durdurmak için Enter'a basın."));
    }
    s.addEventListener("click", degistir);
    s.addEventListener("keydown", function (e) {
      if (e.target !== s || (e.key !== "Enter" && e.key !== " ")) return;
      e.preventDefault(); degistir();
    });
    function azAyarla() {
      if (az.matches) { s.removeAttribute("tabindex"); s.setAttribute("aria-label", "Anlaşmalı şirket logoları"); }
      else { s.setAttribute("tabindex", "0"); s.setAttribute("aria-label", "Anlaşmalı şirket logoları, kayan şerit. Durdurmak için Enter'a basın."); }
    }
    azAyarla(); dinle(az, azAyarla);
  });
  document.addEventListener("visibilitychange", function () { document.documentElement.classList.toggle("sayfa-gizli", document.hidden); });

  /* 6. Ürün sayfaları artık ayrı statik dosyalar (urun-<id>.html): form o ürün seçili ve "kaynak" alanı dolu gelir.
        urun.html yalnızca eski #bağlantılar için köprüdür (yönlendirme sayfanın içinde, bilinmeyen hash'te hiçbir ürüne düşmez). */

  /* 7a. İYS: onay kutusu işaretliyse en az bir kanal seçilmeli (sunucu kanalsız onayı geçersiz sayar).
         data-iys-zorunlu (poliçe hatırlatma): onay + kanal olmadan gönderilmez. Bu dinleyici 7'den ÖNCE kaydedilir. */
  $$("form").forEach(function (f) {
    var k = $("[data-iys]", f);
    if (!k) return;
    var onay = $('input[name="iys_onay"]', k), hataYer = $("[data-iys-hata]", k);
    f.addEventListener("submit", function (ev) {
      var kanal = $$(".kanallar input:checked", k).length > 0;
      var mesaj = "";
      if (k.hasAttribute("data-iys-zorunlu") && !onay.checked) mesaj = "Hatırlatma yapabilmemiz için bu izni işaretleyin.";
      else if (onay.checked && !kanal) mesaj = "Lütfen size hangi kanaldan ulaşabileceğimizi seçin (en az bir kanal).";
      if (hataYer) hataYer.textContent = mesaj;
      if (mesaj) {
        ev.preventDefault();
        var hedef = onay.checked ? $(".kanallar input", k) : onay;
        if (hedef) hedef.focus();
      }
    });
    $$("input", k).forEach(function (c) { c.addEventListener("change", function () { if (hataYer) hataYer.textContent = ""; }); });
    if (onay) onay.addEventListener("invalid", function () { if (hataYer) hataYer.textContent = "Hatırlatma yapabilmemiz için bu izni işaretleyin."; });
  });

  /* 7. Ek bilgileri gönderimden hemen önce "mesaj" alanına "Etiket: değer" satırları olarak ekle
        (sunucu sözleşmesi dışı alanlar e-postaya girmez). Hata olursa ziyaretçinin kendi metni geri gelir. */
  $$("form[data-ekle]").forEach(function (f) {
    var mesaj = $('[name="mesaj"]', f);
    f.addEventListener("submit", function (ev) {
      if (!mesaj || ev.defaultPrevented) return;
      var satirlar = [];
      $$("[data-ek]", f).forEach(function (el) {
        if (el.type === "checkbox") return;
        var v = (el.value || "").trim(); if (v) satirlar.push(el.dataset.ek + ": " + v);
      });
      var gruplar = {};
      $$('input[type="checkbox"][data-ek]:checked', f).forEach(function (el) { (gruplar[el.dataset.ek] = gruplar[el.dataset.ek] || []).push(el.value); });
      Object.keys(gruplar).forEach(function (k) { satirlar.push(k + ": " + gruplar[k].join(", ")); });
      mesaj.dataset.ozgun = mesaj.value;
      if (satirlar.length) mesaj.value = (satirlar.join("\n") + (mesaj.value.trim() ? "\n\n" + mesaj.value : "")).slice(0, 1000);
    });
    f.addEventListener("teklif:hata", function () { if (mesaj && "ozgun" in mesaj.dataset) mesaj.value = mesaj.dataset.ozgun; });
  });

  /* 8. İYS: kanal seçilirse onay kutusu da işaretlenir; onay kaldırılırsa kanallar da kalkar */
  $$("[data-iys]").forEach(function (k) {
    var onay = $('input[name="iys_onay"]', k), kanallar = $$(".kanallar input", k);
    if (!onay) return;
    onay.addEventListener("change", function () { if (!onay.checked) kanallar.forEach(function (c) { c.checked = false; }); });
    kanallar.forEach(function (c) { c.addEventListener("change", function () { if (c.checked) onay.checked = true; }); });
  });

  /* 9. Teklif sihirbazı (teklif-al.html): 1) ürün  2) bilgiler + iletişim */
  var sh = $("[data-sihirbaz]");
  if (sh) {
    var adim1 = $('[data-adim="1"]', sh), adim2 = $('[data-adim="2"]', sh), say = $(".adim-say", sh);
    var devam = $("[data-devam]", sh), geri = $("[data-geri]", sh), hata = $("[data-adim-hata]", sh);
    var secilen = $("[data-secilen]", sh), ekKutu = $(".ek-alanlar", sh);
    var EK = {
      arac: [["Araç marka / model", ""], ["Model yılı", ""]],
      konut: [["İl / ilçe", "Kaş / Antalya"], ["Brüt metrekare", ""], ["Bina yapım yılı", ""]],
      saglik: [["Sigortalanacak kişi sayısı", ""]],
      seyahat: [["Gidilecek ülke", ""], ["Seyahat tarihleri", ""]],
      isyeri: [["İşletme türü", "Dükkân, ofis, otel, pansiyon…"], ["Yaklaşık metrekare", ""]],
      sorumluluk: [["Faaliyet alanı", ""]],
      lojistik: [["Araç ya da sevkiyat sayısı", ""]],
      calisan: [["Çalışan sayısı", ""]],
      tekne: [["Tekne tipi ve boyu", "Gulet, motoryat, yelkenli…"], ["Yapım yılı", ""]],
      pati: [["Kedi mi köpek mi, kaç yaşında?", ""]],
      cep: [["Telefon marka / model", ""]]
    };
    var secili = function () { return $('input[name="urun"]:checked', sh); };
    var ekKur = function (r) {
      ekKutu.innerHTML = "";
      var alanlar = EK[r.dataset.id] || EK[r.dataset.kat];
      if (!alanlar) return;
      alanlar.forEach(function (a, i) {
        var d = document.createElement("div"); d.className = "alan";
        var l = document.createElement("label"); l.htmlFor = "ek-" + i; l.textContent = a[0] + " ";
        var sp = document.createElement("span"); sp.textContent = "(isteğe bağlı)"; l.appendChild(sp);
        var inp = document.createElement("input"); inp.id = "ek-" + i; inp.type = "text"; inp.maxLength = 120; inp.dataset.ek = a[0];
        if (a[1]) inp.placeholder = a[1];
        d.appendChild(l); d.appendChild(inp); ekKutu.appendChild(d);
      });
    };
    var git = function (n, odak) {
      adim1.hidden = n !== 1; adim2.hidden = n !== 2;
      say.dataset.adim = String(n);
      $(".adim-yazi", say).textContent = "Adım " + n + " / 2";
      if (odak) { var lg = $("legend", n === 1 ? adim1 : adim2); lg.setAttribute("tabindex", "-1"); lg.focus(); }
    };
    var ileri = function (odak) {
      var r = secili();
      if (!r) { hata.textContent = "Lütfen bir sigorta türü seçin."; var ilk = $('input[name="urun"]', sh); if (ilk) ilk.focus(); return; }
      hata.textContent = "";
      secilen.textContent = "Seçilen: ";
      var b = document.createElement("b"); b.textContent = r.value; secilen.appendChild(b);
      ekKur(r);
      git(2, odak);
    };
    git(1, false);
    devam.addEventListener("click", function () { ileri(true); });
    geri.addEventListener("click", function () { git(1, false); var r = secili() || $('input[name="urun"]', sh); if (r) r.focus(); });
    $$('input[name="urun"]', sh).forEach(function (r) { r.addEventListener("change", function () { hata.textContent = ""; }); });
    var on = location.hash.slice(1);
    var onr = /^[a-z-]{1,40}$/.test(on) && $('input[name="urun"][data-id="' + on + '"]', sh);
    if (onr) { onr.checked = true; ileri(false); }
    sh.addEventListener("teklif:basarili", function () {
      git(1, false); ekKutu.innerHTML = "";
      var d = $("[data-durum]", sh); if (d) { d.setAttribute("tabindex", "-1"); d.focus(); }
    });
  }

  /* 10. Çerez bildirimi (KVKK Çerez Rehberi). Seçim yoksa küçük kart görünür; "Kabul et" ve "Reddet" eşit, önceden seçili yok.
         localStorage "md-cerez" = {"secim": "kabul" | "ret", "tarih": ISO}. Seçimden sonra bir daha çıkmaz;
         altbilgideki "Çerez tercihleri" kartı yeniden açar. Önizleme çekiminde (?cekim / ?cerezsiz) gösterilmez.
         Şu an sitede analiz / izleme YOK, hiçbir dış betik yüklenmez. Kabul edilince çalışacak tek kanca: */
  window.MD_CEREZ_KABUL = window.MD_CEREZ_KABUL || function () { /* ileride analiz */ };
  var cerez = $("#cerez"), CEREZ = "md-cerez", cerezGeri = null;
  function cerezOku() {
    try {
      var v = JSON.parse(localStorage.getItem(CEREZ) || "null");
      return v && (v.secim === "kabul" || v.secim === "ret") ? v : null;
    } catch (e) { return null; }
  }
  function cerezKapat() {
    cerez.hidden = true;
    if (cerezGeri) { cerezGeri.focus(); cerezGeri = null; }
  }
  if (cerez) {
    var cerezKayit = cerezOku();
    if (cerezKayit && cerezKayit.secim === "kabul") window.MD_CEREZ_KABUL();
    if (!cerezKayit && !/[?&](cekim|cerezsiz)/.test(location.search)) cerez.hidden = false;
    var cerezDurum = $("[data-cerez-durum]", cerez);
    $$("[data-cerez]", cerez).forEach(function (b) {
      b.addEventListener("click", function () {
        var secim = b.dataset.cerez, onceki = cerezOku();
        try { localStorage.setItem(CEREZ, JSON.stringify({ secim: secim, tarih: new Date().toISOString() })); } catch (e) { /* gizli sekme: yalnız bu sayfada kapanır */ }
        if (secim === "kabul" && !(onceki && onceki.secim === "kabul")) window.MD_CEREZ_KABUL();
        /* Kabulden rete dönülürse: ileride yüklenen analiz betiği durdurulmalı ve çerezleri silinmeli (şu an yüklenen bir şey yok). */
        cerezKapat();
      });
    });
    cerez.addEventListener("keydown", function (e) { if (e.key === "Escape" && cerezGeri) cerezKapat(); });
    $$("[data-cerez-ac]").forEach(function (a) {
      a.addEventListener("click", function () {
        var k = cerezOku();
        if (cerezDurum) {
          cerezDurum.hidden = !k;
          if (k) cerezDurum.textContent = "Şu anki tercihiniz: " + (k.secim === "kabul" ? "kabul edildi" : "reddedildi") +
            (k.tarih ? " (" + new Date(k.tarih).toLocaleDateString("tr-TR") + ")" : "") + ".";
        }
        cerezGeri = a;
        cerez.hidden = false;
        cerez.setAttribute("tabindex", "-1");
        cerez.focus();
      });
    });
  }
})();
