# Geliştirme Günlüğü

(En yeni aşama en üstte)

---

## Aşama 2 — GitHub'a yükleme ve yayın
**Tarih:** 08.12.2026

**İstek:** Oyunu GitHub'a yükle, link ver; oyunda her güncellemede GitHub'ı da güncelle. (Bu arada klasör adı "5 Piri Reis Reis Deniz" olarak değiştirildi.)

**Yapılanlar:**
- Depo oluşturuldu: `cemyurtlak/english-adventure-deniz` (Public).
- Bütün dosyalar klasör yapısı korunarak yüklendi; GitHub Pages `main` dalından açıldı.
- Yayın adresi: https://cemyurtlak.github.io/english-adventure-deniz/
- README'ye oyun ve kaynak kod linkleri eklendi; DEVAM_NOTLARI'na "her güncellemede GitHub'ı da güncelle" kuralı eklendi.

**Değişen dosyalar:** `README.md`, `GELISTIRME_GUNLUGU.md`, `DEVAM_NOTLARI.md`

**Test durumu:** Yayındaki sayfa açıldı; Three.js ve bütün oyun kodları yüklendi, menü çalışıyor.

---

## Aşama 1 — İlk sürüm: 4 bölümlü oyun
**Tarih:** 08.12.2026

**İstek (Deniz'in anlatımı, sesli):**
- *English City:* Bakery için yiyecek kelimeleri, Hospital için vücut bölümleri, Cinema için film ve duygu kelimeleri, Restaurant için sipariş diyaloglarını tamamlama. Oyuncu şehir haritasında dolaşıp binalara gitsin. Cevaplar bazen yazarak, bazen şıklardan.
- *Escape the Room:* İngilizce mektup oku, gizli kelimeyi bul, cümledeki yanlış kelimeyi düzelt, İngilizce bilmecenin cevabını bul, şifreyi oluştur ve kapıyı aç.
- *Word Battle:* İki oyuncu veya bilgisayara karşı. Kelimeyi gör anlamını bul, resmi gör İngilizcesini söyle, cümleyi tamamla, karışık kelimelerden cümle oluştur, dinlediğin kelimeyi seç.
- *Around the World:* Farklı ülkelere seyahat; havalimanında bilet al, otelde rezervasyon yap, restoranda sipariş ver, her ülkede yeni kelimeler öğren, diyaloglar kur, kültürleri tanı.

**Yapılanlar:**
- Three.js (r128, çevrimdışı) ile 3B web oyunu, ana menü + oyuncu adı + yıldız sistemi + tarayıcıda kayıt.
- Ortak soru motoru: şık seçme, yazma (2 hak + ipucu), dinleme (tarayıcı İngilizce okur), kelime sıralama, diyalog tamamlama, yanlış kelime düzeltme.
- English City: yürünebilir 3B şehir, 4 kapalı bina (tahtalı, gri) → 8 soruda 5 doğruyla açılıyor (renk, ışık, konfeti). Arabalar, çeşme, mini harita, dokunmatik yön tuşları.
- Escape the Room: 3B oda, 4 tıklanabilir eşya (mektup, poster, kara tahta, sandık), rakamlı şifre, renk sırası, tuş takımı, kapı açılma animasyonu; 4 oda.
- Word Battle: 3B arena, 2 karakter, can barı, saldırı topu animasyonu, COMBO, bilgisayar zorluğu.
- Around the World: dönen 3B dünya, 7 ülke iğnesi, uçak uçuş animasyonu, 5 aşamalı yolculuk, pasaport damgaları.

**Değişen dosyalar:** Hepsi yeni — `index.html`, `css/style.css`, `js/data.js`, `js/core.js`, `js/city.js`, `js/escape.js`, `js/battle.js`, `js/world.js`, `js/main.js`, `js/lib/three.min.js`, `README.md`, `GELISTIRME_GUNLUGU.md`, `DEVAM_NOTLARI.md`.

**Test durumu:** Otomatik tarayıcı testiyle (Chromium) her bölüm baştan sona oynandı: fırın açıldı, oda şifreyle çıkıldı, düello bitti, Paris yolculuğu damgayla tamamlandı. Konsolda hata yok. Bilgisayar ve telefon ekran boyutu kontrol edildi.
