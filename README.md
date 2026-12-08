# English Adventure 🌍

**Fikir ve tasarım:** Deniz (5. sınıf) · **Danışman öğretmen:** Cem

İngilizce kelime ve diyalog öğreten, Three.js ile yapılmış 3B bir web oyunu. İnternet gerektirmez; tarayıcıda açılır.

▶️ **Hemen oyna:** https://cemyurtlak.github.io/english-adventure-deniz/  
📦 **Kaynak kod:** https://github.com/cemyurtlak/english-adventure-deniz

## Bölümler

| Bölüm | Ne yapılıyor? |
|---|---|
| 🏙️ **English City** | Oyuncu şehir haritasında dolaşır. Binaların kapısına gidip görevleri yapar. 8 sorudan en az 5'ini bilirse bina **açılır**. <br>🥐 **Bakery** → yiyecek kelimeleri · 🏥 **Hospital** → vücut bölümleri · 🎬 **Cinema** → film ve duygu kelimeleri · 🍽️ **Restaurant** → sipariş verme diyaloglarını tamamlama |
| 🚪 **Escape the Room** | Kilitli odada 4 renkli bulmaca: 🔴 İngilizce mektubu oku, 🔵 gizli kelimeyi bul, 🟢 cümledeki yanlış kelimeyi düzelt, 🟡 İngilizce bilmeceyi çöz. Her bulmaca bir rakam verir; kapının üstündeki renk sırasıyla **şifreyi oluştur ve kapıyı aç**. 4 farklı oda var. |
| ⚔️ **Word Battle** | **2 oyuncu** (sırayla) veya **bilgisayara karşı** (kolay/orta/zor). Doğru cevap rakibe saldırır, 3 doğru üst üste COMBO yapar. Görevler: kelimenin anlamını bul, resmin İngilizcesini yaz, cümleyi tamamla, karışık kelimelerden cümle kur, dinlediğin kelimeyi seç. |
| ✈️ **Around the World** | 3B dünya üzerinde ülke seçilir: ✈️ havalimanında bilet al → uçuş → 🏨 otelde rezervasyon → 🍽️ restoranda sipariş → 📚 o ülkenin kelimeleri → 🌍 kültür soruları → 🛂 pasaporta damga. 7 ülke: İngiltere, Fransa, İtalya, Japonya, ABD, Mısır, Brezilya. |

Cevaplar bazen **yazarak**, bazen **şıklardan seçerek** verilir. 🔊 düğmesi kelimeyi İngilizce okur.

## Kurulum / Çalıştırma

1. `index.html` dosyasına çift tıkla (Chrome veya Edge önerilir).
2. Adını yaz, bir bölüm seç.

Kurulum gerekmez. Three.js kütüphanesi `js/lib` içinde olduğu için internet olmadan da çalışır. İlerleme (yıldızlar, açılan binalar, damgalar) tarayıcıda saklanır.

## Kontroller

- **Şehir:** Ok tuşları / WASD ile yürü, kapıda **E** (veya ekrandaki düğme). Dokunmatik ekranda sağ alttaki yön tuşları.
- **Oda:** Eşyalara fareyle tıkla.
- **Dünya:** Fareyle sürükleyerek dünyayı çevir; listeden veya haritadaki iğneden ülke seç.
- Sağ üstteki 🔊 ile ses açılır/kapanır, 🏠 ana menüye döner.

## Dosya yapısı

```
index.html          Ana sayfa (menü, pencereler)
css/style.css       Tüm görünüm
js/lib/three.min.js Three.js r128 (çevrimdışı)
js/data.js          BÜTÜN kelimeler, cümleler, diyaloglar, odalar, ülkeler
js/core.js          Kayıt, ses, İngilizce okuma, 3B sahne, karakter, soru motoru
js/city.js          Bölüm 1 — English City
js/escape.js        Bölüm 2 — Escape the Room
js/battle.js        Bölüm 3 — Word Battle
js/world.js         Bölüm 4 — Around the World
js/main.js          Ana menü ve bölümler arası geçiş
```

## Yeni kelime / soru eklemek

Hepsi `js/data.js` içinde. Örnek: Fırına yeni kelime → `DATA.words.bakery` listesine `{ en: 'jam', tr: 'reçel', e: '🍓' }` ekle. Yeni kaçış odası → `DATA.rooms` listesine aynı yapıda bir oda ekle.
