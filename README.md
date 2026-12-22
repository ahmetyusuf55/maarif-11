# 11. Sınıf Maarif Akademi — Sayısal Eğitim Platformu

Bu depo, **11. Sınıf Türkiye Yüzyılı Maarif Modeli** Sayısal çekirdek programındaki **Matematik, Fizik, Kimya ve Biyoloji** derslerini kapsayan, tarayıcıda çalışan interaktif bir eğitim platformudur. Öğrenci; konu anlatımlarını okur, formül ve tabloları inceler, etkileşimli simülasyonlarla deney yapar, konu ve ünite testleri çözer ve kelime oyunu ile kavram eşleştirme oyunlarıyla pekiştirme yapar. İlerlemesi tarayıcıda (localStorage) tutulur.

> **Not:** Bu README, depo kaynak kodu okunarak hazırlanmıştır (statik inceleme). Uygulama çalıştırılmamış ve testler koşturulmamıştır. Depoda bir `README` bulunmadığı için bu belge sıfırdan yazılmıştır.

---

## İçindekiler

1. [Genel Bakış](#genel-bakış)
2. [Teknoloji Yığını](#teknoloji-yığını)
3. [Kapsam: Hangi Dersler ve Üniteler](#kapsam-hangi-dersler-ve-üniteler)
4. [Nasıl Çalışır?](#nasıl-çalışır)
5. [Dizin Yapısı](#dizin-yapısı)
6. [Kurulum ve Çalıştırma](#kurulum-ve-çalıştırma)
7. [Ortam Değişkenleri](#ortam-değişkenleri)
8. [Testler ve Kalite Kontrolü](#testler-ve-kalite-kontrolü)
9. [Gözlemler ve Bilinen Eksikler](#gözlemler-ve-bilinen-eksikler)

---

## Genel Bakış

Uygulama tek sayfalık bir React uygulaması (SPA) olarak tasarlanmıştır. Kullanıcı şu akışta ilerler:

- **Ana sayfa (`/`)**: Dersler arasında ilerleme özeti, önerilen sonraki konu ve seri (streak) bilgisi.
- **Ders sayfası (`/ders/:subjectId`)**: Dersin üniteleri ve konuları.
- **Konu sayfası (`/ders/:subjectId/unite/:unitId/konu/:topicId`)**: Konu içeriği (metin, formül, tablo, not, görsel, simülasyon) ve konu sonu mini testi.
- **Ünite testi (`/ders/:subjectId/unite/:unitId/test`)**: Ünite bazlı sınav.
- **Parolla (`/ders/:subjectId/unite/:unitId/parolla`)**: Harf bazlı kelime bulmaca oyunu.

Tüm içerik **kod içinde TypeScript veri dosyaları** olarak tutulur; ayrı bir backend veya veritabanı yoktur.

## Teknoloji Yığını

| Alan | Kullanılan araç |
|---|---|
| UI | React 19, React Router 7 |
| Derleme / geliştirme sunucusu | Vite 8, `@vitejs/plugin-react` |
| Stil | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Matematiksel gösterim | KaTeX (`katex`, `@types/katex`) |
| Animasyon | `motion` |
| İkonlar | `lucide-react` |
| Dil | TypeScript (`typescript` ^7), `tsconfig` ile `jsx: react-jsx` |
| Paket yöneticisi | Bun (`bun.lock` mevcut) |
| Yazı tipleri | Google Fonts: IBM Plex Mono, Plus Jakarta Sans (`index.html`) |

Ayrıca `express`, `dotenv`, `tsx` ve `@google/genai` bağımlılıkları `package.json` içinde tanımlıdır. Ancak `src/` altında `@google/genai`'ye ya da bir Express sunucusuna yapılan bir referans **bulunmamıştır**; bu bağımlılıklar şu an kullanılmıyor görünmektedir (bkz. [Gözlemler](#gözlemler-ve-bilinen-eksikler)).

## Kapsam: Hangi Dersler ve Üniteler

Müfredat `CURRICULUM_CATALOG` içinde (`src/app/data/curriculum.registry.ts`) `schemaVersion: 1.0.0`, `grade: 11` olarak tanımlanır ve dört ders içerir:

| Ders | Tema / Ünite | Başlıklar (kaynak dosyadaki isimlendirmeye göre) |
|---|---|---|
| **Matematik** | 5 bölüm | 1. Tema: İstatistiksel Araştırma Süreci · 2. Tema: Geometrik Şekiller · 3. Tema (1/2/3): Trigonometrik, Üstel-Logaritmik ve Bileşke Fonksiyonlar |
| **Fizik** | 3 ünite | 1. Kuvvet ve Hareket · 2. Elektrik ve Manyetizma · 3. Optik |
| **Kimya** | 3 tema | 1. Etkileşim · 2. Çeşitlilik · 3. Sürdürülebilirlik |
| **Biyoloji** | 2 tema | 1. Tepki · 2. Homeostazi |

Matematikte üçüncü temanın üç ayrı kayıtla (3. Tema (1), (2), (3)) ve numaralandırmanın tekrar eden biçimde tanımlandığı görülmektedir. Bu, kaynaktaki bir isimlendirme tutarsızlığı olarak not edilmelidir.

Her ünite, konulara (`topics`) ve her konu da içerik bloklarına ayrılır. Her konunun bir `estimatedMinutes` ve `quizCount` değeri vardır; bu değerler ana sayfadaki ilerleme ve öneri hesaplamasında kullanılır.

## Nasıl Çalışır?

### 1. Veri modeli

`src/app/core/models/curriculum.models.ts` dosyası ana tipleri tanımlar:

- **`Subject` → `Unit` → `Topic`** hiyerarşisi.
- **İçerik blokları (`ContentBlock`)**: `text`, `formula` (LaTeX), `note` (info/warning/tip), `table`, `visual` (SVG), `simulation`.
- **Sorular (`QuizQuestion`)**: beş seçenekli (`options` 5 elemanlı tuple), tek doğru cevap (`correctIndex` 0–4), adım adım çözüm (`solutionSteps`), zorluk seviyesi (`temel` / `orta` / `ileri`) ve isteğe bağlı konu etiketi.
- **Simülasyon belirtimi (`SimulationSpec`)**: kimlik, başlık, motor (`svg` veya `canvas`), kontroller, görsel tarifi ve mini görev.
- **Parolla öğesi (`ParollaItem`)**: harf, soru, kabul edilen cevaplar, açıklama.

Her ders ayrıca bir **Maarif pedagojik yaklaşımı** (`MaarifApproach`, `MaarifPedagogy`) bilgisi taşır: köprü sorusu, beceri odağı ve ders akışı. Bu bilgiler "Türkiye Yüzyılı Maarif Modeli"nin beceri temelli yaklaşımını yansıtacak şekilde yapılandırılmıştır.

### 2. Yönlendirme ve sayfalar

`src/App.tsx` içinde `BrowserRouter` ile rotalar tanımlanmıştır. Sayfa bileşenleri `React.lazy` ile **tembel yüklenir** (code splitting), böylece ilk yükleme hafifler. Bilinmeyen bütün adresler ana sayfaya yönlendirilir.

### 3. Konu içeriği ve testler

- `TopicViewerComponent` konu içeriğini içerik bloklarına göre çizer (`ContentBlockRenderer`, `FormulaRenderer`, `TopicBlockCard`).
- `TopicQuizPanel` konu sonunda mini test sunar.
- `quiz-engine` modülü soruları yönetir ve sonucu hesaplar; sonuç kaydı `QuizAttemptRecord` ile tutulur (en iyi skor, son skor, yanlış/boş sayısı, zayıf alt konular, süre, mod: `topic-quiz` veya `unit-exam`).

### 4. Simülasyonlar

Simülasyonlar uygulamanın en büyük parçasıdır (`src/app/features/simulations/`):

- `simulation-registry.ts` içinde **50 simülasyon** kaydı bulunur. Her kayıt `React.lazy` ile yüklenir; böylece kullanılmayan simülasyonlar sayfa yüklemesini etkilemez.
- Dersler bazında ayrılmış bileşenler vardır: matematik (~8), fizik (~12), kimya (~12), biyoloji (~11). Bunlara ek olarak bir `demo-trigo-circle` bileşeni de vardır.
- Her simülasyonun iş mantığı, UI'dan ayrı `*-math.ts` dosyalarında tutulur (ör. `tepki-math.ts`, `fizik-u1-u2-math.ts`, `kimya-t2-math.ts`). Bu sayede hesaplar birim testleriyle doğrulanabilir.
- `simulation-host.component.tsx` ortak sarmalayıcıdır.

Örnek simülasyon konuları:
- **Fizik:** serbest düşme, iki boyutta hareket, Newton'ın yasaları, sürtünme, limit hız, çembersel hareket, elektrik alan / Faraday, manyetik motor, indüksiyon, transformatör, aynalar, kırılma / fiber optik, prizma ve mercek.
- **Kimya:** kalorimetre, bağ enerjisi / entalpi, çarpışma teorisi, katalizör ve hız, dinamik denge, Le Chatelier, asit-baz pH, titrasyon, ortak iyon etkisi, yeşil hidrojen, nano ölçek, mikroplastik.
- **Biyoloji:** bitki tropizması, nöron ve duyu, refleks yayı, sarkomer ve eklem, bağışıklık ve alerji, termostat geri beslemesi, endokrin denge, Starling yasası, solunum ve pH, nefron, sistem orkestrasyonu.
- **Matematik:** serpme diyagramı ve korelasyon, dörtgen alanı, özel dörtgen ağacı, çokgen üçgenleme, birim çember ve dalga, trigonometrik denklemler, üstel laboratuvar, logaritma aynası, logaritmik eşitsizlik, bileşke makinesi.

### 5. Oyunlar

- **Parolla** (`parolla-game.component.tsx`): Türkçe alfabe harflerine göre verilen kelimeleri bulma oyunu. Türkçe büyük/küçük harf ve nokta kuralları `core/utils/turkish.ts` içinde ele alınır ve test edilir.
- **Kavram eşleştirme** (`concept-match-game.component.tsx`): eşleştirme ve doğru/yanlış modları, kombo puanı ve doğruluk yüzdesi.

### 6. İlerleme takibi

`src/app/core/services/progress.service.ts` tüm ilerlemeyi tek bir `UserProgressState` nesnesinde tutar:

- Tamamlanan konular (`completedTopicIds`)
- Test sonuçları (`quizResults`)
- Parolla kayıtları (`parollaRecords`)
- Seri bilgisi (`streak`: güncel ve en uzun gün sayısı)
- Tema (açık / koyu) ve son ziyaret edilen konu

Bu durum `window.localStorage` içine JSON olarak yazılır. Sinyaller (`core/services/signals.ts`) ile bileşenler değişikliklere tepki verir. Veriler yalnızca bu tarayıcıda kalır; cihazlar arası senkronizasyon yoktur.

## Dizin Yapısı

```
maarif-11/
├── index.html              # Giriş HTML'i, Google Fonts bağlantıları
├── metadata.json           # Uygulama adı ve açıklaması (11. Sınıf Maarif Akademi)
├── package.json            # Scriptler ve bağımlılıklar
├── vite.config.ts          # Vite + Tailwind + React eklentileri, '@' takma adı
├── tsconfig.json           # TypeScript ayarları
├── .env.example            # GEMINI_API_KEY ve APP_URL şablonu
├── public/assets/aistudio/ # Bir JSON içerik kopyası (bkz. Gözlemler)
└── src/
    ├── main.tsx            # React kök noktası
    ├── App.tsx             # Rotalar (lazy yükleme)
    ├── index.css           # Global stiller
    ├── app/
    │   ├── core/           # Modeller, servisler (ilerleme, sinyal), Türkçe yardımcıları
    │   ├── data/           # Müfredat verisi ve registry
    │   │   ├── matematik/ fizik/ kimya/ biyoloji/   # Her ders için *.data.ts ve *.ek.data.ts
    │   │   ├── curriculum.registry.ts               # Tüm dersleri birleştirir
    │   │   └── *.test.ts                            # Veri bütünlüğü testleri
    │   ├── features/
    │   │   ├── dashboard/       # Ana sayfa
    │   │   ├── subject/         # Ders sayfası
    │   │   ├── topic/ topic-viewer/  # Konu görüntüleme ve konu testi
    │   │   ├── quiz/            # Test motoru ve örnek soru bankası
    │   │   ├── games/           # Parolla ve kavram eşleştirme
    │   │   ├── assessment/      # Ünite testi ve Parolla sayfaları
    │   │   └── simulations/     # Simülasyon kayıt defteri, host ve tüm simülasyonlar
    │   └── shared/components/   # Header, Sidebar, Breadcrumb, FormulaRenderer, vb.
```

## Kurulum ve Çalıştırma

Depoda `bun.lock` bulunduğu için **Bun** önerilir. npm de kullanılabilir (`package-lock.json` yoktur; npm kurulumu yeni bir kilit dosyası oluşturur).

```bash
# 1) Depoyu klonlayın
git clone https://github.com/ahmetyusuf55/maarif-11
cd maarif-11

# 2) Bağımlılıkları kurun
bun install            # veya: npm install

# 3) Geliştirme sunucusunu başlatın (http://localhost:3000)
bun run dev            # veya: npm run dev

# 4) Üretim derlemesi (dist/ klasörü oluşturur)
bun run build

# 5) Derlenmiş çıktıyı yerelde önizleyin
bun run preview
```

`package.json` içindeki diğer scriptler:

| Script | Ne yapar |
|---|---|
| `dev` | Vite geliştirme sunucusu, port 3000, `0.0.0.0` üzerinde dinler |
| `build` | Vite üretim derlemesi |
| `preview` | Derlenmiş uygulamayı yerelde açar |
| `lint` | `tsc --noEmit` ile tip denetimi |
| `clean` | `dist` ve `server.js` dosyalarını siler |

**Not:** Derleme sırasında `vite.config.ts` içindeki özel eklenti, `src/assets` klasörünü `dist/` içine kopyalar. Bu klasör depoda mevcut değildir; eklenti bu durumda hata vermeden atlanır.

## Ortam Değişkenleri

`.env.example` iki değişken tanımlar:

| Değişken | Açıklama |
|---|---|
| `GEMINI_API_KEY` | Gemini API anahtarı. Metinde "gerekli" denmesine rağmen kaynak kodda bu değişkeni okuyan bir yer **bulunmamıştır**. |
| `APP_URL` | Uygulamanın barındırıldığı adres. Yine kaynak kodda kullanımı bulunmamaktadır. |

Bu değişkenler AI Studio ortamı için hazırlanmış görünmektedir. Yerel çalışma için `.env` dosyası oluşturmak zorunlu değildir. `.gitignore` dosyası `.env*` desenini dışarıda tutar; yalnızca `.env.example` takip edilir.

## Testler ve Kalite Kontrolü

Depoda **17 test dosyası** (`*.test.ts`) bulunur. Kapsadıkları alanlar:

- Müfredat verisinin bütünlüğü (`curriculum-index.test.ts`, `sayisal-paket.test.ts`, ders bazlı `*.test.ts` dosyaları)
- Simülasyon matematiği (`tepki-math`, `homeostazi-math`, `fizik-*-math`, `kimya-math`, `trigo-math`, `istatistik-math` vb.)
- Quiz motoru (`quiz-engine.test.ts`)
- Oyun mantığı (`games.test.ts`)
- Türkçe harf işlemleri (`turkish.test.ts`)
- İlerleme servisi (`progress.service.test.ts`)

`package.json` içinde test scripti **tanımlı değildir**. Testleri çalıştırmak için dosyaları `bun test` gibi bir test koşucusuyla ya da `tsx` ile çalıştırmak gerekir. Bu README'nin hazırlanması sırasında testler çalıştırılmamıştır.

Tip denetimi için:

```bash
bun run lint
```

## Gözlemler ve Bilinen Eksikler

Aşağıdakiler kaynak kodun okunmasıyla tespit edilmiştir:

1. **README ve lisans yok.** Depoda ne `README` ne de `LICENSE` dosyası bulunuyordu. Kullanım ve yeniden dağıtım koşulları belirsizdir.
2. **Kullanılmayan bağımlılıklar.** `@google/genai`, `express`, `dotenv` ve `tsx` `package.json` içinde yer alıyor ancak `src/` içinde karşılığı yok. `clean` scripti de var olmayan bir `server.js` dosyasını siliyor. Bu, AI Studio'dan taşınmış bir şablon kalıntısı gibi duruyor.
3. **Paket adı şablondan kalmış.** `package.json` içinde `name` alanı `react-example`, sürüm `0.0.0`. Uygulama adı yalnızca `metadata.json` ve `index.html` içinde "11. Sınıf Maarif Akademi" olarak geçiyor.
4. **Ortam değişkenleri uygulamada kullanılmıyor.** `GEMINI_API_KEY` ve `APP_URL` şablonda yer alıyor ancak kodda okunmuyor. Yapay zekâ özellikleri henüz bağlanmamış olabilir.
5. **Stray dosya.** `public/assets/aistudio/Paste_December_06__2026_-_11_13PM_e4222e6d` adlı, uzantısız bir JSON kopyası içerik olarak müfredat verisini tekrarlıyor. Kodda bu dosyaya bir referans bulunmadığı için silinmesi güvenli görünüyor; ancak bu, yazarın niyetini doğrulamadan verilmiş bir öneridir.
6. **Örnek soru bankaları.** `sample-quiz-bank.ts` ve `sample-game-bank.ts` adlarından da anlaşılacağı gibi testler ve oyunlar büyük ölçüde örnek veriyle çalışıyor. Tüm konuların tam soru kapsamı, bu yapı içinde ayrıca ele alınmalıdır.
7. **İsimlendirme tutarsızlığı.** Matematik müfredatında üçüncü tema üç ayrı kayıt olarak `3. Tema (1)`, `(2)`, `(3)` biçiminde tanımlanmış; diğer derslerde ise ünite/tema numaralandırması farklı kullanılmıştır.
8. **Yalnızca tarayıcı tabanlı ilerleme.** İlerleme localStorage'da tutulduğu için kullanıcı tarayıcı verisini temizlerse ilerlemesini kaybeder ve cihazlar arasında senkronizasyon yoktur.
9. **Erişilebilirlik ve duyarlılık.** Kaynakta sınıf adları ve `aria-label` kullanımı görülüyor (ör. ders ilerlemesi), ancak kapsamlı bir erişilebilirlik denetimi yapılmamıştır.

---

### Özet

Bu depo, 11. sınıf Sayısal müfredatını dört ders ve 13 üst birim üzerinden, **50 etkileşimli simülasyon**, konu ve ünite testleri ile iki oyun modunu bir araya getiren, tamamen istemci tarafında çalışan bir React + Vite uygulamasıdır. Mimari temiz ve modüler: veri, mantık (`*-math.ts`) ve arayüz ayrı tutulmuş; ağır simülasyonlar tembel yüklenmektedir. Buna karşılık şablon kalıntıları (kullanılmayan bağımlılıklar, Gemini ortam değişkenleri, stray JSON dosyası), eksik README/lisans ve test komutunun tanımlı olmaması, projeyi yayına hazırlamadan önce giderilmesi gereken başlıca noktalardır.
