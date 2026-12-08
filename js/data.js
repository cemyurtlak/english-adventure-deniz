/* =========================================================
   OYUN VERİLERİ — kelimeler, cümleler, diyaloglar, odalar, ülkeler
   Yeni kelime eklemek için ilgili listeye { en, tr, e } satırı ekle.
   en = İngilizcesi, tr = Türkçesi, e = emoji (resim), alt = kabul edilen diğer yazımlar
   ========================================================= */
const DATA = {};

/* ---------- 1) ENGLISH CITY ---------- */
DATA.words = {
  bakery: [
    { en: 'bread', tr: 'ekmek', e: '🍞' },
    { en: 'cake', tr: 'pasta', e: '🎂' },
    { en: 'cookie', tr: 'kurabiye', e: '🍪' },
    { en: 'milk', tr: 'süt', e: '🥛' },
    { en: 'cheese', tr: 'peynir', e: '🧀' },
    { en: 'egg', tr: 'yumurta', e: '🥚' },
    { en: 'butter', tr: 'tereyağı', e: '🧈' },
    { en: 'donut', tr: 'halka tatlı', e: '🍩', alt: ['doughnut'] },
    { en: 'croissant', tr: 'kruvasan', e: '🥐' },
    { en: 'pie', tr: 'turta', e: '🥧' },
    { en: 'cupcake', tr: 'kek', e: '🧁' },
    { en: 'honey', tr: 'bal', e: '🍯' },
    { en: 'chocolate', tr: 'çikolata', e: '🍫' },
    { en: 'pancake', tr: 'krep', e: '🥞' },
    { en: 'sandwich', tr: 'sandviç', e: '🥪' },
    { en: 'apple', tr: 'elma', e: '🍎' },
    { en: 'strawberry', tr: 'çilek', e: '🍓' },
    { en: 'banana', tr: 'muz', e: '🍌' }
  ],
  hospital: [
    { en: 'eye', tr: 'göz', e: '👁️' },
    { en: 'ear', tr: 'kulak', e: '👂' },
    { en: 'nose', tr: 'burun', e: '👃' },
    { en: 'mouth', tr: 'ağız', e: '👄' },
    { en: 'tooth', tr: 'diş', e: '🦷' },
    { en: 'tongue', tr: 'dil', e: '👅' },
    { en: 'hand', tr: 'el', e: '✋' },
    { en: 'arm', tr: 'kol', e: '💪' },
    { en: 'leg', tr: 'bacak', e: '🦵' },
    { en: 'foot', tr: 'ayak', e: '🦶' },
    { en: 'brain', tr: 'beyin', e: '🧠' },
    { en: 'hair', tr: 'saç', e: '💇' },
    { en: 'head', tr: 'baş / kafa', e: '🗣️' },
    { en: 'finger', tr: 'parmak', e: '☝️' },
    { en: 'bone', tr: 'kemik', e: '🦴' },
    { en: 'doctor', tr: 'doktor', e: '👨‍⚕️' },
    { en: 'medicine', tr: 'ilaç', e: '💊' }
  ],
  cinema: [
    { en: 'ticket', tr: 'bilet', e: '🎟️' },
    { en: 'popcorn', tr: 'patlamış mısır', e: '🍿' },
    { en: 'film', tr: 'film', e: '🎬', alt: ['movie'] },
    { en: 'camera', tr: 'kamera', e: '🎥' },
    { en: 'actor', tr: 'oyuncu (aktör)', e: '🎭' },
    { en: 'cartoon', tr: 'çizgi film', e: '🐭' },
    { en: 'horror', tr: 'korku', e: '👻' },
    { en: 'comedy', tr: 'komedi', e: '🤡' },
    { en: 'science fiction', tr: 'bilim kurgu', e: '👽', alt: ['sci-fi', 'scifi'] },
    { en: 'action', tr: 'aksiyon', e: '💥' },
    { en: 'happy', tr: 'mutlu', e: '😀' },
    { en: 'sad', tr: 'üzgün', e: '😢' },
    { en: 'angry', tr: 'kızgın', e: '😠' },
    { en: 'scared', tr: 'korkmuş', e: '😱', alt: ['afraid'] },
    { en: 'surprised', tr: 'şaşırmış', e: '😮' },
    { en: 'bored', tr: 'sıkılmış', e: '🥱' },
    { en: 'excited', tr: 'heyecanlı', e: '🤩' },
    { en: 'tired', tr: 'yorgun', e: '😫' },
    { en: 'funny', tr: 'komik', e: '😂' }
  ],
  restaurant: [
    { en: 'menu', tr: 'menü', e: '📜' },
    { en: 'water', tr: 'su', e: '💧' },
    { en: 'soup', tr: 'çorba', e: '🍲' },
    { en: 'salad', tr: 'salata', e: '🥗' },
    { en: 'pizza', tr: 'pizza', e: '🍕' },
    { en: 'hamburger', tr: 'hamburger', e: '🍔', alt: ['burger'] },
    { en: 'chips', tr: 'patates kızartması', e: '🍟', alt: ['fries', 'french fries'] },
    { en: 'chicken', tr: 'tavuk', e: '🍗' },
    { en: 'fish', tr: 'balık', e: '🐟' },
    { en: 'ice cream', tr: 'dondurma', e: '🍨', alt: ['icecream'] },
    { en: 'juice', tr: 'meyve suyu', e: '🧃' },
    { en: 'spoon', tr: 'kaşık', e: '🥄' },
    { en: 'fork', tr: 'çatal', e: '🍴' }
  ]
};

/* Bina bilgileri */
DATA.buildings = {
  bakery:     { name: 'Bakery',     tr: 'Fırın',     icon: '🥐', color: 0xffb35c, task: 'Yiyecek kelimelerini bil!' },
  hospital:   { name: 'Hospital',   tr: 'Hastane',   icon: '🏥', color: 0x7fd3ff, task: 'Vücut bölümlerini söyle!' },
  cinema:     { name: 'Cinema',     tr: 'Sinema',    icon: '🎬', color: 0xb388ff, task: 'Film ve duygu kelimelerini bil!' },
  restaurant: { name: 'Restaurant', tr: 'Restoran',  icon: '🍽️', color: 0xff7b7b, task: 'Sipariş diyaloglarını tamamla!' }
};

/* Binalara özel cümle / diyalog soruları */
DATA.extra = {
  bakery: [
    { t: 'dialog', lines: [['👩‍🍳', 'Baker', 'Good morning! Can I help you?'], ['🙂', 'You', 'Yes, I want some ___, please.']], q: 'Boşluğa ne gelir?', img: '🍞', o: ['bread', 'bananas', 'shoes'], a: 'bread' },
    { t: 'choice', q: 'Which one is SWEET? (tatlı)', o: ['cake', 'cheese', 'egg', 'bread'], a: 'cake' },
    { t: 'order', q: 'Kelimeleri sıraya koy.', a: 'I like chocolate cake', punct: '.' },
    { t: 'order', q: 'Kelimeleri sıraya koy.', a: 'Can I have two cookies', punct: '?' },
    { t: 'choice', q: 'Cows give us ___ .', img: '🐄', o: ['milk', 'honey', 'eggs', 'bread'], a: 'milk' },
    { t: 'choice', q: 'Bees make ___ .', img: '🐝', o: ['honey', 'milk', 'cheese', 'pie'], a: 'honey' },
    { t: 'dialog', lines: [['👩‍🍳', 'Baker', 'That is five liras.'], ['🙂', 'You', 'Here you are. ___ you!']], q: 'Boşluğu yaz.', input: true, a: ['thank'] }
  ],
  hospital: [
    { t: 'choice', q: 'I see with my ___ .', img: '👀', o: ['eyes', 'ears', 'feet', 'hands'], a: 'eyes' },
    { t: 'choice', q: 'I hear with my ___ .', img: '🎵', o: ['ears', 'nose', 'legs', 'teeth'], a: 'ears' },
    { t: 'choice', q: 'I smell with my ___ .', img: '🌸', o: ['nose', 'arm', 'hair', 'foot'], a: 'nose' },
    { t: 'dialog', lines: [['👨‍⚕️', 'Doctor', "What's the matter?"], ['🤕', 'You', 'I have a ___ . My head hurts.']], q: 'Boşluğa ne gelir?', o: ['headache', 'toothache', 'stomachache'], a: 'headache' },
    { t: 'dialog', lines: [['👨‍⚕️', 'Doctor', 'Where does it hurt?'], ['😖', 'You', 'My ___ hurts. I can\'t eat.']], q: 'Diş ağrıyor. Boşluğu yaz.', img: '🦷', input: true, a: ['tooth'] },
    { t: 'order', q: 'Kelimeleri sıraya koy.', a: 'I have two hands and ten fingers', punct: '.' },
    { t: 'choice', q: 'I walk with my ___ .', img: '🚶', o: ['legs', 'eyes', 'ears', 'mouth'], a: 'legs' }
  ],
  cinema: [
    { t: 'choice', q: 'The film was very funny. I felt ___ .', img: '😂', o: ['happy', 'sad', 'angry', 'scared'], a: 'happy' },
    { t: 'choice', q: 'There was a big monster! I was ___ .', img: '👹', o: ['scared', 'bored', 'happy', 'hungry'], a: 'scared' },
    { t: 'choice', q: 'The dog died in the film. I was ___ .', img: '🐶', o: ['sad', 'excited', 'funny', 'surprised'], a: 'sad' },
    { t: 'dialog', lines: [['🧑‍💼', 'Seller', 'Hello! What do you want?'], ['🙂', 'You', 'Two ___ for "Space Cats", please.']], q: 'Boşluğa ne gelir?', img: '🎟️', o: ['tickets', 'apples', 'doctors'], a: 'tickets' },
    { t: 'dialog', lines: [['🧑', 'Friend', 'Do you want ___ ?'], ['🙂', 'You', 'Yes, please! I love it with salt.']], q: 'Sinemada yenen şey?', img: '🍿', o: ['popcorn', 'soup', 'medicine'], a: 'popcorn' },
    { t: 'order', q: 'Kelimeleri sıraya koy.', a: 'My favourite film is a cartoon', punct: '.' },
    { t: 'choice', q: 'A film with aliens and rockets is ___ .', img: '🚀', o: ['science fiction', 'comedy', 'horror', 'cartoon'], a: 'science fiction' }
  ],
  restaurant: [
    { t: 'dialog', lines: [['🤵', 'Waiter', 'Good evening! Are you ready to order?'], ['🙂', 'You', 'Yes. ___ like a pizza, please.']], q: 'Boşluğa ne gelir?', o: ["I'd", 'I am', 'You'], a: "I'd" },
    { t: 'dialog', lines: [['🤵', 'Waiter', 'What would you like to ___ ?'], ['🙂', 'You', 'Orange juice, please.']], q: 'Boşluğa ne gelir?', img: '🧃', o: ['drink', 'eat', 'sleep'], a: 'drink' },
    { t: 'dialog', lines: [['🤵', 'Waiter', 'Here is the ___ .'], ['🙂', 'You', 'Thank you. Let me see the food.']], q: 'Yemek listesine ne denir?', img: '📜', input: true, a: ['menu'] },
    { t: 'dialog', lines: [['🙂', 'You', 'Can I have the ___ , please?'], ['🤵', 'Waiter', 'Sure. It is 20 dollars.']], q: 'Hesabı istiyorsun.', img: '🧾', o: ['bill', 'bed', 'ball'], a: 'bill' },
    { t: 'dialog', lines: [['🤵', 'Waiter', 'Would you like a dessert?'], ['🙂', 'You', 'Yes, ___ ice cream, please.']], q: 'Boşluğa ne gelir?', img: '🍨', o: ['some', 'many', 'a'], a: 'some' },
    { t: 'dialog', lines: [['🤵', 'Waiter', 'Is everything OK?'], ['😋', 'You', 'Yes! It is ___ !']], q: 'Yemek çok lezzetli.', o: ['delicious', 'scared', 'tired'], a: 'delicious' },
    { t: 'dialog', lines: [['🤵', 'Waiter', 'Hello! A table for how many?'], ['🙂', 'You', 'A table for ___ , please.']], q: 'Üç kişisiniz. (3) — Yaz.', input: true, a: ['three'] },
    { t: 'dialog', lines: [['🤵', 'Waiter', 'Anything to drink?'], ['🙂', 'You', 'A glass of ___ , please.']], q: 'Bir bardak su istiyorsun. Yaz.', img: '💧', input: true, a: ['water'] },
    { t: 'order', q: 'Siparişini sıraya koy.', a: 'I would like a hamburger please', punct: '.' },
    { t: 'order', q: 'Garsonun sorusunu sıraya koy.', a: 'What would you like to eat', punct: '?' },
    { t: 'dialog', lines: [['🤵', 'Waiter', 'Chicken or fish?'], ['🙂', 'You', '___ , please. I love chicken!']], q: 'Boşluğu yaz.', img: '🍗', input: true, a: ['chicken'] }
  ]
};

/* ---------- 2) ESCAPE THE ROOM ---------- */
DATA.rooms = [
  {
    name: 'The Blue Bedroom', wall: 0x6f9fe0,
    letter: {
      text: 'Dear friend,\nMy name is Tom. I am eleven years old.\nI live in London with my family.\nI have a little dog. His name is Max.\nMax loves the park. We go there every Sunday.\nLove,\nTom',
      q: "What is the dog's name?", o: ['Max', 'Tom', 'London', 'Sunday'], a: 'Max'
    },
    hidden: { lines: 'Sun is yellow.\nTrees are green.\nApples are red.\nRoses are pink.', a: 'star', hint: 'Her satırın İLK harfini birleştir!' },
    fix: { sentence: 'She have a red bike.', wrong: 'have', a: ['has'] },
    riddle: { q: 'I have keys, but I can\'t open doors. What am I?', o: ['a piano', 'a car', 'a teacher', 'a cat'], a: 'a piano', img: '🎹❓' }
  },
  {
    name: 'The Old Library', wall: 0xc08a5a,
    letter: {
      text: 'Hello!\nI am Emma. I am from Canada.\nMy favourite colour is purple.\nI can play the guitar, but I can\'t swim.\nI want to be a doctor.\nSee you,\nEmma',
      q: 'What can Emma do?', o: ['play the guitar', 'swim', 'fly', 'drive a bus'], a: 'play the guitar'
    },
    hidden: { lines: 'Bananas are yellow.\nOwls can fly.\nOranges are sweet.\nKittens are cute.', a: 'book', hint: 'Her satırın İLK harfini birleştir!' },
    fix: { sentence: 'I goes to school by bus.', wrong: 'goes', a: ['go'] },
    riddle: { q: 'I have hands, but I can\'t clap. What am I?', o: ['a clock', 'a dog', 'a chair', 'a tree'], a: 'a clock', img: '👐❓' }
  },
  {
    name: 'The Space Lab', wall: 0x4b4f7a,
    letter: {
      text: 'Hi astronaut!\nI am Leo, the robot.\nI live on the Moon. It is very cold here.\nI like stars and planets.\nThe password for my computer is on the wall.\nBye bye,\nLeo',
      q: 'Where does Leo live?', o: ['on the Moon', 'in London', 'on Mars', 'in a school'], a: 'on the Moon'
    },
    hidden: { lines: 'Mars is red.\nOceans are blue.\nOranges are round.\nNight is dark.', a: 'moon', hint: 'Her satırın İLK harfini birleştir!' },
    fix: { sentence: 'There are a cat on the sofa.', wrong: 'are', a: ['is'] },
    riddle: { q: 'What has to be broken before you can use it?', o: ['an egg', 'a pen', 'a book', 'a ball'], a: 'an egg', img: '🔨❓' }
  },
  {
    name: 'The Pirate Ship', wall: 0x7a5a3a,
    letter: {
      text: 'Ahoy!\nI am Captain Red. I have a big ship.\nMy parrot is green and he can talk.\nWe eat fish every day.\nThe treasure is under the bed!\nCaptain Red',
      q: 'What colour is the parrot?', o: ['green', 'red', 'blue', 'black'], a: 'green'
    },
    hidden: { lines: 'Ships are big.\nHats are black.\nIslands are hot.\nPirates are funny.', a: 'ship', hint: 'Her satırın İLK harfini birleştir!' },
    fix: { sentence: 'They is my best friends.', wrong: 'is', a: ['are'] },
    riddle: { q: 'The more you take, the more you leave behind. What am I?', o: ['footsteps', 'apples', 'money', 'water'], a: 'footsteps', img: '👣❓' }
  }
];

/* ---------- 3) WORD BATTLE — cümle tamamlama ---------- */
DATA.sentences = [
  { q: 'I ___ a student.', o: ['am', 'is', 'are'], a: 'am' },
  { q: 'She ___ two brothers.', o: ['has', 'have', 'is'], a: 'has' },
  { q: 'We ___ football every day.', o: ['play', 'plays', 'playing'], a: 'play' },
  { q: 'The cat is ___ the box.', img: '🐱📦', o: ['in', 'at', 'of'], a: 'in' },
  { q: 'I can ___ a bike.', img: '🚲', o: ['ride', 'eat', 'read'], a: 'ride' },
  { q: 'Fish can ___ .', img: '🐟', o: ['swim', 'fly', 'run'], a: 'swim' },
  { q: 'It is cold. Wear your ___ .', img: '🧥', o: ['coat', 'cake', 'cat'], a: 'coat' },
  { q: 'My mother ___ a teacher.', o: ['is', 'am', 'are'], a: 'is' },
  { q: 'There ___ three apples.', img: '🍎🍎🍎', o: ['are', 'is', 'am'], a: 'are' },
  { q: 'He gets up ___ seven o\'clock.', img: '⏰', o: ['at', 'in', 'on'], a: 'at' },
  { q: 'I brush my ___ every morning.', img: '🪥', o: ['teeth', 'shoes', 'books'], a: 'teeth' },
  { q: 'Birds can ___ .', img: '🐦', o: ['fly', 'swim', 'drive'], a: 'fly' },
  { q: 'I am hungry. I want to ___ .', img: '🍽️', o: ['eat', 'sleep', 'jump'], a: 'eat' },
  { q: 'Today is Monday. Tomorrow is ___ .', o: ['Tuesday', 'Sunday', 'Friday'], a: 'Tuesday' },
  { q: '___ is your name?', o: ['What', 'Where', 'When'], a: 'What' },
  { q: '___ are you from? — I am from Turkey.', o: ['Where', 'What', 'Who'], a: 'Where' }
];
DATA.orderSentences = [
  { a: 'I like apples', punct: '.' },
  { a: 'She can play the piano', punct: '.' },
  { a: 'What is your name', punct: '?' },
  { a: 'My dog is very big', punct: '.' },
  { a: 'We go to school by bus', punct: '.' },
  { a: 'Where are you from', punct: '?' },
  { a: 'I have a red bike', punct: '.' },
  { a: 'The sun is hot today', punct: '.' },
  { a: 'Can you swim', punct: '?' },
  { a: 'He is my best friend', punct: '.' }
];
DATA.battleWords = [
  { en: 'dog', tr: 'köpek', e: '🐶' }, { en: 'cat', tr: 'kedi', e: '🐱' }, { en: 'bird', tr: 'kuş', e: '🐦' },
  { en: 'horse', tr: 'at', e: '🐴' }, { en: 'lion', tr: 'aslan', e: '🦁' }, { en: 'elephant', tr: 'fil', e: '🐘' },
  { en: 'house', tr: 'ev', e: '🏠' }, { en: 'car', tr: 'araba', e: '🚗' }, { en: 'bus', tr: 'otobüs', e: '🚌' },
  { en: 'book', tr: 'kitap', e: '📕' }, { en: 'pencil', tr: 'kurşun kalem', e: '✏️' }, { en: 'school', tr: 'okul', e: '🏫' },
  { en: 'sun', tr: 'güneş', e: '☀️' }, { en: 'moon', tr: 'ay', e: '🌙' }, { en: 'star', tr: 'yıldız', e: '⭐' },
  { en: 'tree', tr: 'ağaç', e: '🌳' }, { en: 'flower', tr: 'çiçek', e: '🌸' }, { en: 'rain', tr: 'yağmur', e: '🌧️' },
  { en: 'ball', tr: 'top', e: '⚽' }, { en: 'clock', tr: 'saat', e: '🕒' }, { en: 'key', tr: 'anahtar', e: '🔑' },
  { en: 'phone', tr: 'telefon', e: '📱' }, { en: 'shoe', tr: 'ayakkabı', e: '👟' }, { en: 'rocket', tr: 'roket', e: '🚀' }
];

/* ---------- 4) AROUND THE WORLD ---------- */
DATA.home = { id: 'turkey', name: 'Turkey', city: 'Istanbul', lat: 41.0, lon: 29.0 };
DATA.countries = [
  {
    id: 'uk', name: 'the United Kingdom', short: 'UK', city: 'London', lat: 51.5, lon: -0.1,
    hello: 'Hello!', helloNote: 'İngilizce: Hello!', dish: 'fish and chips', dishE: '🐟🍟', landmark: 'Big Ben', landmarkE: '🕰️',
    intro: 'Welcome to London! Here you can see Big Ben, red buses and the Queen\'s palace. People love tea!',
    words: [
      { en: 'tea', tr: 'çay', e: '🍵' }, { en: 'umbrella', tr: 'şemsiye', e: '☂️' }, { en: 'rain', tr: 'yağmur', e: '🌧️' },
      { en: 'castle', tr: 'kale / şato', e: '🏰' }, { en: 'king', tr: 'kral', e: '🤴' }, { en: 'bus', tr: 'otobüs', e: '🚌' }
    ],
    facts: [
      { q: 'What is Big Ben?', o: ['a famous clock', 'a big dog', 'a pizza'], a: 'a famous clock', img: '🕰️' },
      { q: 'What colour are the famous London buses?', o: ['red', 'green', 'purple'], a: 'red', img: '🚌' },
      { q: 'People in the UK often drink tea with ___ .', o: ['milk', 'salt', 'ketchup'], a: 'milk', img: '🍵' }
    ]
  },
  {
    id: 'france', name: 'France', short: 'France', city: 'Paris', lat: 48.9, lon: 2.35,
    hello: 'Bonjour!', helloNote: 'Fransızca "Merhaba"', dish: 'croissants', dishE: '🥐', landmark: 'the Eiffel Tower', landmarkE: '🗼',
    intro: 'Welcome to Paris! Look at the Eiffel Tower. French people say "Bonjour" and they love bread and cheese.',
    words: [
      { en: 'tower', tr: 'kule', e: '🗼' }, { en: 'cheese', tr: 'peynir', e: '🧀' }, { en: 'painting', tr: 'tablo / resim', e: '🖼️' },
      { en: 'bread', tr: 'ekmek', e: '🥖' }, { en: 'artist', tr: 'sanatçı', e: '🧑‍🎨' }, { en: 'river', tr: 'nehir', e: '🏞️' }
    ],
    facts: [
      { q: 'How do French people say "Hello"?', o: ['Bonjour', 'Ciao', 'Konnichiwa'], a: 'Bonjour' },
      { q: 'What is the capital city of France?', o: ['Paris', 'Rome', 'Tokyo'], a: 'Paris' },
      { q: 'The Eiffel Tower is made of ___ .', o: ['iron', 'chocolate', 'paper'], a: 'iron', img: '🗼' }
    ]
  },
  {
    id: 'italy', name: 'Italy', short: 'Italy', city: 'Rome', lat: 41.9, lon: 12.5,
    hello: 'Ciao!', helloNote: 'İtalyanca "Merhaba"', dish: 'pizza', dishE: '🍕', landmark: 'the Colosseum', landmarkE: '🏟️',
    intro: 'Welcome to Rome! The Colosseum is very old. Italians love pizza, pasta and ice cream (gelato).',
    words: [
      { en: 'pizza', tr: 'pizza', e: '🍕' }, { en: 'pasta', tr: 'makarna', e: '🍝' }, { en: 'ice cream', tr: 'dondurma', e: '🍨', alt: ['icecream'] },
      { en: 'tomato', tr: 'domates', e: '🍅' }, { en: 'boat', tr: 'kayık / tekne', e: '🛶' }, { en: 'old', tr: 'eski / yaşlı', e: '🏛️' }
    ],
    facts: [
      { q: 'Which food comes from Italy?', o: ['pizza', 'sushi', 'hamburger'], a: 'pizza', img: '🍕' },
      { q: 'How do Italians say "Hello"?', o: ['Ciao', 'Bonjour', 'Hola'], a: 'Ciao' },
      { q: 'The map of Italy looks like a ___ .', o: ['boot', 'cat', 'star'], a: 'boot', img: '👢' }
    ]
  },
  {
    id: 'japan', name: 'Japan', short: 'Japan', city: 'Tokyo', lat: 35.7, lon: 139.7,
    hello: 'Konnichiwa!', helloNote: 'Japonca "Merhaba"', dish: 'sushi', dishE: '🍣', landmark: 'Mount Fuji', landmarkE: '🗻',
    intro: 'Welcome to Tokyo! Japan has very fast trains, cherry blossoms and Mount Fuji. People bow to say hello.',
    words: [
      { en: 'train', tr: 'tren', e: '🚄' }, { en: 'rice', tr: 'pirinç / pilav', e: '🍚' }, { en: 'mountain', tr: 'dağ', e: '🗻' },
      { en: 'robot', tr: 'robot', e: '🤖' }, { en: 'chopsticks', tr: 'yemek çubukları', e: '🥢' }, { en: 'blossom', tr: 'çiçek (ağaç çiçeği)', e: '🌸' }
    ],
    facts: [
      { q: 'People in Japan eat with ___ .', o: ['chopsticks', 'their feet', 'a hammer'], a: 'chopsticks', img: '🥢' },
      { q: 'What is sushi?', o: ['rice and fish', 'a car', 'a song'], a: 'rice and fish', img: '🍣' },
      { q: 'In Japan, people ___ to say hello.', o: ['bow', 'jump', 'sing'], a: 'bow', img: '🙇' }
    ]
  },
  {
    id: 'usa', name: 'the USA', short: 'USA', city: 'New York', lat: 40.7, lon: -74.0,
    hello: 'Hi!', helloNote: 'İngilizce: Hi!', dish: 'a hamburger', dishE: '🍔', landmark: 'the Statue of Liberty', landmarkE: '🗽',
    intro: 'Welcome to New York! There are very tall buildings (skyscrapers), yellow taxis and the Statue of Liberty.',
    words: [
      { en: 'taxi', tr: 'taksi', e: '🚕' }, { en: 'skyscraper', tr: 'gökdelen', e: '🏙️' }, { en: 'statue', tr: 'heykel', e: '🗽' },
      { en: 'hamburger', tr: 'hamburger', e: '🍔', alt: ['burger'] }, { en: 'basketball', tr: 'basketbol', e: '🏀' }, { en: 'city', tr: 'şehir', e: '🌆' }
    ],
    facts: [
      { q: 'What colour are New York taxis?', o: ['yellow', 'pink', 'white'], a: 'yellow', img: '🚕' },
      { q: 'A very, very tall building is a ___ .', o: ['skyscraper', 'tent', 'boat'], a: 'skyscraper', img: '🏙️' },
      { q: 'The Statue of Liberty is ___ .', o: ['green', 'red', 'orange'], a: 'green', img: '🗽' }
    ]
  },
  {
    id: 'egypt', name: 'Egypt', short: 'Egypt', city: 'Cairo', lat: 30.0, lon: 31.2,
    hello: 'Marhaba!', helloNote: 'Arapça "Merhaba"', dish: 'falafel', dishE: '🧆', landmark: 'the Pyramids', landmarkE: '🔺',
    intro: 'Welcome to Cairo! Egypt has the Pyramids, camels, a big desert and the long Nile River.',
    words: [
      { en: 'pyramid', tr: 'piramit', e: '🔺' }, { en: 'camel', tr: 'deve', e: '🐪' }, { en: 'desert', tr: 'çöl', e: '🏜️' },
      { en: 'hot', tr: 'sıcak', e: '🥵' }, { en: 'sand', tr: 'kum', e: '🏖️' }, { en: 'cat', tr: 'kedi', e: '🐈' }
    ],
    facts: [
      { q: 'What is the long river in Egypt?', o: ['the Nile', 'the Thames', 'the Seine'], a: 'the Nile', img: '🏞️' },
      { q: 'Egypt is famous for the ___ .', o: ['Pyramids', 'Eiffel Tower', 'snow'], a: 'Pyramids', img: '🔺' },
      { q: 'Which animal can walk in the desert for many days?', o: ['camel', 'penguin', 'fish'], a: 'camel', img: '🐪' }
    ]
  },
  {
    id: 'brazil', name: 'Brazil', short: 'Brazil', city: 'Rio de Janeiro', lat: -22.9, lon: -43.2,
    hello: 'Olá!', helloNote: 'Portekizce "Merhaba"', dish: 'rice and beans', dishE: '🍛', landmark: 'the Amazon rainforest', landmarkE: '🌴',
    intro: 'Welcome to Rio! Brazil has the Amazon rainforest, beautiful beaches, parrots and the best football players!',
    words: [
      { en: 'football', tr: 'futbol', e: '⚽' }, { en: 'beach', tr: 'plaj', e: '🏖️' }, { en: 'parrot', tr: 'papağan', e: '🦜' },
      { en: 'forest', tr: 'orman', e: '🌳' }, { en: 'monkey', tr: 'maymun', e: '🐒' }, { en: 'dance', tr: 'dans', e: '💃' }
    ],
    facts: [
      { q: 'Which sport is very popular in Brazil?', o: ['football', 'ice hockey', 'skiing'], a: 'football', img: '⚽' },
      { q: 'The Amazon is a big ___ .', o: ['rainforest', 'desert', 'city'], a: 'rainforest', img: '🌴' },
      { q: 'Which colourful bird lives in Brazil?', o: ['parrot', 'penguin', 'owl'], a: 'parrot', img: '🦜' }
    ]
  }
];
