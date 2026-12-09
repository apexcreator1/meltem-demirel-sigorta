/*!
 * Meltem Demirel Sigorta Acenteliği — teklif formu istemcisi (istemci.js, sürüm 1.1)
 *
 * Aşamalı geliştirme; bağımlılık ve stil içermez.
 * - JS kapalıyken: <form data-teklif action="/teklif.php" method="post"> normal POST ile gider;
 *   teklif.php 303 ile teşekkür ya da hata sayfasına yönlendirir.
 * - JS açıkken: form fetch ile gönderilir (Accept: application/json); sonuç formun içindeki
 *   [data-durum] öğesine yazılır (role="status", aria-live="polite"; öğe yoksa oluşturulur).
 * - Gizli "t" alanına (yoksa ekler) GÖNDERİM ANINDA sayfa açılışından beri geçen süreyi (tam saniye) yazar.
 *   Ziyaretçinin saatinden bağımsızdır (performance.now). "kaynak" alanı varsa ve boşsa sayfa yolunu yazar.
 *
 * Tasarım kancaları (yalnızca öznitelik ve olay; görünüm tasarımın CSS'indedir):
 *   form[data-teklif-durum="gonderiliyor" | "basarili" | "hata"]
 *   Gönderim sürerken: gönder düğmelerinde [aria-disabled="true"] ve [aria-busy="true"] (düğme kilitli; ikinci
 *     gönderim yok sayılır). "disabled" kullanılmaz: odak düğmede kalsın, ekran okuyucu yerini kaybetmesin.
 *     aria-busy forma konmaz: durum mesajı formun içinde, meşgul bölgedeki duyurular ertelenebilir.
 *   [data-durum][data-tur="bilgi" | "basari" | "hata"]
 *   Sunucunun bildirdiği hatalı alan: [aria-invalid="true"], aria-describedby ile durum mesajına bağlanır, odak alana gider.
 *   Olaylar (formda, kabarcıklanır): "teklif:basarili" ve "teklif:hata"; event.detail = { kod, hata, alan }
 *   Elle gönderim (ör. çok adımlı sihirbaz): window.MDTeklif.gonder(form) → Promise<boolean>
 *
 * Tasarımın kendi doğrulaması: formun kendi "submit" dinleyicisi bu dosyadan ÖNCE çalışır (bu dosya belge
 * düzeyinde dinler). Orada e.preventDefault() çağrılırsa gönderim yapılmaz; gönderimden hemen önceki
 * düzenlemeler (ör. sihirbaz bilgilerini "mesaj" alanına eklemek) de orada yapılabilir.
 */
(function () {
  "use strict";

  if (!window.fetch || !window.FormData || !window.Promise || !window.Element || !Element.prototype.matches) {
    return; // Eski tarayıcı: form normal POST ile çalışmaya devam eder.
  }

  var TELEFON = "0 (539) 723 25 24";
  var ZAMAN_ASIMI = 20000; // ms
  var saat = window.performance && typeof performance.now === "function"
    ? function () { return performance.now(); }
    : function () { return Date.now(); };
  var ACILIS = saat();
  var METIN = {
    gonderiliyor: "Gönderiliyor…",
    basarili: "Teşekkürler, talebiniz bize ulaştı. Uygun şirketlerden teklif alıp en kısa sürede sizi arayacağız.",
    ag: "Bağlantı kurulamadı. İnternet bağlantınızı kontrol edip tekrar deneyin ya da bizi arayın: " + TELEFON + ".",
    genel: "Talebiniz şu an iletilemedi. Lütfen biraz sonra tekrar deneyin ya da bizi arayın: " + TELEFON + "."
  };
  var DUGMELER = 'button:not([type]), button[type="submit"], input[type="submit"], input[type="image"]';
  var sira = 0;

  function durumOgesi(form) {
    var d = form.querySelector("[data-durum]");
    if (!d) {
      d = document.createElement("p");
      d.setAttribute("data-durum", "");
      form.appendChild(d);
    }
    if (!d.id) d.id = "teklif-durum-" + (++sira);
    if (!d.hasAttribute("role")) d.setAttribute("role", "status");
    if (!d.hasAttribute("aria-live")) d.setAttribute("aria-live", "polite");
    return d;
  }

  function hazirla(form) {
    var t = form.querySelector('input[name="t"]');
    if (!t) {
      t = document.createElement("input");
      t.type = "hidden";
      t.name = "t";
      form.appendChild(t);
    }
    var kaynak = form.querySelector('input[name="kaynak"]');
    if (kaynak && !kaynak.value) kaynak.value = location.pathname;
    durumOgesi(form);
  }

  function yaz(form, tur, metin, odak) {
    var d = durumOgesi(form);
    d.setAttribute("data-tur", tur);
    d.textContent = "";
    // Kısa gecikme: aynı metin art arda gelse de ekran okuyucu yeniden okur.
    setTimeout(function () {
      d.textContent = metin;
      if (odak && typeof odak.focus === "function") odak.focus();
    }, 60);
  }

  function kilitle(form, kilitli) {
    var dugmeler = form.querySelectorAll(DUGMELER);
    for (var i = 0; i < dugmeler.length; i++) {
      if (kilitli) {
        dugmeler[i].setAttribute("aria-disabled", "true");
        dugmeler[i].setAttribute("aria-busy", "true");
      } else {
        dugmeler[i].removeAttribute("aria-disabled");
        dugmeler[i].removeAttribute("aria-busy");
      }
    }
  }

  // Sayfa açılışından beri geçen tam saniye (teklif.php en az 3 sn bekler).
  function sureYaz(form) {
    var t = form.querySelector('input[name="t"]');
    if (t) t.value = String(Math.max(0, Math.floor((saat() - ACILIS) / 1000)));
  }

  function aciklamaKaldir(el, id) {
    var ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter(function (x) {
      return x && x !== id;
    });
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  }

  function isaretleriTemizle(form) {
    var id = durumOgesi(form).id;
    var eskiler = form.querySelectorAll("[data-teklif-hatali]");
    for (var i = 0; i < eskiler.length; i++) {
      eskiler[i].removeAttribute("aria-invalid");
      eskiler[i].removeAttribute("data-teklif-hatali");
      aciklamaKaldir(eskiler[i], id);
    }
  }

  // Sunucunun bildirdiği alanı işaretler; odaklanacak ilk görünür öğeyi döner.
  function isaretle(form, ad) {
    if (!/^[a-z_]+$/.test(ad || "")) return null;
    var id = durumOgesi(form).id;
    var alanlar = form.querySelectorAll('[name="' + ad + '"]');
    var ilk = null;
    for (var i = 0; i < alanlar.length; i++) {
      var el = alanlar[i];
      if (el.type === "hidden") continue;
      el.setAttribute("aria-invalid", "true");
      el.setAttribute("data-teklif-hatali", "");
      var ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
      if (ids.indexOf(id) < 0) {
        ids.push(id);
        el.setAttribute("aria-describedby", ids.join(" "));
      }
      if (!ilk) ilk = el;
    }
    return ilk;
  }

  function bildir(form, basarili, ayrinti) {
    var olay;
    try {
      olay = new CustomEvent(basarili ? "teklif:basarili" : "teklif:hata", { bubbles: true, detail: ayrinti });
    } catch (e) {
      return;
    }
    form.dispatchEvent(olay);
  }

  function gonder(form) {
    if (form.getAttribute("data-teklif-durum") === "gonderiliyor") return Promise.resolve(false);
    hazirla(form);
    sureYaz(form);
    isaretleriTemizle(form);
    form.setAttribute("data-teklif-durum", "gonderiliyor");
    kilitle(form, true);
    yaz(form, "bilgi", METIN.gonderiliyor);

    var denetci = typeof AbortController === "function" ? new AbortController() : null;
    var zamanlayici = denetci ? setTimeout(function () { denetci.abort(); }, ZAMAN_ASIMI) : 0;
    var kod = 0;

    return fetch(form.getAttribute("action") || location.href, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
      credentials: "same-origin",
      signal: denetci ? denetci.signal : undefined
    })
      .then(function (yanit) {
        kod = yanit.status;
        return yanit.json().catch(function () { return null; });
      })
      .then(function (veri) {
        if (veri && veri.ok === true && kod >= 200 && kod < 300) return { ok: true, hata: null, alan: null };
        return {
          ok: false,
          hata: (veri && typeof veri.hata === "string" && veri.hata) || METIN.genel,
          alan: veri && typeof veri.alan === "string" ? veri.alan : null
        };
      }, function () {
        return { ok: false, hata: METIN.ag, alan: null };
      })
      .then(function (s) {
        clearTimeout(zamanlayici);
        kilitle(form, false);
        form.setAttribute("data-teklif-durum", s.ok ? "basarili" : "hata");
        if (s.ok) {
          HTMLFormElement.prototype.reset.call(form);
          yaz(form, "basari", METIN.basarili);
        } else {
          yaz(form, "hata", s.hata, s.alan ? isaretle(form, s.alan) : null);
        }
        bildir(form, s.ok, { kod: kod, hata: s.hata, alan: s.alan });
        return s.ok;
      })
      .catch(function () {
        // Beklenmeyen istisna: "Gönderiliyor…" ekranda asılı kalmasın.
        clearTimeout(zamanlayici);
        kilitle(form, false);
        form.setAttribute("data-teklif-durum", "hata");
        yaz(form, "hata", METIN.genel);
        return false;
      });
  }

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!(form instanceof HTMLFormElement) || !Element.prototype.matches.call(form, "form[data-teklif]")) return;
    if (e.defaultPrevented) return; // Tasarımın kendi doğrulaması gönderimi durdurdu.
    e.preventDefault();
    gonder(form);
  });

  function baslat() {
    var formlar = document.querySelectorAll("form[data-teklif]");
    for (var i = 0; i < formlar.length; i++) hazirla(formlar[i]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", baslat);
  else baslat();

  window.MDTeklif = { gonder: gonder, hazirla: hazirla };
})();
