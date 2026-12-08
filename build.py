# -*- coding: utf-8 -*-
"""Meltem Demirel Sigorta — taslak v2 sayfalarını üretir. Kullanım: python3 build.py (site klasöründe).
Ortak başlık/altbilgi assets/js/site.js ile eklenir; sayfa gövdeleri burada."""
import os
ROOT = os.path.dirname(os.path.abspath(__file__))
T = " | Meltem Demirel Sigorta"
ARROW = '<svg class="ic ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
CHECK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
KVKK = '<label class="check"><input type="checkbox" required> <span><a href="#">KVKK aydınlatma metnini</a> okudum, benimle iletişime geçilmesini kabul ediyorum.</span><span class="err">Devam etmek için onay kutusunu işaretleyin.</span></label>'

def page(fname, slug, title, desc, main, script=""):
    html = f"""<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#17233F">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body data-page="{slug}">
<header id="site-header"></header>
<main id="icerik">
{main}
</main>
<footer id="site-footer"></footer>
<script src="assets/js/data.js"></script>
<script src="assets/js/site.js"></script>
{('<script>' + script + '</script>') if script else ''}
</body>
</html>
"""
    open(os.path.join(ROOT, fname), "w", encoding="utf-8").write(html)

def head(crumb, h1, p):
    return f"""<section class="page-head"><div class="wrap"><div class="crumbs"><a href="index.html">Ana sayfa</a> / {crumb}</div><h1>{h1}</h1><p>{p}</p></div></section>"""

def success(h, p):
    return f'<div class="success">{CHECK}<h3>{h}</h3><p class="muted">{p} (Taslak: form henüz bir yere gönderilmiyor.)</p></div>'

COMPANIES = """<section class="companies" aria-label="Anlaşmalı sigorta şirketleri">
<div class="wrap companies-head"><p>25 sigorta şirketinin teklifini tek adreste karşılaştırıyoruz.</p><a class="link" href="sirketler.html">Tüm şirketler <svg class="ic ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>
<div class="marquees"></div>
</section>"""

# ---------------- ANA SAYFA ----------------
index = f"""
<section class="hero">
  <svg class="hero-arc" viewBox="0 0 400 110" aria-hidden="true"><defs><linearGradient id="hs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8AA2BE"/><stop offset=".5" stop-color="#E6EDF4"/><stop offset="1" stop-color="#A2B6CD"/></linearGradient></defs><path fill="url(#hs)" d="M0 100 136 20V52L0 110Z"/><path fill="#4F6F94" d="M136 20 400 100V110L136 52Z"/></svg>
  <div class="wrap">
    <div>
      <h1><span>Doğru sigorta,</span><span>güvenilir hizmet.</span></h1>
      <p class="hero-lead">Kalkan, Kaş ve Fethiye'de bireyler, esnaf ve işletmeler için 25 sigorta şirketinin tekliflerini karşılaştırıyor, size uygun olanı sade bir dille anlatıyoruz.</p>
      <a class="btn btn-primary hero-cta" href="#hizli-teklif">Hızlı teklif al {ARROW}</a>
    </div>
  </div>
</section>
{COMPANIES}

<section class="section">
  <div class="wrap">
    <div class="head"><h2>Hangi sigortayı arıyorsunuz?</h2>
      <div class="seg" role="tablist" aria-label="Müşteri tipi"><span class="seg-ind" aria-hidden="true"></span><button role="tab" aria-selected="true" data-seg="bireysel">Bireysel</button><button role="tab" aria-selected="false" data-seg="kurumsal">Kurumsal</button></div></div>
    <div class="cats" id="cats" role="tabpanel"></div>
  </div>
</section>

<section class="section section-ice">
  <div class="wrap">
    <div class="head"><h2>Poliçeniz üç adımda hazır</h2></div>
    <div class="flow" id="flow">
      <div style="--i:0"><h3>Bize anlatın</h3><p>Formu doldurun ya da arayın. Neyi, neye karşı korumak istediğinizi konuşalım.</p></div>
      <div style="--i:1"><h3>Karşılaştıralım</h3><p>25 şirketin teminat ve fiyatlarını yan yana koyup size kısa bir özet sunalım.</p></div>
      <div style="--i:2"><h3>Poliçenizi düzenleyelim</h3><p>Seçtiğiniz poliçe düzenlenir; vadesi yaklaşınca yenilemeyi biz hatırlatırız.</p></div>
    </div>
  </div>
</section>

<section class="section quick-sec" id="hizli-teklif">
  <div class="wrap quick-wrap">
    <div><h2>Hızlı teklif</h2><p>Ürünü seçin, numaranızı bırakın; 25 şirketin tekliflerini karşılaştırıp sizi arayalım.</p></div>
    <div class="quick">
      <form class="form" id="hq" novalidate>
        <div class="field"><label for="hq-u">Sigorta türü</label><select id="hq-u" required></select><div class="err">Bir sigorta türü seçin.</div></div>
        <div class="field"><label for="hq-tel">Telefon</label><input id="hq-tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xx xxx xx xx" required><div class="err">Geçerli bir telefon numarası yazın.</div></div>
        <button class="btn btn-primary" type="submit">Teklif iste</button>
        <p class="note">Ücretsizdir, sizi hiçbir şeye bağlamaz.</p>
      </form>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap why">
    <p class="why-quote">Tek bir sigorta şirketinin değil, sizin tarafınızdayız. Size en uygun poliçeyi bulmak için 25 şirketi karşılaştırıyoruz.</p>
    <dl>
      <dt>Tek muhatap</dt><dd>Çağrı merkezi yok. Sizi tanıyan, telefonunuza çıkan bir insanla konuşursunuz.</dd>
      <dt>Açık anlatım</dt><dd>Teminatı, muafiyeti ve istisnaları imzadan önce sade bir dille anlatırız.</dd>
      <dt>Yerel ve yakın</dt><dd>Kalkan'dayız; Kaş ve Fethiye'deki ev, araç ve işletmelerin ihtiyaçlarını biliyoruz.</dd>
    </dl>
  </div>
</section>

<section class="section section-ice">
  <div class="wrap remind">
    <div><h2>Vadesini biz takip edelim</h2><p class="muted">Poliçenizin bitiş tarihini bırakın; süresi dolmadan önce yeni tekliflerle sizi arayalım.</p><a class="link" href="police-hatirlatma.html">Birden fazla poliçe için {ARROW}</a></div>
    <div>
      <form class="form inline-form" data-basit novalidate>
        <div class="field"><label for="r-tel">Telefon</label><input id="r-tel" type="tel" inputmode="tel" autocomplete="tel" required><div class="err">Geçerli bir numara yazın.</div></div>
        <div class="field"><label for="r-tarih">Poliçe bitiş tarihi</label><input id="r-tarih" type="date" required><div class="err">Tarih seçin.</div></div>
        <button class="btn btn-primary" type="submit">Hatırlat</button>
      </form>
      {success("Hatırlatma kuruldu", "Vade tarihinden önce sizi arayacağız.")}
    </div>
  </div>
</section>
"""
index_js = r"""
var B=MD.urunler.bireysel,K=MD.urunler.kurumsal,all=B.concat(K);
var sel=document.getElementById('hq-u');sel.innerHTML='<option value="">Seçin</option><optgroup label="Bireysel">'+B.map(function(u){return '<option value="'+u.id+'">'+u.ad+'</option>'}).join('')+'</optgroup><optgroup label="Kurumsal">'+K.map(function(u){return '<option value="'+u.id+'">'+u.ad+'</option>'}).join('')+'</optgroup>';
document.getElementById('hq').addEventListener('submit',function(e){e.preventDefault();var t=document.getElementById('hq-tel'),bad=false;
 [[sel,!sel.value],[t,t.value.replace(/\D/g,'').length<10]].forEach(function(p){p[0].closest('.field').classList.toggle('has-err',p[1]);if(p[1]&&!bad){p[0].focus();bad=true}});
 if(!bad){try{sessionStorage.setItem('md-tel',t.value)}catch(_){}location.href='teklif-al.html#'+sel.value}});
var cats=document.getElementById('cats'),A='<svg class="ic ic-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function show(tip,anim){var ks=MD.kategoriler[tip].slice(1);cats.style.setProperty('--n',ks.length);
 cats.innerHTML=ks.map(function(k,i){return '<div class="cat" style="--i:'+i+'"><h3>'+k[1]+'</h3><ul>'+MD.urunler[tip].filter(function(u){return u.kat===k[0]}).map(function(u){return '<li><a href="urun.html#'+u.id+'"><span>'+u.ad+(u.rozet?'<small>'+u.rozet+'</small>':'')+'</span>'+A+'</a></li>'}).join('')+'</ul></div>'}).join('');
 if(anim){cats.classList.remove('swap');void cats.offsetWidth;cats.classList.add('swap')}}
show('bireysel',false);MD.segment(document.querySelector('.head .seg'),function(t){show(t,true)});
MD.onView(document.getElementById('flow'),function(el){el.classList.add('is-on')});
"""
page("index.html", "anasayfa", "Meltem Demirel Sigorta — Doğru sigorta, güvenilir hizmet",
     "Kalkan, Kaş ve Fethiye'de 25 sigorta şirketiyle çalışan sigorta acentesi. Kasko, trafik, DASK, sağlık ve iş yeri sigortası teklifleri.", index, index_js)

# ---------------- BİREYSEL / KURUMSAL ----------------
def listing(tip, baslik, aciklama):
    main = head(baslik, baslik + " sigortalar", aciklama) + """
<section class="section" style="padding-top:48px"><div class="wrap listing">
<nav class="side" id="side" aria-label="Kategoriler"></nav>
<div id="groups"></div>
</div></section>"""
    js = f"""var T='{tip}',ks=MD.kategoriler[T].slice(1),side=document.getElementById('side'),g=document.getElementById('groups');
side.innerHTML=ks.map(function(k){{return '<a href="#'+k[0]+'">'+k[1]+'</a>'}}).join('');
g.innerHTML=ks.map(function(k){{return '<section class="group" id="'+k[0]+'"><h2>'+k[1]+'</h2>'+MD.urunler[T].filter(function(u){{return u.kat===k[0]}}).map(function(u){{return '<div class="row-p"><div><h3><a href="urun.html#'+u.id+'">'+u.ad+'</a>'+(u.rozet?'<span class="note-z">'+u.rozet+'</span>':'')+'</h3><p>'+u.ozet+'</p></div><div class="acts"><a class="btn btn-ghost btn-sm" href="urun.html#'+u.id+'">İncele</a><a class="btn btn-primary btn-sm" href="teklif-al.html#'+u.id+'">Teklif al</a></div></div>'}}).join('')+'</section>'}}).join('')+'<p class="muted">Aradığınız sigorta listede yoksa <a href="teklif-al.html">teklif formundan</a> yazın; onun için de teklif alalım.</p>';
var links=side.querySelectorAll('a');
var gs=g.querySelectorAll('.group');function act(){{var cur=gs[0];gs.forEach(function(x){{if(x.getBoundingClientRect().top<220)cur=x}});links.forEach(function(a){{a.classList.toggle('is-on',a.getAttribute('href')==='#'+cur.id)}})}}
window.addEventListener('scroll',act,{{passive:true}});act();"""
    page(f"{tip}.html", tip, baslik + " Sigortalar" + T, aciklama, main, js)
listing("bireysel", "Bireysel", "Aracınız, eviniz, sağlığınız ve sevdikleriniz için. Ürünü inceleyin ya da doğrudan teklif isteyin.")
listing("kurumsal", "Kurumsal", "Dükkândan otele, filodan çalışanlarınıza kadar esnaf ve KOBİ'lere özel sigorta çözümleri.")

# ---------------- ÜRÜN DETAY ----------------
urun = f"""
<section class="page-head"><div class="wrap"><div class="crumbs"><a href="index.html">Ana sayfa</a> / <a id="u-tip" href="bireysel.html">Bireysel</a> / <span id="u-crumb"></span></div>
<h1 id="u-h1"></h1><p id="u-ozet"></p></div></section>
<section class="section" style="padding-top:48px"><div class="wrap detail">
<div>
<h2 style="font-size:1.4rem">Neleri kapsar?</h2>
<ul class="cover" id="u-cover"></ul>
<p class="muted" style="font-size:.9rem">Teminatlar sigorta şirketine ve seçilen pakete göre değişir. Karşılaştırmada her şirketin teminatlarını tek tek gösteriyoruz.</p>
<h2 style="font-size:1.4rem;margin-top:48px">Sıkça sorulan sorular</h2>
<div class="acc" id="u-sss"></div>
</div>
<aside class="panel sticky">
<h3 style="font-size:1.25rem">Bu ürün için teklif alın</h3><p class="muted" style="font-size:.95rem">Bilgilerinizi bırakın, teklifleri karşılaştırıp sizi arayalım.</p>
<form class="form" data-basit novalidate>
<div class="field"><label for="hq-ad">Ad soyad</label><input id="hq-ad" autocomplete="name" required><div class="err">Adınızı yazın.</div></div>
<div class="field"><label for="hq-tel">Telefon</label><input id="hq-tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xx xxx xx xx" required><div class="err">Geçerli bir telefon numarası yazın.</div></div>
{KVKK}
<button class="btn btn-primary" type="submit">Teklif iste</button></form>
{success("Talebiniz alındı", "En kısa sürede sizi arayacağız.")}
</aside></div></section>
"""
urun_js = r"""
window.addEventListener("hashchange",function(){location.reload()});
var q=decodeURIComponent(location.hash.slice(1))||'kasko',all=MD.urunler.bireysel.map(function(u){u.tip='bireysel';return u}).concat(MD.urunler.kurumsal.map(function(u){u.tip='kurumsal';return u}));
var u=all.filter(function(x){return x.id===q})[0]||all[1];
document.title=u.ad+' | Meltem Demirel Sigorta';
document.getElementById('u-h1').textContent=u.ad;document.getElementById('u-crumb').textContent=u.ad;document.getElementById('u-ozet').textContent=u.ozet;
var t=document.getElementById('u-tip');t.textContent=u.tip==='bireysel'?'Bireysel':'Kurumsal';t.href=u.tip+'.html';
var C={arac:['Çarpma ve çarpışma','Yangın ve hırsızlık','Doğal afetler','Cam kırılması','İkame araç (pakete göre)','Yol yardım ve çekici'],konut:['Yangın ve yıldırım','Su baskını ve sızıntı','Hırsızlık','Deprem (ek teminat)','Cam kırılması','Komşuya verilen zararlar'],saglik:['Yatarak tedaviler','Ayakta tedaviler (pakete göre)','Ameliyat giderleri','Tahlil ve görüntüleme','Doğum (pakete göre)','Anlaşmalı hastane ağı'],seyahat:['Yurt dışı tedavi giderleri','Acil nakil','Bagaj kaybı (pakete göre)','Seyahat iptali (pakete göre)'],hayat:['Vefat','Kalıcı sakatlık','Tedavi giderleri (pakete göre)','Birikim ve devlet katkısı (BES)'],diger:['Kaza ve hasar','Hırsızlık','Üçüncü kişilere verilen zarar','Tedavi / onarım giderleri']};
var cov=C[u.kat]||['Yangın ve doğal afetler','Hırsızlık','Üçüncü şahıslara karşı sorumluluk','İş durması kayıpları (pakete göre)','Makine ve ekipman','Cam kırılması'];
document.getElementById('u-cover').innerHTML=cov.map(function(c){return '<li>'+MD.icon('check')+c+'</li>'}).join('');
var S=[[u.ad+' fiyatı neye göre belirlenir?','Fiyat; sigortalanan varlığın değeri, risk bilgileri, geçmiş hasarlar ve seçilen teminatlara göre şirketten şirkete değişir. Bu yüzden 25 şirketi karşılaştırıyoruz.'],['Teklif almak ücretli mi?','Hayır. Teklif ve karşılaştırma ücretsizdir; poliçe yaptırma zorunluluğunuz yoktur.'],['Poliçem ne zaman başlar?','Ödeme tamamlandıktan sonra poliçede yazan başlangıç tarih ve saatinde yürürlüğe girer.'],['Poliçemde değişiklik yapabilir miyim?','Evet. Adres, araç ya da teminat değişikliği için bizi aramanız yeterli; işlemi şirketle biz yürütürüz.']];
document.getElementById('u-sss').innerHTML=S.map(function(s,i){return '<div class="acc-item"><button class="acc-btn" aria-expanded="false" aria-controls="s'+i+'">'+s[0]+MD.icon('chevron')+'</button><div class="acc-body" id="s'+i+'"><div>'+s[1]+'</div></div></div>'}).join('');
"""
page("urun.html", "urun", "Ürün" + T, "Sigorta ürünü, teminatlar ve teklif.", urun, urun_js)

# ---------------- TEKLİF AL ----------------
teklif = head("Teklif al", "Ücretsiz teklif alın", "Üç kısa adım. 25 şirketin tekliflerini karşılaştırıp sizi arayalım.") + f"""
<section class="section" style="padding-top:40px"><div class="wrap" style="max-width:820px">
<div id="wiz">
<ol class="stepper"><li class="is-now">Ürün</li><li>Bilgiler</li><li>İletişim</li></ol>
<form class="form" novalidate>
<div class="step is-now" data-step="1"><h2 style="font-size:1.35rem">Hangi sigorta için teklif istiyorsunuz?</h2><div class="pick" id="pick"></div><div class="field" id="pick-f"><div class="err">Lütfen bir ürün seçin.</div></div></div>
<div class="step" data-step="2"><h2 style="font-size:1.35rem" id="s2h">Birkaç bilgi</h2><div class="form" id="s2"></div></div>
<div class="step" data-step="3"><h2 style="font-size:1.35rem">Size nasıl ulaşalım?</h2><div class="form">
<div class="row"><div class="field"><label for="t-ad">Ad soyad</label><input id="t-ad" autocomplete="name"><div class="err">Adınızı yazın.</div></div>
<div class="field"><label for="t-tel">Telefon</label><input id="t-tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xx xxx xx xx"><div class="err">Geçerli bir telefon numarası yazın.</div></div></div>
<div class="field"><label for="t-mail">E-posta (isteğe bağlı)</label><input id="t-mail" type="email" autocomplete="email"></div>
<div class="field"><label for="t-not">Eklemek istedikleriniz</label><textarea id="t-not"></textarea></div>
<label class="check" id="t-kvkk-l"><input type="checkbox" id="t-kvkk"> <span><a href="#">KVKK aydınlatma metnini</a> okudum, benimle iletişime geçilmesini kabul ediyorum.</span><span class="err">Devam etmek için onay kutusunu işaretleyin.</span></label></div></div>
<div class="step-nav"><button class="btn btn-ghost" type="button" id="geri" hidden>Geri</button><span></span><button class="btn btn-primary" type="button" id="ileri">Devam</button></div>
</form>
{success("Teşekkürler, talebiniz alındı", "Teklifleri karşılaştırıp en kısa sürede sizi arayacağız.")}
</div></div></section>"""
teklif_js = r"""
window.addEventListener("hashchange",function(){location.reload()});
var all=MD.urunler.bireysel.concat(MD.urunler.kurumsal),pre=decodeURIComponent(location.hash.slice(1));
var tops=['trafik','kasko','dask','konut','tamamlayici-saglik','ozel-saglik','seyahat','yabanci-saglik','imm','tekne','isyeri','otel'];
if(pre&&tops.indexOf(pre)<0&&all.some(function(x){return x.id===pre}))tops.unshift(pre);tops=tops.slice(0,12);
document.getElementById('pick').innerHTML=tops.map(function(id){var u=all.filter(function(x){return x.id===id})[0];return '<label><input type="radio" name="urun" value="'+u.id+'"'+(u.id===pre?' checked':'')+'>'+MD.icon(u.ikon)+u.ad+'</label>'}).join('');
try{var st=sessionStorage.getItem('md-tel');if(st)document.getElementById('t-tel').value=st}catch(_){}
var F={arac:[['Araç plakası','34 ABC 123'],['Ruhsat sahibinin T.C. / vergi no',''],['Ruhsat seri no','']],konut:[['Konut adresi (il / ilçe)','Kaş / Antalya'],['Brüt metrekare','120'],['Bina yapım yılı','2010']],saglik:[['Doğum tarihi',''],['Sigortalanacak kişi sayısı','1']],seyahat:[['Gidilecek ülke',''],['Seyahat tarihleri','']],hayat:[['Doğum tarihi','']],diger:[['Kısaca anlatın','']],isyeri:[['İşletme türü','Otel / pansiyon / dükkân'],['İşletme adresi',''],['Yaklaşık metrekare','']],sorumluluk:[['Faaliyet alanı','']],lojistik:[['Araç / sevkiyat sayısı','']],calisan:[['Çalışan sayısı','']]};
var n=1,steps=document.querySelectorAll('.step'),li=document.querySelectorAll('.stepper li'),geri=document.getElementById('geri'),ileri=document.getElementById('ileri');
function sel(){var r=document.querySelector('input[name=urun]:checked');return r&&all.filter(function(x){return x.id===r.value})[0]}
function build2(){var u=sel();document.getElementById('s2h').textContent=u.ad+' için birkaç bilgi';document.getElementById('s2').innerHTML=(F[u.kat]||F.diger).map(function(f,i){return '<div class="field"><label for="f'+i+'">'+f[0]+'</label><input id="f'+i+'" placeholder="'+f[1]+'"></div>'}).join('')+'<p class="muted" style="margin:0;font-size:.9rem">Bilmediğiniz alanları boş bırakabilirsiniz; arayıp birlikte tamamlarız.</p>'}
function go(to){var back=to<n;steps.forEach(function(s){var on=+s.getAttribute('data-step')===to;s.classList.toggle('is-now',on);s.classList.toggle('is-back',on&&back)});
 li.forEach(function(l,i){l.classList.toggle('is-now',i===to-1);l.classList.toggle('is-done',i<to-1)});n=to;geri.hidden=n===1;ileri.textContent=n===3?'Teklif iste':'Devam';
 var h=document.querySelector('.step.is-now h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}
ileri.addEventListener('click',function(){
 if(n===1){var ok=!!sel();document.getElementById('pick-f').classList.toggle('has-err',!ok);if(!ok)return;build2();return go(2)}
 if(n===2)return go(3);
 var bad=false;['t-ad','t-tel'].forEach(function(id){var i=document.getElementById(id),f=i.closest('.field'),b=!i.value.trim()||(i.type==='tel'&&i.value.replace(/\D/g,'').length<10);f.classList.toggle('has-err',b);if(b&&!bad){i.focus();bad=true}});
 var k=document.getElementById('t-kvkk');document.getElementById('t-kvkk-l').classList.toggle('has-err',!k.checked);if(bad||!k.checked)return;
 document.getElementById('wiz').classList.add('is-sent')});
geri.addEventListener('click',function(){go(n-1)});
document.getElementById('pick').addEventListener('change',function(){document.getElementById('pick-f').classList.remove('has-err')});
"""
page("teklif-al.html", "teklif", "Teklif Al" + T, "25 sigorta şirketinin tekliflerini ücretsiz karşılaştırın.", teklif, teklif_js)

# ---------------- POLİÇE HATIRLATMA ----------------
BOX = [["kasko","Kasko"],["trafik","Trafik"],["dask","DASK"],["konut","Konut"],["saglik","Sağlık"],["isyeri","İş yeri"],["seyahat","Seyahat"],["diger","Diğer"]]
hat = head("Poliçe hatırlatma", "Vadesini biz takip edelim", "Poliçenizin bitiş tarihini bırakın; süresi dolmadan önce yeni tekliflerle sizi arayalım.") + f"""
<section class="section" style="padding-top:40px"><div class="wrap" style="max-width:820px"><div class="panel">
<form class="form" data-basit novalidate>
<div class="field"><span class="lbl">Hangi poliçeleriniz için?</span><div class="boxes">{''.join(f'<label><input type="checkbox" name="h" value="{v}">{t}</label>' for v,t in BOX)}</div></div>
<div class="row"><div class="field"><label for="p-ad">Ad soyad</label><input id="p-ad" required autocomplete="name"><div class="err">Adınızı yazın.</div></div><div class="field"><label for="p-tel">Telefon</label><input id="p-tel" type="tel" required inputmode="tel" autocomplete="tel"><div class="err">Geçerli bir telefon numarası yazın.</div></div></div>
<div class="field"><label for="p-tarih">En yakın poliçe bitiş tarihi</label><input id="p-tarih" type="date" required><div class="err">Bitiş tarihini seçin.</div><div class="help">Diğer poliçelerin tarihlerini telefonda alırız.</div></div>
{KVKK}
<button class="btn btn-primary" type="submit">Hatırlatma kur</button></form>
{success("Hatırlatmanız kuruldu", "Vade tarihinden önce sizi arayacağız.")}
</div></div></section>"""
page("police-hatirlatma.html", "hatirlatma", "Poliçe Hatırlatma" + T, "Poliçenizin vade tarihini biz takip edelim, zamanında hatırlatalım.", hat)

# ---------------- ŞİRKETLER ----------------
sirket = head("Anlaşmalı şirketler", "25 sigorta şirketi, tek adres", "Türkiye'nin önde gelen sigorta şirketleriyle çalışıyoruz ve tekliflerini sizin için karşılaştırıyoruz.") + """
<section class="section" style="padding-top:48px"><div class="wrap">
<div class="logo-grid" id="lg"></div>
<p class="muted" style="margin-top:18px;font-size:.88rem">Taslak: liste, acentelik sözleşmelerine göre teyit edilecek.</p>
</div></section>"""
page("sirketler.html", "sirketler", "Anlaşmalı Sigorta Şirketleri" + T, "Çalıştığımız 25 sigorta şirketi.", sirket,
     "document.getElementById('lg').innerHTML=MD.sirketler.map(function(s){return '<div>'+MD.logo(s)+'</div>'}).join('');")

# ---------------- HAKKIMIZDA ----------------
hak = head("Hakkımızda", "Sigortanız tanıdık ellerde", "Meltem Demirel Sigorta, Kalkan merkezli, 25 sigorta şirketiyle çalışan bir sigorta acentesidir.") + """
<section class="section" style="padding-top:48px"><div class="wrap split">
<div class="photo">Meltem Demirel fotoğrafı</div>
<div><h2>Merhaba, ben Meltem.</h2>
<p>Bu bölüme Meltem Hanım'ın kendi hikâyesi gelecek: sigortacılığa nasıl başladığı, neden kendi acentesini kurduğu ve müşterilerine nasıl yaklaştığı. (Taslak metin)</p>
<p>Amacımız basit: sigortayı anlaşılır kılmak ve size gerçekten uygun güvenceyi bulmak.</p>
<div class="values" style="margin-top:32px">
<div><h3>Şeffaflık</h3><p>Teminatı, muafiyeti ve istisnayı imzadan önce anlatırız.</p></div>
<div><h3>Tarafsızlık</h3><p>Tek bir şirketi değil, size en uygun olanı öneririz.</p></div>
<div><h3>Ulaşılabilirlik</h3><p>Telefonunuza biz çıkarız, sizi beklemeye almayız.</p></div>
<div><h3>Süreklilik</h3><p>Poliçe bitince değil, her yıl yanınızdayız.</p></div>
</div></div>
</div></section>"""
page("hakkimizda.html", "hakkimizda", "Hakkımızda" + T, "Meltem Demirel Sigorta hakkında.", hak)

# ---------------- İLETİŞİM ----------------
ilet = head("İletişim", "Bize ulaşın", "Telefon, WhatsApp ya da form: size en kolay gelen yoldan yazın.") + f"""
<section class="section" style="padding-top:48px"><div class="wrap split">
<div>
<dl class="contact-list">
<div><dt>Telefon</dt><dd><a href="tel:+905397232524">0 (539) 723 25 24</a></dd></div>
<div><dt>WhatsApp</dt><dd><a href="https://wa.me/905397232524">Mesaj gönderin</a></dd></div>
<div><dt>E-posta</dt><dd>info@meltemdemirelsigorta.com (temsilî)</dd></div>
<div><dt>Adres</dt><dd>Kalkan, Kaş / Antalya (eklenecek)</dd></div>
<div><dt>Çalışma saatleri</dt><dd>Hafta içi 09:00–18:00<br>Cumartesi 10:00–14:00</dd></div>
</dl>
<div class="map-ph">Harita, adres netleşince eklenecek</div>
</div>
<div class="panel"><h2 style="font-size:1.35rem">Mesaj gönderin</h2><form class="form" data-basit novalidate>
<div class="row"><div class="field"><label for="i-ad">Ad soyad</label><input id="i-ad" required autocomplete="name"><div class="err">Adınızı yazın.</div></div><div class="field"><label for="i-tel">Telefon</label><input id="i-tel" type="tel" required inputmode="tel" autocomplete="tel"><div class="err">Geçerli bir telefon numarası yazın.</div></div></div>
<div class="field"><label for="i-konu">Konu</label><select id="i-konu"><option>Teklif almak istiyorum</option><option>Mevcut poliçem hakkında</option><option>Poliçe iptal / değişiklik</option><option>Diğer</option></select></div>
<div class="field"><label for="i-msg">Mesajınız</label><textarea id="i-msg"></textarea></div>
<button class="btn btn-primary" type="submit">Gönder</button></form>
{success("Mesajınız alındı", "En kısa sürede dönüş yapacağız.")}</div>
</div></section>
<section class="section section-ice" id="police-islemleri"><div class="wrap split">
<div><h2>Poliçe iptal ve değişiklik</h2><p class="muted">Bizden aldığınız poliçelerde adres, araç ya da teminat değişikliği (zeyil) veya iptal için bizi arayın ya da formda “Poliçe iptal / değişiklik” konusunu seçin. İşlemi sizin adınıza şirketle yürütürüz.</p></div>
<div><h3>Gerekebilecek bilgiler</h3><ul class="docs"><li>Poliçe numarası</li><li>Kimlik ya da vergi numarası</li><li>Satış, devir veya hasarsızlık belgesi (iptal nedenine göre)</li></ul></div>
</div></section>"""
page("iletisim.html", "iletisim", "İletişim" + T, "Meltem Demirel Sigorta iletişim bilgileri.", ilet)
print("ok")
