# Fotoğraf kaynakları — site v3

Bu turda (9 Aralık 2026) **hiç stok fotoğraf indirilmedi.**

- Unsplash (arama) ve Pexels (arama) düz isteklere **HTTP 403** döndü. Brief gereği engel aşılmaya çalışılmadı.
- Sayfada iki fotoğraf alanı marka renginde yer tutucu çerçeveyle bırakıldı (etiketleri görünür):
  1. Bento, sol büyük kart: "Fotoğraf yer tutucusu · Meltem Hanım ofiste" (dikey 4:5, en az 1200×1500 px önerilir)
  2. Bento, sağ alt kart: "Fotoğraf yer tutucusu · Kalkan limanı" (yatay, en az 1600×1000 px)
- Gerçek fotoğraflar gelince bu klasöre koyun (JPEG/WebP, uzun kenar ~1600 px, sıkıştırılmış) ve
  `_sablon.html` içindeki `.foto-yer` bloklarını `<img>` ile değiştirip `python3 build.py` çalıştırın.

Fotoğraf eklenirse her biri için buraya yazın: dosya adı · kaynak URL · fotoğrafçı · lisans · indirme tarihi.
