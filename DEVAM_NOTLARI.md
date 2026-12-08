# Devam Notları

## Çalışma kuralları
- Oyun fikri ve tasarımı **Deniz'e** ait (5. sınıf). Yeni özellik eklerken onun anlattığı yapıya sadık kal; içerik 5. sınıf İngilizce seviyesinde olsun.
- Arayüz/yönergeler **Türkçe**, oyun içeriği (kelimeler, diyaloglar, başlıklar) **İngilizce**.
- Her değişiklikten sonra `GELISTIRME_GUNLUGU.md` (yeni aşama, en üste), gerekirse `README.md` ve bu dosya güncellenir.
- Önceki kayıtlar silinmez; aşama numarası son aşamadan devam eder.
- **Her güncellemeden sonra GitHub'ı da güncelle** (Cem'in isteği). Depo: https://github.com/cemyurtlak/english-adventure-deniz · Yayın: https://cemyurtlak.github.io/english-adventure-deniz/ (GitHub Pages, `main` dalı, kök klasör).
- Klasör: `C:\Users\Cem\Desktop\Yapay Zeka Projeleri\5 Piri Reis Reis Deniz`
- Web arayüzünden yüklerken alt klasörler için `.../upload/main/css`, `.../upload/main/js`, `.../upload/main/js/lib` adresleri kullanılır; dosyaların yüklenmesi bitmeden "Commit changes"e basılmamalı (ilk denemede js commit'i bu yüzden boş gitmişti).

## Teknik kararlar ve nedenleri
- **Klasik `<script>` etiketleri, ES modül yok:** `index.html` çift tıklamayla (file://) açılabilsin diye. Modüller file:// üzerinden tarayıcıda engellenir.
- **Three.js r128 yerel kopya (`js/lib`)**: okulda internet olmasa da çalışsın; r128 klasik `three.min.js` içeren son sürümlerden.
- **Resimler emoji:** dosya indirmeye gerek yok, her kelimeye anında resim. Bayrak emojileri Windows'ta görünmediği için bayraklar `flagHTML()` ile CSS'le çiziliyor.
- **Ses:** efektler WebAudio ile üretiliyor (ses dosyası yok); İngilizce telaffuz tarayıcının `speechSynthesis` özelliğiyle (Windows'ta İngilizce ses yüklü olmalı).
- **Kayıt:** `localStorage` (`englishAdventure_v1`), her erişim try/catch içinde. Sıfırlamak için tarayıcı verisini temizle veya konsolda `localStorage.clear()`.
- **Tek soru motoru (`Quiz`)** bütün bölümlerde kullanılıyor; `retry:true` (kaçış odası: cevap gösterilmeden tekrar dene), `single/auto/noClose` (düello).
- Şehirde kamerayla oyuncu arasında kalan bina otomatik saydamlaşıyor.

## Kod haritası
- `core.js`: `State/saveState`, `Sfx`, `Voice.say`, `Modal`, `toast`, `Stage` (tek renderer, mod değiştirme), `makeCharacter`, `makeSprite/textTexture`, `confetti`, `wordQuestion(s)`, `Quiz`, `flagHTML`.
- Her bölüm bir nesne: `enter() / exit() / update(dt)` + kendi `scene` ve `camera`. `Stage.set(Mod)` ile geçilir.
- `City`: `makeBuilding`, `setOpen`, `enterBuilding` (geçme şartı ≥5/8), `checkAll`.
- `Escape`: `build` (oda), `question(id)`, `solve`, `openDoor` (tuş takımı), `escape`.
- `Battle`: `setup` (mod/isim/zorluk), `start`, `question` (5 görev tipi), `resolve/attack/finish`. Hasar 20, combo +10.
- `World`: `LAND` (kıta çokgenleri), `ll()` enlem-boylam → küre, `trip → stage(0..4) → fly → arrive → between → stamp`; soru havuzları `airportQs/hotelQs/foodQs`.

## Bilinen sorunlar / sınırlar
- Konuşma tanıma (mikrofonla söyleme) yok; "İngilizcesini söyle" görevleri yazarak yapılıyor.
- Kıta şekilleri kaba çizim (çocuk oyunu için yeterli).
- Telaffuz kalitesi bilgisayardaki İngilizce sese bağlı.

## Sonraki adım fikirleri
- Mikrofonla cevap verme (Chrome `webkitSpeechRecognition`, internet ister).
- Şehirde yeni binalar (School, Zoo, Park...) ve Deniz'in yeni kelime listeleri.
- Word Battle'da süre sınırı / hızlı cevap bonusu.
- Öğretmen ekranı: hangi kelimelerde hata yapıldığının listesi.
