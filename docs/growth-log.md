# Growth log – @checksmatedaily

Her istatistik kontrolünde (her paylaşımdan ~1 saat önce otomatik çalışan inceleme) yeni bir kayıt eklenir:
istatistikler, teşhis, yapılan değişiklik ve test edilen hipotez. En yeni kayıt en üstte.

Kurallar (inceleme oturumu için):
- Bir seferde **tek bir değişken** değiştir ki etkisi ölçülebilsin; en az 2 paylaşım sonuç görmeden aynı şeyi tekrar değiştirme.
- Yeterli veri yoksa (paylaşımdan < 6 saat geçtiyse veya < 150 izlenme) sadece kaydet, değiştirme.
- Hedef metrikler: izlenme oranı (Watch %), erişim başına paylaşım/kaydetme/beğeni, takipçi artışı.

---

## 2027-01-01 22:36 UTC — planlı inceleme

| Video | Ayar | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #119** (01.01 22:30, Sicilian Nxe6, ~6 dk) | takip çağrısı | 0 | 0 | 0 | 0 | – | (erken) |
| **Brilliant or Blunder #118** (01.01 15:38, Alapin Qxd4, ~7 saat) | takip çağrısı, eski kanca | 128 | 108 | 1 | 0 | **5,6 sn** | %41 |
| Brilliant or Blunder #117 (31.12 22:20, Scotch Qxd7+) | kısa kanca | 139 | 124 | 0 | 0 | 6,3 sn | ~%45 |
| Brilliant or Blunder #116 (31.12 15:38, Vienna Gambit Nxd5) | kısa kanca | 147 | 110 | 1 | 0 | 7,4 sn | %53 |

41 takipçi (**+1**). 7 günde 4 profil ziyareti, 27 etkileşen hesap.

**Paylaşım:** #119 `quiz-sicilian-nc6-nxe6` 22:30'da yedek cron ile paylaşıldı → https://www.instagram.com/reel/Dhq4M6eg7n3/ .
22:35 dispatch "0,1 saat önce" diyerek atladı (beklenen davranış).

**Teşhis:** #118 7 saatte 5,6 sn ortalama izlenme ve %41 ile zayıf başladı. Eski kanca süresine dönülmesine rağmen
hızlı kurulum bandına (%56–65) dönmedi. Olası nedenler: (a) yılbaşı günü, platform geneli düşük etkileşim; (b) Alapin
pozisyonu #113 (Scotch Qxd4) ile aynı motif, tekrar etkisi; (c) takip çağrısı. Takip çağrısı kapanışta olduğu için
~5,6 sn'lik ortalama izlenmeyi (kapanıştan önce) açıklayamaz; düşüş soru öncesinde oluyor. Takipçi +1 (40 → 41).

**Değişiklik:** yok. Takip çağrısı testi #118–#121 boyunca sürecek (en az 4 video, kullanıcı kararı).

**Sonraki hipotez:** #119–#120'de izlenme %56+ bandına dönerse #118'in düşüşü yılbaşı ve motif tekrarından. Dönmezse
hızlı kurulum etkisi zayıflamış olabilir; o zaman kanca metinleri ("Would *you* …") yenilenmeli. Kuyruk: #120–#122 (~1,5 gün).

---

## 2027-01-01 15:36 UTC — planlı inceleme + paylaşım

| Video | Kanca | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #117** (31.12 22:20, Scotch Qxd7+, ~17 saat) | kısa | 139 | 124 | 0 | 0 | **6,3 sn** | ~%45 |
| Brilliant or Blunder #116 (31.12 15:38, Vienna Gambit Nxd5) | kısa | 147 | 110 | 1 | 0 | 7,4 sn | %53 |
| Brilliant or Blunder #115 (30.12 22:33, QGA Bxe6) | kısa | 180 | 144 | 0 | 0 | 7,3 sn | %54 |
| Brilliant or Blunder #114 (30.12 15:38, French Nxd5) | eski | 156 | 117 | 2 | 0 | 8,2 sn | %60 |

40 takipçi (±0). 7 günde 4 profil ziyareti, 26 etkileşen hesap.

**Paylaşım:** #118 `quiz-alapin-nc6-qxd4`, **takip çağrısının ilk videosu** (eski kanca süresiyle) →
https://www.instagram.com/reel/DhqJFrqttoV/

**Teşhis:** kısa kancanın 3. videosu #117 6,3 sn ortalama izlenmeyle en zayıfı oldu: geri alma kararı doğrulandı.
Kısa kancalı 3 video ortalama 7,0 sn, eski kancalı hızlı kurulum videoları 8,0–9,3 sn.

**Değişiklik:** bu turda yok. Bugün (kullanıcı kararıyla) takip çağrısı açıldı ve kısa kanca geri alındı (bkz. bir
önceki kayıt); #118 bu ikisinin ilk videosu.

**Kuyruk:** 2 yeni beyaz taraf quiz eklendi (Stockfish: blunder; validate 145 ders, 0 hata; ses ve kapaklar kontrol edildi):
- #121 `quiz-steinitz-nf6-nxe5`: Ruy Steinitz 5...Nf6 6.Nxe5?? dxe5, kanca "Would *you* take e5?"
- #122 `quiz-scotch-gambit-nxd4`: Scotch Gambit 4...Bc5 5.Nxd4?? Nxd4, kanca "Would *you* take d4?"

**Sonraki hipotez:** takip çağrısıyla takipçi ve profil ziyareti artar; izlenme oranı %56+ bandına döner. #118–#121
ile değerlendirilecek. Kuyrukta #119–#122 var (~2 gün).

---

## 2027-01-01 — kullanıcı kararı: takip çağrısı testi + kısa kanca geri alındı

**Kullanıcı kararı:** quiz kapanışındaki "Want an AI chess coach? Tap my profile" çağrısı yerine takip çağrısı denenecek
(kullanıcı "Follow CTA dene" dedi). Gerekçe: izlenme oranı %55–65'e çıktı ama takipçi ~40'ta sabit, 7 günde 4–5 profil
ziyareti.

**Değişiklikler (#118'den itibaren):**
1. `PROFILE_CTA = false`, yeni `FOLLOW_CTA = true` (`src/brand.ts`). Quiz kapanış sesi: "Comment your answer! Follow for a
   new quiz every day!" (eskisi "... Want an AI chess coach? Tap my profile."). Ekranda FOLLOW düğmesinin yanında
   "A new quiz / every day 👉". Açıklamadaki "🤖 Want an AI chess coach? Tap @checksmatedaily" satırı da kalktı
   (açıklamada zaten "Follow @checksmatedaily for a new chess puzzle and trap every day!" var). chessenpai.com'a
   yönlendirme artık yalnız bio linkinden ve YouTube açıklamalarından.
2. Kısa kanca geri alındı (31.12 22:36 kaydındaki karar): #115–#117 ortalama izlenme 7,3–7,4 sn, eski kancalı #112–#114
   8,0–9,3 sn. Quiz kancası yine 96 karelik alt sınırla. Böylece takip çağrısı, bilinen iyi ayara (hızlı kurulum + eski
   kanca) karşı ölçülüyor.

Ses yeniden üretildi, typecheck ve validate temiz (143 ders, 0 hata). #118'in kapağı ve kapanış karesi kontrol edildi.
Video 13,8 sn. CLAUDE.md güncellendi.

**Ölçüm:** takipçi sayısı (40'tan), 7 günlük profil ziyareti (4) ve izlenme oranı (%56+ korunmalı). En az 4 video
(#118–#121) beklenecek; takipçi sayısı küçük olduğu için tek videoya göre karar verilmeyecek.

---

## 2026-12-31 22:36 UTC — planlı inceleme

| Video | Gerçek süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #117** (31.12 22:20, Scotch Qxd7+, kısa kanca, ~15 dk) | – | 0 | 0 | 0 | 0 | – | (erken) |
| **Brilliant or Blunder #116** (31.12 15:38, Vienna Gambit Nxd5, kısa kanca, ~7 saat) | 13,9 sn | 147 | 110 | 1 | 0 | 7,4 sn | %53 |
| Brilliant or Blunder #115 (30.12 22:33, QGA Bxe6, kısa kanca) | 13,4 sn | 176 | 142 | 0 | 0 | 7,3 sn | %54 |
| Brilliant or Blunder #114 (30.12 15:38, French Nxd5, hızlı kurulum, eski kanca) | 13,7 sn | 156 | 117 | 2 | 0 | 8,2 sn | %60 |
| Brilliant or Blunder #113 (29.12 22:28, Scotch Qxd4, hızlı kurulum, eski kanca) | 14,3 sn | 266 | 195 | 1 | 2 | 9,3 sn | %65 |

40 takipçi (±0). 7 günde 4 profil ziyareti, 28 etkileşen hesap.

**Paylaşım:** #117 `quiz-scotch-bxc6-qxd7` 22:20'de yedek cron ile paylaşıldı → https://www.instagram.com/reel/DhoSPmfNzcd/ .
22:35 dispatch "0,3 saat önce" diyerek atladı (beklenen davranış).

**Teşhis:** kısa kancalı iki video (#115 %54, #116 %53) ortalama izlenmede 7,3–7,4 sn. Eski kancalı hızlı kurulum
videoları (#112–#114) 8,0–9,3 sn ve %56–65 aldı. Kısa kanca izlenme süresini düşürüyor gibi: kanca sesi bitince araya
nefes payı kalmadan geçmek izleyiciyi kaybettiriyor olabilir. Önceden konan kurala göre (#116 < %55) **kısa kanca geri
alınacak**.

**Değişiklik:** bu turda yok. En yeni video (#117) 15 dakikalık ve #116 henüz 147 izlenmede (koşul: ≥ 6 saat ve ≥ 150).
Geri alma, bir sonraki incelemede (01.01 15:35) #116 ≥ 150 izlenmeye ulaşınca, #118 paylaşılmadan önce yapılacak.

**Sonraki hipotez:** eski kanca süresine dönüldüğünde (#118'den itibaren) izlenme yine %56+ bandına çıkar. Kuyruk:
#118–#120 (~1,5 gün).

---

## 2026-12-31 15:36 UTC — planlı inceleme + paylaşım

| Video | Gerçek süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #115** (30.12 22:33, QGA Bxe6, **kısa kanca**, ~17 saat) | 13,4 sn | 175 | 141 | 0 | 0 | 7,4 sn | %55 |
| Brilliant or Blunder #114 (30.12 15:38, French Nxd5, hızlı kurulum) | 13,7 sn | 156 | 117 | 2 | 0 | 8,2 sn | %60 |
| Brilliant or Blunder #113 (29.12 22:28, Scotch Qxd4, hızlı kurulum) | 14,3 sn | 266 | 194 | 1 | 2 | 9,3 sn | %65 |
| Brilliant or Blunder #112 (29.12 15:39, King's Gambit Nxg5, hızlı kurulum) | 14,4 sn | 218 | 172 | 2 | 1 | 8,0 sn | %56 |

40 takipçi (±0). 7 günde 4 profil ziyareti, 27 etkileşen hesap.

**Paylaşım:** #116 `quiz-vienna-gambit-nxd5` (kısa kancanın ikinci videosu) → https://www.instagram.com/reel/DhnkSCjTpPl/

**Teşhis:** kısa kancanın ilk videosu #115 %55 ve 141 erişim aldı; hızlı kurulumlu videoların bandında (%56–65), ortalama
izlenme biraz düşük (7,4 sn). Tek veri, karar için erken.

**Değişiklik:** yok. Kısa kanca yalnız 1 videoda test edildi. Kapanış çağrısını takip odaklı yapma önerisi kullanıcının
onayını bekliyor (PROFILE_CTA kullanıcının isteğiydi).

**Kuyruk:** 2 yeni beyaz taraf quiz eklendi (Stockfish: blunder; validate 143 ders, 0 hata; ses ve kapaklar kontrol edildi):
- #119 `quiz-sicilian-nc6-nxe6`: Sicilian 4...Nc6 5.Nxe6?? dxe6, kanca "Would *you* hit e6?"
- #120 `quiz-london-nf6-bxc7`: London 2...Nf6 3.Bxc7?? Qxc7, kanca "Would *you* grab c7?"

**Sonraki hipotez:** #116 de < %55 olursa kısa kanca geri alınır (96 karelik alt sınır geri gelir). Kuyrukta #117–#120 var
(~2 gün).

---

## 2026-12-30 22:36 UTC — planlı inceleme

| Video | Gerçek süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #115** (30.12 22:33, QGA Bxe6, **kısa kanca**, ~3 dk) | 13,4 sn | 0 | 0 | 0 | 0 | – | (erken) |
| **Brilliant or Blunder #114** (30.12 15:38, French Nxd5, hızlı kurulum, ~7 saat) | 13,7 sn | 154 | 115 | 2 | 0 | 8,3 sn | **%61** |
| Brilliant or Blunder #113 (29.12 22:28, Scotch Qxd4, hızlı kurulum) | 14,3 sn | 264 | 192 | 1 | 2 | 9,4 sn | %66 |
| Brilliant or Blunder #112 (29.12 15:39, King's Gambit Nxg5, hızlı kurulum) | 14,4 sn | 217 | 171 | 2 | 1 | 8,0 sn | %56 |

40 takipçi (−1). 7 günde 5 profil ziyareti, 28 etkileşen hesap (25 → 28).

**Paylaşım:** #115 `quiz-qga-e6-bxe6` (kısa kancanın ilk videosu) 22:33'te yedek cron ile paylaşıldı →
https://www.instagram.com/reel/Dhlu_1WTMJs/ . 22:35 dispatch "0,1 saat önce" diyerek atladı (beklenen davranış).

**Teşhis:** hızlı kurulumun 3. videosu #114 de 7 saatte %61 (ortalama 8,3 sn). Hızlı kurulumlu üç videonun ortalaması
~%61, öncesi %41–50: net iyileşme. Erişim 115–192; #113 dışında hâlâ ~120–170 bandında. Takipçi 41 → 40 (−1), büyüme yok.

**Değişiklik:** yok. Kısa kanca testi #115 ile yeni başladı.

**Sonraki hipotez:** #115–#116 ≥ %60 kalırsa kısa kanca kalıcı. İzlenme oranı artık iyi; zayıf kaldıraç **takipçi
dönüşümü** (7 günde 5 profil ziyareti). Bir sonraki aday: quiz kapanışındaki "Want an AI chess coach? Tap my profile"
yerine takip sebebi veren bir çağrı (ör. "Follow for a new quiz every day!"). PROFILE_CTA kullanıcının isteğiyle eklendi;
değiştirmeden önce kullanıcıya sorulmalı. Kuyruk: #116–#118 (~1,5 gün).

---

## 2026-12-30 15:36 UTC — planlı inceleme + paylaşım

| Video | Gerçek süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #113** (29.12 22:28, Scotch Qxd4, hızlı kurulum, ~17 saat) | 14,3 sn | **256** | **189** | 1 | 1 | **9,3 sn** | **%65** |
| Brilliant or Blunder #112 (29.12 15:39, King's Gambit Nxg5, hızlı kurulum) | 14,4 sn | 217 | 171 | 2 | 1 | 8,0 sn | %56 |
| Brilliant or Blunder #111 (28.12 22:39, QGD Nxd5) | 15,0 sn | 162 | 126 | 1 | 0 | 7,5 sn | %50 |
| Brilliant or Blunder #110 (28.12 15:38, Giuoco Nxe5) | 15,0 sn | 150 | 108 | 1 | 0 | 6,9 sn | %46 |

41 takipçi (±0). 7 günde 5 profil ziyareti, 25 etkileşen hesap.

**Paylaşım:** #114 `quiz-french-nc3-nxd5` → https://www.instagram.com/reel/Dhk_hrXgI-2/ (dispatch değişiklikten önce
tetiklendi; #114 hızlı kurulumla ama eski kanca süresiyle çıktı, hızlı kurulumun 3. verisi olacak).

**Teşhis:** hızlı kurulum iki videoda da hedefin üstünde: #112 %56 / 171 erişim, #113 **%65 / 189 erişim** (ortalama
izlenme 9,3 sn, son 3 haftanın en iyisi). Soru hamlesini öne çekmek hem izlenme süresini hem erişimi artırıyor.
**Hızlı kurulum kalıcı.**

**Değişiklik (tek değişken: kanca süresi, #115'ten itibaren):** quiz kancası artık 96 karelik alt sınırı beklemiyor;
kanca sesi bitince 6 kare sonra hamlelere geçiliyor (`T.quizHook` 72 kare alt sınır, `T.quizHookTail` 6). İlk kare (kapak)
değişmedi. Kanca ~0,5 sn kısaldı; soru hamlesi 5,4–6,1. saniyede, videolar 13,2–13,9 sn. Typecheck ve validate temiz;
#114'ün 0., 76. ve 86. kareleri (kanca → hamle geçişi) kontrol edildi, geçiş yumuşak. CLAUDE.md'ye not düşüldü.

**Hipotez:** soru ~0,5 sn daha erken gelince ortalama izlenme aynı kalsa bile oran > %60'a çıkar. #115–#116 ile
değerlendirilecek.

**Kuyruk:** 2 yeni beyaz taraf merkez alımı quizi eklendi (Stockfish: blunder; validate 141 ders, 0 hata; ses ve kapaklar
kontrol edildi):
- #117 `quiz-scotch-bxc6-qxd7`: Scotch 5...bxc6 6.Qxd7+?? Bxd7, kanca "Would *you* take d7?"
- #118 `quiz-alapin-nc6-qxd4`: Alapin 5...Nc6 6.Qxd4?? Nxd4 (en iyi giden #113'ün motifi), kanca "Would *you* grab d4?"

Kuyrukta #115–#118 var (~2 gün).

---

## 2026-12-29 22:36 UTC — planlı inceleme

| Video | Gerçek süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #113** (29.12 22:28, Scotch Qxd4, ~8 dk) | 14,3 sn | 0 | 0 | 0 | 0 | – | (erken) |
| **Brilliant or Blunder #112** (29.12 15:39, King's Gambit Nxg5, **hızlı kurulum**, ~7 saat) | 14,4 sn | **212** | **167** | 2 | 1 | 8,1 sn | **%56** |
| Brilliant or Blunder #111 (28.12 22:39, QGD Nxd5) | 15,0 sn | 162 | 126 | 1 | 0 | 7,5 sn | %50 |
| Brilliant or Blunder #110 (28.12 15:38, Giuoco Nxe5) | 15,0 sn | 150 | 108 | 1 | 0 | 6,9 sn | %46 |

41 takipçi (±0). 7 günde 5 profil ziyareti, 25 etkileşen hesap (22 → 25).

**Paylaşım:** #113 `quiz-scotch-nc6-qxd4` 22:28'de yedek cron ile paylaşıldı → https://www.instagram.com/reel/DhjJoc3A_V7/ .
22:35 dispatch "0,1 saat önce" diyerek atladı (beklenen davranış).

**Teşhis:** hızlı kurulumun ilk videosu #112, 7 saatte 212 izlenme ve 167 erişim aldı (#106'dan sonra en iyi). Ortalama
izlenme 8,1 sn (önceki ~7), oran %56, hedef %52'nin üstünde. Soru hamlesi 6,5. saniyede gelince izleyici biraz daha uzun
kalıyor. Tek veri; #113 ikinci test videosu.

**Değişiklik:** yok. Hızlı kurulum yalnız 1 videoda test edildi; #113 8 dakikalık.

**Sonraki hipotez:** #113 de ≥ %52 olursa hızlı kurulum kalıcı. Sonraki tek değişken adayı: kanca süresi (`T.hook`
96 kare ve kanca sesi ~2,5–3 sn). Kanca kapağı ilk karede zaten görünüyor; kanca sesi bitince hemen hamlelere geçmek soruyu
~0,5 sn daha erkene çekebilir. Kuyruk: #114–#116 (~1,5 gün).

---

## 2026-12-29 15:36 UTC — planlı inceleme + paylaşım

| Video | Soru tipi | İzlenme | Erişim | Beğeni | Yorum | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #111** (28.12 22:39, QGD Nxd5, ~17 saat) | merkez alımı | 159 | 125 | 1 | 0 | 0 | 7,4 sn | **%50** |
| Brilliant or Blunder #110 (28.12 15:38, Giuoco Nxe5) | merkez alımı | 150 | 108 | 1 | 0 | 0 | 6,9 sn | %47 |
| Brilliant or Blunder #109 (27.12 22:16, Giuoco Bxf7+) | kenar fedası | 159 | 125 | 1 | 0 | 0 | 6,9 sn | %41 |
| Brilliant or Blunder #108 (27.12 15:39, Two Knights Nxh7) | kenar | 177 | 137 | 0 | 1 | 2 | 7,0 sn | %45 |

41 takipçi (±0). 7 günde 5 profil ziyareti, 22 etkileşen hesap.

**Paylaşım:** #112 `quiz-kingsgambit-g5-nxg5` (yeni hızlı kurulumla ilk video) → https://www.instagram.com/reel/DhiayfdB5dL/

**Teşhis:** merkez alımları (#110 %47, #111 %50) kenar sorularından (%41–45) birkaç puan iyi ama erişim aynı (108–125).
Merkez alımı varsayılan seçim olarak kalıyor (kural yazmak için fark küçük). Ortalama izlenme süresi hep ~7 sn; soru
hamlesi tam bu civarda (6,5–8 sn) geliyor. İzleyici soruyu görmeden çıkıyor olabilir.

**Değişiklik (tek değişken: soru hamlesinin geliş zamanı, #112'den itibaren):** quiz kurulum hamleleri daha hızlı kayıyor
(`T.quizFastMove` 6 kare, `T.quizFastGap` 1 kare; eskiden 8 ve 2). Pozisyon zaten kancada gösterildiği için hamleleri tek
tek takip etmek gerekmiyor. Soru hamlesi artık 5,9–6,6. saniyede (önceden 6,5–8). Videolar 13,7–14,4 sn. Typecheck ve
validate temiz; #112'nin kapak ve ara kareleri kontrol edildi. CLAUDE.md'ye not düşüldü.

**Kuyruk:** 2 yeni beyaz taraf merkez alımı quizi eklendi (Stockfish: blunder; validate 139 ders, 0 hata; ses ve kapaklar
kontrol edildi):
- #115 `quiz-qga-e6-bxe6`: QGA 4...e6 5.Bxe6?? fxe6, kanca "Would *you* take e6?"
- #116 `quiz-vienna-gambit-nxd5`: Vienna Gambit 4...Nxe4 5.Nxd5?? Qxd5, kanca "Would *you* take d5?"

**Hipotez:** soru 1 saniye erken gelirse aynı ~7 sn izlenmede soruyu görüp karar veren izleyici artar. Hedef: #112–#113'te
izlenme oranı > %52. Kuyrukta #113–#116 var (~2 gün).

---

## 2026-12-28 22:36 UTC — planlı inceleme + paylaşım

| Video | Soru tipi | İzlenme | Erişim | Beğeni | Yorum | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #110** (28.12 15:38, Giuoco Nxe5, ~7 saat) | merkez alımı | 146 | 106 | 1 | 0 | 0 | 6,9 sn | %46 |
| Brilliant or Blunder #109 (27.12 22:16, Giuoco Bxf7+) | kenar fedası | 159 | 125 | 1 | 0 | 0 | 6,9 sn | %41 |
| Brilliant or Blunder #108 (27.12 15:39, Two Knights Nxh7) | kenar | 177 | 137 | 0 | 1 | 2 | 7,0 sn | %45 |
| Brilliant or Blunder #106 (26.12 15:38, Evans Nxe5) | merkez alımı | 401 | 291 | 2 | 2 | 0 | 9,2 sn | %59 |

41 takipçi (±0). 7 günde 6 profil ziyareti, 19 etkileşen hesap.

**Paylaşım:** bu slotta yedek cron paylaşmamıştı. #111 `quiz-qgd-bg5-nxd5` dispatch ile paylaşıldı →
https://www.instagram.com/reel/DhgmC8BvDkG/

**Teşhis:** merkez alımı #110 (Nxe5) 7 saatte %46 ve 106 erişimde; kenar videolarından farkı yok. "Merkez alımı" hipotezi
zayıfladı: #106'nın 290 erişimi büyük olasılıkla tek seferlik bir dağıtım artışıydı, soru tipinden değil. Kısa formatta
izlenme oranı ~%41–46 bandında sabit; erişim 105–145.

**Değişiklik:** yok. #110 < 150 izlenme ve merkez testi henüz #111–#112 ile sürüyor.

**Sonraki hipotez:** #111 ve #112 de ~%45'te kalırsa soru tipi bir kaldıraç değil. Sıradaki aday, kanca kartının ilk
saniyesi: izleyicinin yarısı ~7. saniyede, soru hamlesinden hemen sonra çıkıyor. Kanca → soru arasını daha da kısaltmak ya
da geri sayımı hemen soru hamlesiyle başlatmak denenebilir. Kuyruk: #112–#114 (~1,5 gün).

---

## 2026-12-28 15:36 UTC — planlı inceleme + paylaşım

| Video | Soru tipi | İzlenme | Erişim | Beğeni | Yorum | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #109** (27.12 22:16, Giuoco Bxf7+, ~17 saat) | kenar fedası | 159 | 125 | 1 | 0 | 0 | 6,9 sn | %41 |
| Brilliant or Blunder #108 (27.12 15:39, Two Knights Nxh7) | kenar | 176 | 137 | 0 | 1 | 2 | 7,0 sn | %45 |
| Brilliant or Blunder #107 (26.12 21:50, Italian Bxh6) | kenar fedası | 178 | 145 | 1 | 0 | 0 | 7,1 sn | %44 |
| Brilliant or Blunder #106 (26.12 15:38, Evans Nxe5) | merkez alımı | 401 | 291 | 2 | 2 | 0 | 9,2 sn | %59 |

41 takipçi (±0). 7 günde 6 profil ziyareti, 18 etkileşen hesap.

**Paylaşım:** #110 `quiz-giuoco-c3-nxe5` (merkez alımı) → https://www.instagram.com/reel/Dhf13Y3RkGC/

**Teşhis:** #109 (Bxf7+) %41 ile yine kenar bandında. Kısa formatta kenar soruları %34–45 (4 video), tek merkez sorusu
%59. Hipotez güçleniyor ama merkez tarafında hâlâ tek veri var (#106); #110–#114 hepsi merkez alımı, testin kendisi.

**Değişiklik:** yok. Merkez alımı testi kuyruğun kendisiyle sürüyor; ikinci bir değişken eklemiyorum.

**Kuyruk:** 2 yeni beyaz taraf merkez alımı quizi eklendi (Stockfish: blunder; validate 137 ders, 0 hata; ses ve kapaklar
kontrol edildi):
- #113 `quiz-scotch-nc6-qxd4`: Scotch 3...exd4 4.Qxd4?? Nxd4, kanca "Would *you* take d4?"
- #114 `quiz-french-nc3-nxd5`: French 3...Nf6 4.Nxd5?? exd5, kanca "Would *you* grab d5?"

**Sonraki hipotez:** #110–#112'nin ortalaması ≥ %55 olursa "soru hamlesi merkezde bedava görünen bir alım" kuralı
CLAUDE.md'ye yazılır. Kuyrukta #111–#114 var (~2 gün).

---

## 2026-12-27 22:36 UTC — planlı inceleme

| Video | İzlenme | Erişim | Beğeni | Yorum | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #109** (27.12 22:16, Giuoco Bxf7+, ~20 dk) | 0 | 0 | 0 | 0 | 0 | – | (erken) |
| **Brilliant or Blunder #108** (27.12 15:39, Two Knights Nxh7, ~7 saat) | 173 | 133 | 0 | 1 | **2** | 7,2 sn | %46 |
| Brilliant or Blunder #107 (26.12 21:50, Bxh6) | 178 | 145 | 1 | 0 | 0 | 7,1 sn | %44 |
| Brilliant or Blunder #106 (26.12 15:38, Evans Nxe5) | 401 | 291 | 2 | 2 | 0 | 9,2 sn | %59 |

41 takipçi (±0). 7 günde 8 profil ziyareti, 21 etkileşen hesap.

**Paylaşım:** #109 `quiz-giuoco-na4-bxf7` 22:16'da yedek cron ile paylaşıldı → https://www.instagram.com/reel/Dhd-q_hSxyG/ .
22:35 dispatch "0,3 saat önce" diyerek atladı (beklenen davranış).

**Teşhis:** #108 (Nxh7, kenar taşı alımı) %46 izlenme oranıyla #107 (Bxh6) ile aynı bantta. İlk kez 2 kaydetme geldi.
"Merkezi taş alımı" hipotezini destekliyor: kenar (h7, h6, f7) soruları %34–46, merkez (e5, d6) soruları %56–59.

**Değişiklik:** yok. En yeni video #109 20 dakikalık; #108'den sonra tek değişkenli test için yeterli veri yok.

**Sonraki hipotez:** #110 (Nxe5), #111 (Nxd5) ve #112 (Nxg5) merkezi ya da merkeze yakın taş alımları. Bu üçü %55'in
üstündeyse yeni quizler yalnız merkez alımlarından seçilecek ve kural CLAUDE.md'ye yazılacak. Kuyruk: #110–#112 (~1,5 gün).

---

## 2026-12-27 15:36 UTC — planlı inceleme + paylaşım

| Video | Gerçek süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #107** (26.12 21:50, Italian Bxh6, kısa format, ~18 saat) | 16,0 sn | 178 | 145 | 1 | 0 | 7,1 sn | %44 |
| **Brilliant or Blunder #106** (26.12 15:38, Evans Nxe5, kısa format, ~24 saat) | 15,5 sn | **401** | **290** | 2 | 2 | 9,2 sn | **%59** |
| Brilliant or Blunder #105 (25.12 21:41, Pianissimo Bxf7+, kısa format) | 16,2 sn | 152 | 131 | 0 | 0 | 5,5 sn | %34 |
| Brilliant or Blunder #104 (25.12 15:38, eski format) | 17,6 sn | 195 | 143 | 0 | 2 | 9,9 sn | %56 |

41 takipçi (±0). 7 günde 8 profil ziyareti, 18 etkileşen hesap.

**Paylaşım:** #108 `quiz-twoknights-na5-nxh7` → https://www.instagram.com/reel/DhdRLDOqD_B/

**Teşhis:** #106 24 saatte 401 izlenme ve 290 erişime çıktı: hesabın en iyi quiz sonucu (önceki en iyi #93: 254).
Kısa formatta erişim üst sınırı aşıldı. Ancak #105 (%34) ve #107 (%44) zayıf; video başına fark büyük.
Ortak nokta: iyi giden #104 ve #106'da soru hamlesi merkezi bir taş alımı (exd6, Nxe5), zayıf olanlarda kenar fedası
(Bxf7+, Bxh6). Kenar fedalarında izleyici cevabı hemen "blunder" diye tahmin ediyor olabilir.

**Değişiklik (tek, sıra):** #108 Bxf7+ (Giuoco) ile #109 Nxh7'nin (Two Knights) sırası değişti. Nxh7 öne alındı,
Bxf7+ #109 oldu (#105'teki Bxf7+'dan 4 video sonra). Hamle ve metin değişmedi; typecheck ve validate temiz.

**Kuyruk:** 2 yeni beyaz taraf quiz eklendi, ikisi de taş alımı (Stockfish: blunder; validate 135 ders, 0 hata; ses ve
kapaklar kontrol edildi):
- #111 `quiz-qgd-bg5-nxd5`: QGD 4...Be7 5.Nxd5?? exd5, kanca "Would *you* grab d5?"
- #112 `quiz-kingsgambit-g5-nxg5`: King's Gambit 3...g5 4.Nxg5?? Qxg5, kanca "Would *you* take g5?"
(Exchange French Bxh7 elendi: #36'da yayınlanmış French Bxh7+ "brilliant" quizine çok benziyordu.)

**Sonraki hipotez:** merkezi "bedava taş alımı" quizleri (Nxe5, Nxd5, Nxg5) kenar fedalarından daha iyi izleniyor.
#108–#112 ile izlenecek. Kuyrukta #109–#112 var (~2 gün).

---

## 2026-12-26 22:36 UTC — planlı inceleme

| Video | Gerçek süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #107** (26.12 21:50, Italian Bxh6, kısa format, ~45 dk) | 16,0 sn | 120 | 57 | 0 | 0 | 5,7 sn | (erken) |
| **Brilliant or Blunder #106** (26.12 15:38, Evans Nxe5, kısa format, ~7 saat) | 15,5 sn | **224** | **160** | 0 | 1 | 8,9 sn | **%57** |
| Brilliant or Blunder #105 (25.12 21:41, Pianissimo Bxf7+, kısa format) | 16,2 sn | 151 | 130 | 0 | 0 | 5,5 sn | %34 |
| Brilliant or Blunder #104 (25.12 15:38, eski format) | 17,6 sn | 195 | 143 | 0 | 2 | 9,9 sn | %56 |

41 takipçi (±0). 7 günde 8 profil ziyareti, 16 etkileşen hesap.

**Paylaşım:** #107 `quiz-italian-h6-bxh6` 21:50'de yedek cron ile paylaşıldı → https://www.instagram.com/reel/DhbW7paPEEZ/ .
22:35 dispatch "0,8 saat önce" diyerek atladı (beklenen davranış).

**Teşhis:** kısa formatın ikinci videosu #106, 7 saatte 224 izlenme ve 160 erişim aldı (#93'ten beri en yüksek erişim).
İzlenme oranı %57. Karar kuralına göre (≥ %55) **kısa format kalıcı**. #105'in düşük sonucu büyük olasılıkla Bxf7+ motifinin
tekrarından (#98, #103, #105). Ders: aynı soru motifi 3 gün içinde tekrar etmemeli.

**Değişiklik:** yok. Kısa format 2 videoda test edildi ve kaldı; yeni değişiklik için en yeni video (#107) çok yeni.

**Sonraki hipotez:** motif çeşitliliği. #108 yine Bxf7+ (#105'ten 3 video sonra); #109 Nxh7 ile yer değiştirmek bir
seçenek. Bir sonraki incelemede #107 verisiyle birlikte karar verilecek. Kuyruk: #108–#110 (~1,5 gün).

---

## 2026-12-26 15:36 UTC — planlı inceleme + paylaşım

| Video | Gerçek süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #105** (25.12 21:41, Pianissimo Bxf7+, **kısa format**, ~18 saat) | 16,2 sn | 150 | 129 | 0 | 0 | **5,4 sn** | **%33** |
| Brilliant or Blunder #104 (25.12 15:38, Philidor exd6, eski format) | 17,6 sn | 195 | 143 | 0 | 2 | 9,9 sn | %56 |
| Brilliant or Blunder #103 (24.12 21:39) | 17,6 sn | 195 | 151 | 1 | 0 | 7,9 sn | %45 |
| Brilliant or Blunder #102 (24.12 15:38) | 17,6 sn | 172 | 140 | 2 | 0 | 7,2 sn | %41 |

41 takipçi (±0). 7 günde 8 profil ziyareti, 0 bio link tıklaması, 15 etkileşen hesap (21 → 15).

**Paylaşım:** #106 `quiz-evans-ba5-nxe5` (kısa format, ikinci test videosu) → https://www.instagram.com/reel/DhasS5_BBZY/

**Teşhis:** kısa formatın ilk videosu #105, 5,4 sn ortalama izlenme ve %33 izlenme oranıyla son iki haftanın en zayıfı.
Ancak #105'te hızlı oynanan kurulum 7 hamleydi ve soru hamlesi "Bxf7+" önceki iki günde zaten iki kez (#98, #103) gelmişti.
Düşüş formattan mı yoksa tekrar eden motiften mi kaynaklanıyor, tek veriyle ayırt edilemiyor. Erişim (129) değişmedi.

**Değişiklik:** yok. Kısa format yalnız 1 videoda test edildi (kural: ≥ 2 video).

**Karar kuralı (#106 sonrası, ≥ 6 saat ve ≥ 150 izlenme olunca):** #106'nın ortalama izlenmesi de < 7 sn ya da oranı
< %45 olursa kısa format geri alınır (`T.quizFastAfter` kaldırılır, CTA sesi eski haline döner). #106 ≥ %55 olursa
format kalıcı olur ve #105 motif tekrarı sayılır. Not: #108 de bir Bxf7+ quizi; kuyruğa farklı motifler eklenmeli.
**Kuyruk:** 2 beyaz taraf quiz eklendi; ikisi de f7 motifi değil (Stockfish: blunder; validate 133 ders, 0 hata;
ses ve kapaklar kontrol edildi):
- #109 `quiz-twoknights-na5-nxh7`: Two Knights 5...Na5 6.Nxh7?? Nxh7, kanca "Would *you* grab h7?"
- #110 `quiz-giuoco-c3-nxe5`: Giuoco 4...Nf6 5.Nxe5?? Nxe5, kanca "Would *you* grab e5?"

Kuyrukta #107–#110 var (~2 gün).

---

## 2026-12-25 22:36 UTC — planlı inceleme

Not: stats'taki "Length/Watch %" artık yeni (kısa) uzunluğu kullanıyor. Aşağıdaki oranlar gerçek uzunluklarla hesaplandı:
#104 ve öncesi ~17,6 sn, #105 16,2 sn.

| Video | Gerçek süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #105** (25.12 21:41, Pianissimo Bxf7+, **kısa format**, ~1 saat) | 16,2 sn | 147 | 110 | 0 | 0 | 5,1 sn | (erken) |
| Brilliant or Blunder #104 (25.12 15:38, Philidor exd6, eski format) | 17,6 sn | 185 | 135 | 0 | **2** | 10,2 sn | **%58** |
| Brilliant or Blunder #103 (24.12 21:39) | 17,6 sn | 194 | 150 | 1 | 0 | 7,9 sn | %45 |
| Brilliant or Blunder #102 (24.12 15:38) | 17,6 sn | 172 | 140 | 2 | 0 | 7,2 sn | %41 |

41 takipçi (±0). 7 günde 8 profil ziyareti, 0 bio link tıklaması, 21 etkileşen hesap.

**Paylaşım:** #105 `quiz-pianissimo-bxf7` 21:41'de yedek cron ile paylaşıldı → https://www.instagram.com/reel/DhYxBNwhv5C/ .
22:35 dispatch "0,9 saat önce" diyerek atladı (beklenen davranış).

**Teşhis:** #104 (eski format, Philidor exd6??) 10,2 sn ortalama izlenme ve 2 yorumla son haftanın en iyi izlenme
süresini aldı. Kısa formatın ilk videosu #105 henüz 1 saatlik; değerlendirme için erken.

**Değişiklik:** yok. Kısa format testi #105 ile yeni başladı; #106 ile ikinci veri gelecek.

**Sonraki hipotez:** #105 ve #106'da izlenme oranı (gerçek uzunlukla) > %55 olursa kısa format kalıcı olur.
Kuyruk: #106–#108 (~1,5 gün).

---

## 2026-12-25 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #103** (24.12 21:39, Vienna Bxf7+, beyaz, ~18 saat) | 17 sn | **194** | 149 | 1 | 0 | 7,9 sn | %46 |
| Brilliant or Blunder #102 (24.12 15:38, beyaz) | 17 sn | 172 | 140 | 2 | 0 | 7,2 sn | %42 |
| Brilliant or Blunder #101 (23.12 22:39, beyaz) | 17 sn | 186 | 142 | 0 | 1 | 8,5 sn | %49 |
| Brilliant or Blunder #100 (23.12 15:39, beyaz) | 18 sn | 169 | 131 | 2 | 0 | 9,2 sn | %52 |

41 takipçi (±0). 7 günde 8 profil ziyareti, 0 bio link tıklaması, 19 etkileşen hesap (25 → 19).

**Paylaşım:** #104 `quiz-philidor-bxf3-exd6` → https://www.instagram.com/reel/DhYHhnGB7Hi/ (eski uzunlukta, ~17,6 sn).

**Teşhis:** beyaz taraf testi bitti (#100–#103: %42–52 izlenme, 131–149 erişim). Taraf erişimi değiştirmiyor.
Ortalama izlenme süresi 7–9 sn, video ise ~17,6 sn: izleyicinin çoğu kapanıştan önce çıkıyor. Kapanış tek başına 6,5 sn
(CTA sesi 4,9 sn); "Brilliant or blunder" bir videoda üç kez söyleniyor (kanca, soru, CTA).

**Değişiklik (tek değişken: video uzunluğu, #105'ten itibaren):**
- Quiz CTA sesi kısaltıldı: "Brilliant or blunder? Comment your answer! Want an AI chess coach? Tap my profile." →
  "Comment your answer! Want an AI chess coach? Tap my profile." (PROFILE_CTA korunuyor; ekrandaki kapanış aynı.)
- Quizlerde 6 ya da daha fazla hamlelik kurulum adımları hızlı oynuyor (`T.quizFastAfter` = 5; eskiden 9+ hamle).
- Soru adımı ve "3·2·1 DECIDE NOW" geri sayımı aynı kaldı.

Sonuç: quizler ~17,6 sn yerine 14,9–16,3 sn; soru hamlesi 7–8. saniyede geliyor. Ses yeniden üretildi, typecheck ve validate
temiz (128 ders, 0 hata), #105'in 0. kare, geri sayım ve kapanış kareleri kontrol edildi. CLAUDE.md'ye not düşüldü.

**Hipotez:** daha kısa video, aynı ortalama izlenme süresiyle daha yüksek izlenme oranı (> %55) demek. Tekrar izleme de
artarsa erişim ~130'un üstüne çıkar. #105 ve #106 ile değerlendirilecek.
**Kuyruk:** 3 beyaz taraf quiz eklendi (Stockfish: blunder; validate 131 ders, 0 hata; ses ve kapaklar kontrol edildi):
- #106 `quiz-evans-ba5-nxe5`: Evans 5...Ba5 6.Nxe5?? Nxe5, kanca "Would *you* take e5?"
- #107 `quiz-italian-h6-bxh6`: 5.d4 exd4 6.Bxh6?? Rxh6, kanca "Would *you* take h6?"
- #108 `quiz-giuoco-na4-bxf7`: 6.Na4 Bb6 7.Bxf7+?? Kxf7, kanca "Would *you* hit f7?"

Kuyrukta #105–#108 var (~2 gün), hepsi kısa formatta.

---

## 2026-12-24 22:36 UTC — planlı inceleme

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #103** (24.12 21:39, Vienna Bxf7+, beyaz, ~1 saat) | 17 sn | 148 | 102 | 1 | 0 | 8,2 sn | (erken) %48 |
| **Brilliant or Blunder #102** (24.12 15:38, Bishop's Bxd5, beyaz, ~7 saat) | 17 sn | 166 | 134 | 2 | 0 | 7,2 sn | %43 |
| Brilliant or Blunder #101 (23.12 22:39, Qxf7+, beyaz) | 17 sn | 186 | 142 | 0 | 1 | 8,5 sn | %49 |
| Brilliant or Blunder #100 (23.12 15:39, Nxe5, beyaz) | 18 sn | 169 | 130 | 2 | 0 | 9,3 sn | %53 |

41 takipçi (±0). 7 günde 11 profil ziyareti, 0 bio link tıklaması, 25 etkileşen hesap.

**Paylaşım:** #103 `quiz-vienna-bc4-bxf7` 21:39'da yedek cron ile paylaşıldı → https://www.instagram.com/reel/DhWMDhrNQKb/ .
22:35 dispatch "1,0 saat önce" diyerek atladı (beklenen davranış).

**Teşhis (beyaz taraf testi #100–#103):** izlenme oranı %43–53, ortalama ~%48; siyah taraf quizleri ~%44 (#94, #95, #97, #99).
Erişim 130–142 ile hedefin (≥ 170) altında kaldı. Taraf ne izlenmeyi belirgin şekilde değiştiriyor ne de erişimi.
#91–#93'teki 219–254 erişim tekrarlanmadı. Hesap ~130 erişim bandında sıkışmış durumda; yorum, paylaşım ve takipçi ~0.

**Değişiklik:** yok. En yeni paylaşım #103 1 saatten yeni. Taraf testi sonuçsuz: beyaz taraf tercih edilir ama zorunlu değil.

**Sonraki hipotez (format, tek değişken):** içerik ve kanca varyasyonları erişimi ~130'dan çıkarmıyor. Sıradaki aday:
videoyu kısaltmak (17 sn → ~12–13 sn; kurulum hamlelerini daha hızlı oynatmak, geri sayımı kısaltmak). Kısa videoda
izlenme oranı ve tekrar izleme yükselir; Instagram bunu dağıtım sinyali olarak kullanır. Bir sonraki geçerli incelemede
(#103 ≥ 6 saat ve ≥ 150 izlenme) uygulanabilir. Kuyruk: #104–#105 (~1 gün).

---

## 2026-12-24 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #101** (23.12 22:39, Qh5 Qxf7+??, beyaz, ~17 saat) | 17 sn | 183 | 139 | 0 | 1 | 8,5 sn | %48 |
| **Brilliant or Blunder #100** (23.12 15:39, Petrov Nxe5??, beyaz, ~24 saat) | 18 sn | 166 | 128 | 2 | 0 | 9,3 sn | %53 |
| Brilliant or Blunder #99 (22.12 21:43, siyah) | 17 sn | 144 | 125 | 0 | 0 | 6,7 sn | %39 |
| Brilliant or Blunder #98 (21.12 22:38, beyaz) | 18 sn | 237 | 178 | 1 | 1 | 9,5 sn | %53 |

41 takipçi (±0). 7 günde 10 profil ziyareti, 0 bio link tıklaması, 23 etkileşen hesap.

**Paylaşım:** #102 `quiz-bishops-bxd5` (beyaz) → https://www.instagram.com/reel/DhViugtBqGm/

**Teşhis:** beyaz taraf testinin ilk iki videosu: %53 / 128 ve %48 / 139. İzlenme oranı siyah #99'dan (%39) iyi,
ama erişim hedefin (≥ 170) altında. Taraf izlenmeyi etkiliyor gibi, erişimi tek başına açıklamıyor.
Yorum, paylaşım ve takipçi hâlâ ~0; hesap düzeyinde etkileşim düşük kalıyor (23 hesap).

**Değişiklik:** yok. Beyaz taraf testi (#100–#103) sürüyor.

**Kuyruk:** 2 beyaz taraf quiz eklendi (Stockfish: blunder; validate 128 ders, 0 hata; ses ve kapaklar kontrol edildi):
- #104 `quiz-philidor-bxf3-exd6`: 4.dxe5 Bxf3 5.exd6?? Bxd1, kanca "Would *you* take d6?"
- #105 `quiz-pianissimo-bxf7`: 5...d6 6.Bxf7+?? Kxf7, kanca "Would *you* go Bxf7?"

Kuyrukta #103–#105 var (~1,5 gün).

**Sonraki hipotez:** taraf testi bittiğinde (#103 sonrası) erişim hâlâ ~130'da kalırsa, sıradaki tek değişken içerik değil
format olmalı: örneğin kısaltılmış video (~13 sn) ya da cevabı videonun sonunda kısa bir "reveal" ile göstermek
(şu an cevap hiç gösterilmiyor; kural değişikliği gerektirdiği için kullanıcıya sorulacak).

---

## 2026-12-23 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #100** (23.12 15:39, Petrov Nxe5??, beyaz, ~7 saat) | 18 sn | 154 | 120 | 2 | 0 | 9,3 sn | **%53** |
| Brilliant or Blunder #99 (22.12 21:43, Evans Bxf2+, siyah) | 17 sn | 144 | 125 | 0 | 0 | 6,7 sn | %39 |
| Brilliant or Blunder #98 (21.12 22:38, Hungarian Bxf7+, beyaz) | 18 sn | 237 | 178 | 1 | 1 | 9,5 sn | %53 |
| Brilliant or Blunder #97 (21.12 15:39, siyah) | 17 sn | 172 | 133 | 0 | 0 | 9,4 sn | %54 |

41 takipçi (±0). 7 günde 10 profil ziyareti, 0 bio link tıklaması, 26 etkileşen hesap.

**Paylaşım:** #101 `quiz-qh5-ng5-qxf7` (beyaz, Qxf7+??) → https://www.instagram.com/reel/DhTuCbGoiwG/
(21:37'deki yedek cron "6,0 saat" sınırında doğru şekilde atladı.)

**Teşhis:** beyaz taraf testinin ilk videosu #100: 7 saatte %53 izlenme oranı ve 120 erişim; izlenme iyi, erişim henüz orta.
Açgözlü alma (#100) ile sahte feda (#98) izlenme oranında aynı (%53).

**Değişiklik:** yok. Eşik karşılandı (154 izlenme, 7 saat), ama beyaz taraf testi (#100–#103) sürüyor. İkinci bir değişken
eklemek sonucu karıştırır.

**Sonraki hipotez:** #100–#103 bittiğinde, ortalama ≥ %50 izlenme ve ≥ 170 erişim olursa yeni quizler yalnız beyaz taraftan
seçilir. Kuyruk: #102–#103 (~1 gün); bir sonraki incelemede yeni arama gerekli.

---

## 2026-12-23 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #99** (22.12 21:43, Evans Bxf2+, siyah, ~18 saat) | 17 sn | 143 | 124 | 0 | 0 | 0 | 6,8 sn | **%39** |
| Brilliant or Blunder #98 (21.12 22:38, Hungarian Bxf7+, beyaz) | 18 sn | 237 | 178 | 1 | 1 | 1 | 9,5 sn | %53 |
| Brilliant or Blunder #97 (21.12 15:39, siyah) | 17 sn | 172 | 133 | 0 | 0 | 0 | 9,4 sn | %54 |
| Brilliant or Blunder #96 (20.12 22:38, beyaz, yorum çağrısı) | 17 sn | 198 | 162 | 0 | 0 | 0 | 6,4 sn | %38 |

41 takipçi (±0). 7 günde 9 profil ziyareti, 0 bio link tıklaması, 24 etkileşen hesap.

**Paylaşım:** #100 `quiz-petrov-bc4-nxe5` (açgözlü alma, beyaz) → https://www.instagram.com/reel/DhS9_0NRCrF/
(Gece 23:04 ve 03:39'daki yedek cron'lar doğru şekilde atladı.)

**Teşhis:** sahte fedalar karışık sonuç verdi: beyaz #98 %53 / 178 erişim, siyah #99 %39 / 124. #99, cron aksaklığı yüzünden
21:43'te (Türkiye 00:43) geç paylaşılmıştı; düşük sonuç kısmen saatten de kaynaklanıyor olabilir. Merak kancalı 9
videonun özeti: beyaz taraf ortalama ~%54 / ~200 erişim, siyah taraf ~%47 / ~130. Siyah taraf hipotezi yeniden güçleniyor.

**Değişiklik:** yok. #99'un izlenmesi (143) 150 eşiğinin altında.

**Kuyruk:** 2 beyaz taraf quiz eklendi (Stockfish: blunder; validate 126 ders, 0 hata; ses ve kapaklar kontrol edildi):
- #102 `quiz-bishops-bxd5`: Bishop's Opening 5...Bd6 6.Bxd5?? cxd5, kanca "Would *you* take d5?"
- #103 `quiz-vienna-bc4-bxf7`: Vienna 3...Nc6 4.Bxf7+?? Kxf7, kanca "Would *you* hit f7?"

Kuyrukta #101–#103 var (~1,5 gün), hepsi beyaz taraf.

**Sonraki hipotez:** #100–#103'ün hepsi beyaz tarafta. Ortalamaları ≥ %50 izlenme ve ≥ 170 erişim olursa siyah taraf
quizleri bırakılır (tek değişken: quiz tarafı). Bu kayıtla değişken fiilen test ediliyor.

---

## 2026-12-22 22:36 UTC — planlı inceleme (15:35 incelemesi kaçtı)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #99** (22.12 21:43, Evans Bxf2+, ~1 saat) | 17 sn | 135 | 58 | 0 | 0 | 0 | 5,0 sn | (erken) |
| **Brilliant or Blunder #98** (21.12 22:38, Hungarian Bxf7+, ~24 saat) | 18 sn | 237 | **178** | 1 | 1 | 1 | 9,5 sn | **%53** |
| Brilliant or Blunder #97 (21.12 15:39, satır 2 geri alındı) | 17 sn | 172 | 133 | 0 | 0 | 0 | 9,4 sn | %54 |
| Brilliant or Blunder #96 (20.12 22:38, yorum çağrısı) | 17 sn | 198 | 162 | 0 | 0 | 0 | 6,4 sn | %38 |

41 takipçi (±0). 7 günde 9 profil ziyareti, 0 bio link tıklaması, 25 etkileşen hesap.

**Paylaşım aksaklığı:** 15:35 inceleme tetikleyicisi bu oturuma ~7 saat gecikmeyle ulaştı. Yedek cron'lar
16:47 ve 18:17'de hiç çalışmadı (GitHub zamanlanmış işleri yük altında atlayabiliyor). #99 `quiz-evans-bxf2`
ancak 21:41'deki gecikmeli bir yedek çalışmayla paylaşıldı → https://www.instagram.com/reel/DhRC7icRV_K/ .
22:35 dispatch "0,9 saat önce" diyerek atladı. Sonuç: bugün 2 yerine **1 paylaşım** oldu.

**Teşhis:** satır 2 geri alma iki videoda doğrulandı (#97 %54, #98 %53; yorum çağrılı videolarda %38–49'du).
Merak kancası ve "*Brilliant* or *blunder*?" kalıbı sabit kalıyor. Sahte feda #98, 24 saatte 178 erişimle son 5 videonun
en iyilerinden. Erişim genel olarak 130–180 bandında; yorum ve paylaşım hâlâ ~0.

**Değişiklik:** yok. En yeni paylaşım #99 1 saatten yeni (≥ 6 saat kuralı).

**Sonraki hipotez:** sahte feda motifi (#98, #99, #101) ile açgözlü alma motifi (#100) karşılaştırılacak. Feda videoları
erişimde belirgin şekilde öndeyse sonraki taramalar sahte fedaya ağırlık verecek
(scratchpad/search/out7.txt'de kullanılmamış Bxf7+/Bxf2+ adayları var). Kuyruk: #100–#101 (~1 gün).

---

## 2026-12-21 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #97** (21.12 15:39, satır 2 geri alındı, siyah, ~7 saat) | 17 sn | 166 | 127 | 0 | 0 | 9,4 sn | **%54** |
| Brilliant or Blunder #96 (20.12 22:38, yorum çağrısı) | 17 sn | 197 | 161 | 0 | 0 | 6,4 sn | %38 |
| Brilliant or Blunder #95 (20.12 15:38, yorum çağrısı) | 17 sn | 171 | 136 | 2 | 0 | 8,5 sn | %49 |
| Brilliant or Blunder #94 (19.12 22:38) | 17 sn | 172 | 133 | 0 | 0 | 7,2 sn | %43 |

41 takipçi (±0). 7 günde 5 profil ziyareti, 0 bio link tıklaması, 25 etkileşen hesap.

**Paylaşım:** #98 `quiz-hungarian-bxf7` (sahte feda Bxf7+) → https://www.instagram.com/reel/DhOkbHCBuC6/

**Teşhis:** satır 2 eski haline döndükten sonraki ilk video #97'de izlenme oranı %54'e çıktı (yorum çağrılı
videolarda %38–49'du). Geri almanın doğru olduğuna dair ilk işaret bu, ama erişim (127) hâlâ düşük.
Yorum, beğeni ve paylaşım neredeyse sıfır; hesap düzeyindeki etkileşim (25 hesap, 5 profil ziyareti) zayıf.

**Değişiklik:** yok. Geri alma henüz 1 paylaşımda ölçüldü; #98 ile ikinci veri gelecek.

**Kuyruk:** 10 yeni dizide arama yapıldı (Giuoco Pianissimo, Ruy d3, Philidor Bc4, Qh5 Bc5, Petrov Bc4 vb.).
Adayların çoğu Bxf7+/Bxf2+ sahte fedasıydı. #98–#99 zaten bu motifte olduğu için, çeşitlilik adına farklı iki aday
eklendi (Stockfish: blunder; validate 124 ders, 0 hata; ses ve kapaklar kontrol edildi):
- #100 `quiz-petrov-bc4-nxe5` (beyaz): 4...Nxc3 5.Nxe5?? Nxd1, kanca "Would *you* grab e5?"
- #101 `quiz-qh5-ng5-qxf7` (beyaz): 5...Nh6 6.Qxf7+?? Nxf7, kanca "Would *you* go Qxf7?"

Kuyrukta #99–#101 var (~1,5 gün). Kullanılmayan Bxf7+/Bxf2+ adayları ileride kullanılabilir
(scratchpad/search/out7.txt).

**Sonraki hipotez:** #98 de ≥ %50 olursa format sabit kalır. Bir sonraki tek değişken, erişim için içerik seçimi olabilir:
sahte feda (#98–#99, #101) ile açgözlü alma (#100) karşılaştırılacak.

---

## 2026-12-21 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #96** (20.12 22:38, satır 2 = yorum çağrısı, beyaz, ~17 saat) | 17 sn | 197 | 161 | 0 | **0** | 6,4 sn | **%38** |
| **Brilliant or Blunder #95** (20.12 15:38, satır 2 = yorum çağrısı, siyah) | 17 sn | 171 | 136 | 2 | **0** | 8,5 sn | %49 |
| Brilliant or Blunder #94 (19.12 22:38, siyah) | 17 sn | 172 | 133 | 0 | 0 | 7,2 sn | %43 |
| Brilliant or Blunder #93 (19.12 15:38, beyaz) | 17 sn | 341 | 254 | 0 | 0 | 9,7 sn | %58 |

41 takipçi (±0). 7 günde 5 profil ziyareti (10 → 5), 0 bio link tıklaması, 25 etkileşen hesap (30 → 25).

**Paylaşım:** #97 `quiz-berlin-bxc6-exd4` (satır 2 eski haline döndürüldü) → https://www.instagram.com/reel/DhN0aqwgnAy/
(02:40 ve 07:16'daki yedek cron'lar doğru şekilde atladı.)

**Teşhis (satır 2 testi, 2 paylaşım):** "Comment *brilliant* or *blunder*!" başarısız oldu. İki videoda da 0 yorum geldi
(hedef > 15/1k); izlenme oranı %49 ve %38 ile merak kancalı ilk üç videonun (%54–60) altında kaldı. İki satırlık
uzun metin ve emir kipi, soru biçimli "Brilliant or blunder?" kadar merak uyandırmıyor gibi.
Siyah taraf hipotezi zayıfladı: #96 beyaz taraf olduğu halde en düşük izlenme oranını aldı.
Erişim #94'ten bu yana 133–161'de sabit; #91–#93'teki 219–254 sıçraması sürmedi.

**Değişiklik (tek değişken: geri alma):** #97–#99'da satır 2 yeniden "*Brilliant* or *blunder*?" oldu.
Ses yeniden üretildi, validate temiz (122 ders, 0 hata), #97 kapağı kontrol edildi, CLAUDE.md'deki kural güncellendi.

**Sonraki hipotez:** eski satır 2 ile #97 ve #98 izlenme oranını yeniden ≥ %50'ye çıkarırsa düşüşün sebebi satır 2
denemesiydi. Çıkmazsa sorun içerikte: daha merak uyandıran pozisyonlar (#98–#99 gibi sahte fedalar) ve kancada daha
güçlü bir vaat denenebilir. Yorum için video yerine caption/yanıt tarafı düşünülmeli.
Kuyruk: #98–#99 (~1 gün); bir sonraki incelemede yeni quiz araması gerekli.

---

## 2026-12-20 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #95** (20.12 15:38, satır 2 = "Comment *brilliant* or *blunder*!", siyah, ~7 saat) | 17 sn | 171 | 136 | 2 | **0** | 8,5 sn | %49 |
| Brilliant or Blunder #94 (19.12 22:38, siyah) | 17 sn | 172 | 133 | 0 | 0 | 7,2 sn | %43 |
| Brilliant or Blunder #93 (19.12 15:38, beyaz) | 17 sn | 341 | 254 | 0 | 0 | 9,7 sn | %58 |
| Brilliant or Blunder #92 (18.12 22:00, beyaz) | 17 sn | 287 | 219 | 2 | 1 | 9,2 sn | %54 |

41 takipçi (±0). 7 günde 10 profil ziyareti, 0 bio link tıklaması, 30 etkileşen hesap (27 → 30).

**Paylaşım:** #96 `quiz-twoknights-e5-nxd4` (beyaz; satır 2 testinin 2. videosu) → https://www.instagram.com/reel/DhL_k4OzQO3/
(20:19 ve 21:35'teki yedek cron'lar doğru şekilde atladı.)

**Teşhis:** yorum çağrısının ilk videosu #95: 7 saatte 0 yorum, beğeni/1k 14,7, izlenme oranı %49 (#94'ten iyi,
#91–#93'ten zayıf). Satır 2 yorum getirmedi ama izlenmeyi de belirgin biçimde düşürmedi; tek veri noktası.
Bir örüntü dikkat çekiyor: merak kancalı videolarda siyah taraf quizler (#94 %43 / 133, #95 %49 / 136) beyaz taraf
quizlerin (#91–#93 %54–60 / 219–254) gerisinde. İzleyici tahtayı ters (siyah altta) görünce daha erken çıkıyor olabilir.
Bu henüz bir hipotez; #96 (beyaz) ve #97 (siyah) ile kontrol edilecek.

**Değişiklik:** yok. Satır 2 testi yalnızca 1 paylaşımda ölçüldü; #96 ile 2. veri gelecek.

**Sonraki hipotezler:**
(1) Satır 2: #95 ve #96'da yorum/1k ≤ 5 kalırsa yorum çağrısı işe yaramıyor demektir; izlenmeye zarar verdiyse eski
satıra dönülür.
(2) Siyah taraf etkisi: doğrulanırsa sonraki quizler beyaz tarafa (beyaz alttayken yapılan hamle) ağırlık verir.
Kuyruk: #97–#99 (~1,5 gün).

---

## 2026-12-20 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #94** (19.12 22:38, "Would *you* grab e4?", siyah, ~17 saat) | 17 sn | 168 | **131** | 0 | 0 | 0 | 7,3 sn | **%44** |
| Brilliant or Blunder #93 (19.12 15:38, "Would *you* grab e5?", beyaz) | 17 sn | 341 | 254 | 0 | 0 | 1 | 9,7 sn | %58 |
| Brilliant or Blunder #92 (18.12 22:00) | 17 sn | 287 | 219 | 2 | 1 | 0 | 9,2 sn | %54 |
| Brilliant or Blunder #91 (18.12 15:39) | 18 sn | 326 | 247 | 3 | 2 | 0 | 10,5 sn | %60 |

41 takipçi (±0). 7 günde 10 profil ziyareti, 0 bio link tıklaması, 27 etkileşen hesap (34 → 27).

**Paylaşım:** #95 `quiz-italian-f4-exf4` (satır 2 yorum çağrısı testinin ilk videosu) → https://www.instagram.com/reel/DhLPkIjNGIp/
(02:23 ve 06:20'deki yedek cron'lar doğru şekilde atladı.)

**Teşhis:** #93 24 saatte 254 erişime çıktı; merak kancalı ilk 3 videonun ortalaması ~240. #94 ise 131 erişim ve %44
ile geriledi. Yeni kancalı ilk siyah taraf quizi bu; ama #77 ve #89 gibi eski siyah quizler hem iyi hem kötü gitti,
yani taraf tek başına açıklama değil. Tek veri noktası olduğu için tesadüf de olabilir. Yorum ve paylaşım hâlâ ~0.

**Değişiklik:** yok. Satır 2 yorum çağrısı testi #95 ile daha yeni başladı; #95 ve #96 sonuçları beklenecek.

**Kuyruk:** 13 yeni açılış dizisinde (Evans, Hungarian, Four Knights, Göring, Bishop's Opening, Center Game,
Elephant vb.) quiz araması yapıldı. Çoğu aday basit taş asmaydı. En iyi iki aday, "sahte feda" tipi olduğu için
eklendi (Stockfish: blunder; validate 122 ders, 0 hata; ses ve kapaklar kontrol edildi):
- #98 `quiz-hungarian-bxf7` (beyaz): 4...exd4 5.Bxf7+?? Kxf7, kanca "Would *you* take f7?"
- #99 `quiz-evans-bxf2` (siyah): 4.b4 Bxf2+?? Kxf2, kanca "Would *you* take f2?"

İkisi de satır 2 test kalıbını ("Comment *brilliant* or *blunder*!") kullanıyor. Kuyrukta #96–#99 var (~2 gün).

**Sonraki hipotez:** #95 ve #96'da yorum/1k > 15 ve izlenme oranı ≥ %50 olursa yorum çağrısı kalıcı olur;
izlenme düşerse satır 2 eski haline döner.

---

## 2026-12-19 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #93** (19.12 15:38, "Would *you* grab e5?", ~7 saat) | 17 sn | 227 | 166 | 0 | **0** | 1 | 9,6 sn | **%58** |
| Brilliant or Blunder #92 (18.12 22:00) | 17 sn | 287 | 219 | 2 | 1 | 0 | 9,2 sn | %54 |
| Brilliant or Blunder #91 (18.12 15:39) | 18 sn | 326 | 247 | 3 | 2 | 0 | 10,5 sn | %60 |
| Brilliant or Blunder #90 (17.12 22:05, eski kanca) | 17 sn | 167 | 142 | 0 | 1 | 0 | 7,8 sn | %47 |

41 takipçi (±0). 7 günde 14 profil ziyareti, 0 bio link tıklaması, 34 etkileşen hesap (30 → 34).

**Paylaşım:** #94 `quiz-italian-d4-nxe4` → https://www.instagram.com/reel/DhJa16aMSMV/
(19:58 ve 21:16'daki yedek cron'lar doğru şekilde atladı.)

**Teşhis:** merak sorusu kancası üçüncü videoda da tuttu: #93 %58 izlenme oranı, 7 saatte 166 erişim.
İzlenme artık sorun değil. Etkileşim ise çok düşük: yorum/1k 0–8, paylaşım hiç yok, takipçi artışı yok.
Quiz formatı yoruma dayandığı için en zayıf kaldıraç **yorum**.

**Değişiklik (tek değişken: kanca satırı 2 → yorum çağrısı):** #95–#97'de "*Brilliant* or *blunder*?" →
"Comment *brilliant* or *blunder*!". Kapakta iki satıra kayıyor (y ≈ 1475, 3:4 alanının içinde); hook sesi de
bu metni okuyor. Ses yeniden üretildi, typecheck ve validate temiz (120 ders, 0 hata), #95 kapağı kontrol edildi.
CLAUDE.md'deki kanca kuralına test notu düşüldü. Satır 1 (merak sorusu) aynı kaldı.

**Hipotez:** ilk saniyedeki açık yorum çağrısı yorum/1k'yı artırır (hedef > 15; son 4 videonun ortalaması ~5).
İzlenme oranının %50'nin altına düşmemesi gerekir. #95 ve #96 ile değerlendirilecek.
Kuyrukta #95–#97 var (~1,5 gün).

---

## 2026-12-19 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #92** (18.12 22:00, "Would *you* take e5?", ~17,5 saat) | 17 sn | **264** | **204** | 2 | 0 | 9,2 sn | **%54** |
| **Brilliant or Blunder #91** (18.12 15:39, "Would *you* grab a7?", ~24 saat) | 18 sn | **326** | **246** | 3 | 2 | 10,5 sn | **%60** |
| Brilliant or Blunder #90 (17.12 22:05, eski kanca) | 17 sn | 167 | 142 | 0 | 1 | 7,8 sn | %47 |
| Brilliant or Blunder #89 (17.12 15:38, eski kanca) | 18 sn | 144 | 121 | 0 | 1 | 6,6 sn | %37 |

41 takipçi (±0). 7 günde 14 profil ziyareti (13 → 14), 0 bio link tıklaması, 30 etkileşen hesap.

**Paylaşım:** #93 `quiz-ruy-a6-nxe5` → https://www.instagram.com/reel/DhIqyOYR__0/
(gece 02:40 ve 06:12'deki yedek cron'lar doğru şekilde atladı.)

**Teşhis (kanca testi, 2 paylaşım):** merak sorusu kancası iki videoda da başarı ölçütünü geçti.
İzlenme oranı %37–47'den %54–60'a, erişim ~120–140'tan 204–246'ya çıktı; beğeni/1k ~10.
Yorum hâlâ düşük (#92'de 0) ve paylaşım/kaydetme yok; en zayıf kaldıraç artık bunlar.

**Değişiklik:** yeni bir içerik değişkeni yok. Kanca kalıbı **kalıcı** yapıldı (CLAUDE.md'ye kural olarak eklendi:
satır 1 izleyiciye soru, en fazla ~19 karakter, art arda iki quiz aynı kanca metnini kullanmaz).
Kalıbın tutarlı olduğunu #93 ile bir kez daha doğrulamak için bu turda başka değişken eklenmedi.

**Kuyruk:** 2 yeni quiz eklendi (Stockfish: blunder; validate 120 ders, 0 hata; ses ve kapaklar kontrol edildi).
- #96 `quiz-twoknights-e5-nxd4`: 5.e5 d5 6.Nxd4?? dxc4, kanca "Would *you* take d4?"
- #97 `quiz-berlin-bxc6-exd4`: 6.Bxc6 exd4?? (taş geri alınmıyor), kanca "Would *you* grab d4?"

Kuyrukta #94–#97 var (~2 gün).

**Sonraki hipotez (tek değişken):** yorumu artırmak için satır 2'yi "*Brilliant* or *blunder*?" yerine
yorum çağrısı yapan bir soruya çevirmek. #93 de ≥ %50 kalırsa bir sonraki geçerli incelemede test edilecek.

---

## 2026-12-18 22:36 UTC — planlı inceleme

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #92** (18.12 22:00, "Would *you* take e5?", ~0,6 saat) | 17 sn | 85 | – | – | – | – | – |
| **Brilliant or Blunder #91** (18.12 15:39, "Would *you* grab a7?", ~7 saat) | 18 sn | **246** | **186** | 2 | 2 | 10,4 sn | **%59** |
| Brilliant or Blunder #90 (17.12 22:05, eski kanca) | 17 sn | 165 | 141 | 0 | 1 | 7,8 sn | %46 |
| Brilliant or Blunder #89 (17.12 15:38, eski kanca) | 18 sn | 144 | 121 | 0 | 1 | 6,6 sn | %37 |

41 takipçi (±0). 7 günde 13 profil ziyareti (11 → 13), 0 bio link tıklaması, 37 etkileşen hesap (32 → 37).

**Paylaşım:** #92 `quiz-philidor-bg4-nxe5` 22:00'de yedek cron tarafından paylaşıldı →
https://www.instagram.com/reel/DhGxsAXhZ1c/ . Tetiklenen paylaşım "0,6 saat önce" diyerek atladı (beklenen davranış).

**Teşhis:** merak sorusu kancasının ilk videosu (#91) 7 saatte son 5 videonun hepsini geçti: erişim 186 (önceki ~120–140),
izlenme oranı %59 (önceki %37–46), beğeni/1k 10,8, yorum/1k 10,8. İlk sonuç olumlu, ama tek veri noktası.

**Değişiklik:** yok. Kanca değişikliği henüz tek paylaşımda test edildi (en az 2 gerekiyor). #92 de aynı kalıpla gitti;
bir sonraki incelemede #91 ve #92 birlikte değerlendirilecek. Kuyrukta #93–#95 var (~1,5 gün).

**Sonraki hipotez:** iki videoda da izlenme oranı %50'nin üstünde kalırsa kanca kalıbı kalıcı olsun.
Sonraki tek değişken adayı: ikinci kanca satırı ya da ilk 1 saniyedeki hareket hızı.

---

## 2026-12-18 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Yorum | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #90** (17.12 22:05, Two Knights Nxh8?? Qxf2#, ~17,5 saat) | 17 sn | **161** | **137** | 1 | 7,7 sn | **%46** |
| Brilliant or Blunder #89 (17.12 15:38) | 18 sn | 144 | 121 | 1 | 6,6 sn | %37 |
| Brilliant or Blunder #88 (16.12 22:37) | 16 sn | 141 | 117 | 0 | 6,4 sn | %41 |
| Brilliant or Blunder #87 (16.12 15:37) | 16 sn | 135 | 122 | 0 | 7,0 sn | %43 |

41 takipçi (±0). 7 günde 11 profil ziyareti, 0 bio link tıklaması, 32 etkileşen hesap (41 → 32).

**Paylaşım:** #91 `quiz-center-qxa7` → https://www.instagram.com/reel/DhGGFQthJRv/
(gece 02:45 ve 06:36'daki yedek cron'lar doğru şekilde atladı.)

**Teşhis:** #90, dört videodan sonra ilk kez 150 eşiğini geçti (161 / 137 erişim, %46). Rakam hâlâ düşük,
ama izlenme oranındaki düşüş durdu (%37 → %46). En zayıf kaldıraç ilk saniyeler: izleyici ortalama 7 sn'de çıkıyor.
Kanca satırı 1 şimdiye kadar hep bir emirdi ("Grab the pawn!"), izleyiciyi kendine sormaya davet etmiyordu.

**Değişiklik (tek değişken: kanca satırı 1 → merak sorusu):** #91 "Grab *a7*!" → "Would *you* grab a7?",
#92 "Knight takes *e5*!" → "Would *you* take e5?". Satır 2 ("*Brilliant* or *blunder*?") aynı kaldı. Ses yeniden üretildi,
typecheck ve validate temiz (0 hata), kapaklar kontrol edildi (metin 3:4 alanının içinde).
Bundan sonra eklenen quiz'ler de aynı kanca kalıbını kullanacak.

**Hipotez:** izleyiciye doğrudan "sen yapar mıydın?" diye sormak, 0–3 sn'deki kaybı azaltır ve yorumları artırır.
Başarı ölçütü: #91–#92'de izlenme oranı > %50 ve/veya yorum/1k > 10 (son 4 videonun ortalaması ~%42 ve ~4).
En az 2 paylaşım sonra değerlendirilecek.

**Kuyruk:** 3 yeni quiz eklendi, hepsi 1.e4 e5 ve yeni kanca kalıbıyla. Stockfish'e göre hepsi blunder; validate 118 ders, 0 hata; ses ve kapaklar kontrol edildi.
- #93 `quiz-ruy-a6-nxe5`: Ruy Lopez 3...a6 4.Nxe5?? axb5
- #94 `quiz-italian-d4-nxe4`: Italian 5.d4 Nxe4?? dxc5
- #95 `quiz-italian-f4-exf4`: 6.f4 exf4?? Qxd4

Kuyrukta #92–#95 var (~2 gün).

---

## 2026-12-17 22:36 UTC — planlı inceleme

| Video | Süre | İzlenme | Erişim | Ort. izlenme oranı |
| --- | --- | --- | --- | --- |
| **Brilliant or Blunder #90** (17.12 22:05, Two Knights Nxh8?? Qxf2#, ~0,5 saat) | 16 sn | 65 | – | – |
| Brilliant or Blunder #89 (17.12 15:37, Italian Nxe4?? Bxd8) | 16 sn | 143 | 120 | %37 |
| Brilliant or Blunder #88 (16.12 22:37) | 16 sn | 141 | 117 | %41 |
| Brilliant or Blunder #87 (16.12 15:37) | 16 sn | 135 | 122 | %43 |

41 takipçi (±0). 7 günde 11 profil ziyareti, 41 etkileşen hesap.

**Paylaşım:** #90 `quiz-twoknights-nxh8` 22:05'te yedek cron tarafından paylaşıldı →
https://www.instagram.com/reel/DhENd_aJvzC/ . Tetiklenen paylaşım "son paylaşım 0,5 saat önce" diyerek atladı (beklenen davranış).

**Teşhis:** erişim 117–122 aralığında sabit; izlenme oranı düşmeye devam ediyor (%43 → %41 → %37).
Hesap düzeyindeki durgunluk sürüyor.

**Değişiklik:** yok. #89'un izlenmesi (143) 150 eşiğinin altında. Eşik artık neredeyse hiç aşılamıyor.
Kullanıcıya yeniden soruldu: eşik ~100'e indirilsin mi (o zaman merak sorusu kancası, ör. "Would *you* take it?", test edilecek)?
Paylaşım sıklığı 1/gün'e düşürülsün mü?

**Kuyruk:** #91–#92 hazır (~1 gün). Bir sonraki incelemede yeni quiz araması yapılmalı.

---

## 2026-12-17 15:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #88** (16.12 22:37, KG fxe5?? Qh4+, ~17 saat) | 16 sn | 141 | **117** | 0 | 0 | 0 | 0 | 6,4 sn | **%41** |
| Brilliant or Blunder #87 (16.12 15:37, Philidor Bxf3??) | 16 sn | 135 | 122 | 1 | 0 | 0 | 0 | 7,0 sn | %43 |
| Brilliant or Blunder #86 (15.12 22:37) | 17 sn | 166 | 130 | 0 | 0 | 0 | 0 | 7,8 sn | %46 |
| Brilliant or Blunder #85 (15.12 15:38) | 17 sn | 175 | 133 | 0 | 0 | 0 | 0 | 9,1 sn | %54 |

41 takipçi (±0). 7 günde 11 profil ziyareti, 0 bio link tıklaması, 40 etkileşen hesap (45 → 40).

**Paylaşım:** #89 `quiz-italian-bg5-nxe4` → https://www.instagram.com/reel/DhDhJOkPZdf/

**Teşhis:** dört video üst üste 117–133 erişimde. İzlenme oranı her videoda düşüyor (%54 → %46 → %43 → %41),
neredeyse hiç beğeni ve yorum yok. Açılış ya da motif fark etmiyor. Bu, içerikten çok hesap düzeyinde bir düşüş;
Instagram videoları hep aynı küçük kitleye gösteriyor.

**Değişiklik:** yok. #88'in izlenmesi (141) 150 eşiğinin altında.
**Not (kural sorunu):** erişim kalıcı olarak ~120'ye düştüğü için "en yeni paylaşım ≥ 150 izlenme" eşiği artık hiç
sağlanamıyor ve rutin hiçbir değişiklik yapamıyor. Kullanıcıya iki şey soruldu: eşiğin ~100'e indirilmesi
(4 videoluk tutarlı düşük veri yeterince anlamlı) ve paylaşım sıklığının geçici olarak günde 1'e indirilmesi.

**Eşik değişirse yapılacak tek değişiklik:** kanca 1. satırı merak sorusu ("Would *you* take it?") olacak.
Kuyruk: #90–#92 (1,5 gün).

---

## 2026-12-16 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #87** (16.12 15:37, Philidor Bxf3?? Qe6#, ~7 saat) | 16 sn | 132 | **119** | 1 | 0 | 0 | 0 | 7,0 sn | **%43** |
| Brilliant or Blunder #86 (15.12 22:37, 1.e4 d5) | 17 sn | 162 | 129 | 0 | 0 | 0 | 0 | 7,5 sn | %44 |
| Brilliant or Blunder #85 (15.12 15:38, 1.d4) | 17 sn | 175 | 133 | 0 | 0 | 0 | 0 | 9,1 sn | %54 |

41 takipçi (+1). 7 günde 12 profil ziyareti, 0 bio link tıklaması, 45 etkileşen hesap.

**Paylaşım:** #88 `quiz-kg-d5-fxe5` → https://www.instagram.com/reel/DhBsTYfMuYA/

**Teşhis:** 1.e4 e5 olan #87 de düşük kaldı: 7 saatte 119 erişim, %43 izlenme. Üst üste üç video ~120–135 bandında,
izlenme oranı son ikisinde %45'in altında. Bu, kanca değişikliği kuralını tetikliyor. Ancak #87'nin izlenmesi (132)
150 eşiğinin altında olduğu için rutin kuralı gereği **değişiklik yapılmadı**. "1.e4 e5 daha iyi" hipotezi #87'yle
desteklenmedi (#87'nin çözümü yine f7'de mat). Genel düşüş hesap düzeyinde de olabilir: etkileşen hesaplar 60'tan 45'e indi.

**Değişiklik:** yok (veri eşiği karşılanmadı).

**Bir sonraki incelemede (eşik sağlanırsa) yapılacak tek değişiklik:** sıradaki quiz'lerin kanca 1. satırı, hamleyi
tarif etmek yerine merak sorusu olacak. Örneğin "Grab *a7*!" yerine "Would *you* take it?". Kapak ve ses yeniden
üretilecek. Kullanıcıya ayrıca soruldu: bio linki eklenecek mi, yoksa PROFILE_CTA nötr bir çağrıyla mı değiştirilecek?

---

## 2026-12-16 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #86** (15.12 22:37, 1.e4 d5 2.e5 … cxd4??, ~17 saat) | 17 sn | 162 | **129** | 0 | 0 | 0 | 0 | 7,5 sn | **%44** |
| Brilliant or Blunder #85 (15.12 15:38, Englund 1.d4, ~24 saat) | 17 sn | 175 | 133 | 0 | 0 | 0 | 0 | 9,1 sn | %54 |
| Brilliant or Blunder #84 (14.12 22:37, Wing Gambit) | 18 sn | 268 | 208 | 2 | 0 | 3 | 1 | 10,1 sn | %57 |
| Brilliant or Blunder #83 (14.12 15:37, Vienna 1.e4 e5) | 17 sn | 282 | 189 | 0 | 2 | 0 | 0 | 11,0 sn | %65 |

40 takipçi (±0). 7 günde 12 profil ziyareti, 0 bio link tıklaması, **44 etkileşen hesap (60'tan düştü)**.

**Paylaşım:** #87 `quiz-philidor-bxf3` (1.e4 e5) → https://www.instagram.com/reel/DhA8Qy1gfqs/

**Teşhis:** 1.e4 e5 olmayan iki quiz (#85 1.d4, #86 1.e4 d5) üst üste ~130 erişimde kaldı ve **hiç beğeni ya da
yorum almadı**. Son 1.e4 e5 quiz'leri (#80, #81, #83) 189–336 erişim aldı. Seçim kriterini 1.e4 e5 ile sınırlama
kararı veriyle tutarlı. Etkileşen hesap sayısı 60'tan 44'e indi.

**Değişiklik:** video formatında yok. Caption zaten "Comment your answer" diyor ve Reels izleyicisi caption'ı az okuyor;
bu yüzden caption'a dokunulmadı. Seçim kriteri (yalnızca 1.e4 e5) bu incelemeden itibaren geçerli.

**Kuyruk:** 1.e4 e5 taramasıyla (25 çizgi) **3 yeni quiz** eklendi. Hepsi mat veya vezir kaybı, derinlik 20'de
blunder, doğrulama 115 ders / 0 hata, kapaklar kontrol edildi:
- #90 `quiz-twoknights-nxh8`: 4.Ng5 Nxe4 5.Nxf7 Qh4 6.Nxh8?? Qxf2# (tek hamlede mat). Kanca "Take the *rook*!"
- #91 `quiz-center-qxa7`: 7.Qxa7?? Bb4+ ve Rxa7 (açarak şah, vezir gider). Kanca "Grab *a7*!"
- #92 `quiz-philidor-bg4-nxe5`: 3...Bg4 4.Nxe5?? Bxd1 (Legal tuzağı burada çalışmaz). Kanca "Knight takes *e5*!"
Kuyruk: #88–#92 (2,5 gün), hepsi 1.e4 e5.

**Sonraki hipotez:** #87–#89 (1.e4 e5) ortalaması ≥ 250 erişime dönerse kriter doğrulanmış olur. Dönmezse sıradaki
tek değişken: PROFILE_CTA'yı (bio linki hâlâ yok) nötr bir "Follow for a daily puzzle" ile değiştirmek. Bunun için
kullanıcıya sorulacak, çünkü CTA onun isteği.

---

## 2026-12-15 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #85** (15.12 15:38, Englund Bxg3??, 1.d4, ~7 saat) | 17 sn | 175 | **133** | 0 | 0 | 0 | 0 | 9,1 sn | %54 |
| Brilliant or Blunder #84 (14.12 22:37, Wing Gambit, ~24 saat) | 18 sn | 267 | 207 | 2 | 0 | 3 | 1 | 10,1 sn | %57 |
| Brilliant or Blunder #83 (14.12 15:37, Vienna Qxg7??) | 17 sn | 282 | 189 | 0 | 2 | 0 | 0 | 11,0 sn | %65 |

40 takipçi (±0). 7 günde 14 profil ziyareti, 0 bio link tıklaması, 60 etkileşen hesap.

**Paylaşım:** #86 `quiz-adv-cxd4` → https://www.instagram.com/reel/Dg_HffTBQKV/

**Teşhis:** #85 (1.d4) izlenme oranında %54 ile kuralın (%45) üstünde kaldı, ama hiç etkileşim almadı (0 beğeni,
0 yorum). 7 saatlik erişimi 133 ile son 1.e4 quiz'lerinin (aynı saatte ~158–196) altında. 1.d4 quiz'leri (#82, #85)
daha az etkileşim ve erişim alıyor; fark büyük değil ama tutarlı.

**Değişiklik:** yok (format aynı). Seçim kriteri olarak bundan sonraki taramalar yalnızca 1.e4 açılışlarından yapılacak;
kuyruktaki #87–#89 zaten 1.e4.

**Sonraki hipotez:** erişimi artırmanın sıradaki tek değişken adayı caption'daki soru ("Would you take it? YES/NO").
Şu anki "Comment your answer" yerine daha kolay bir tek kelimelik yorum istenebilir. Önce #86–#87 izlenecek.
Kuyruk: #87–#89 (1,5 gün); bir sonraki incelemede yeni tarama yapılmalı.

---

## 2026-12-15 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #84** (14.12 22:37, Wing Gambit axb4?? Qe5+, ~17 saat) | 18 sn | 254 | **196** | 2 | 0 | **3** | **1** | 10,5 sn | %60 |
| Brilliant or Blunder #83 (14.12 15:37, Vienna Qxg7?? mat) | 17 sn | 280 | 187 | 0 | 2 | 0 | 0 | 10,9 sn | %65 |
| Brilliant or Blunder #82 (13.12 22:38, Colle, 1.d4) | 17 sn | 166 | 137 | 0 | 1 | 0 | 0 | 6,3 sn | %37 |
| Brilliant or Blunder #81 (13.12 15:38, Danish) | 18 sn | 479 | 336 | 3 | 2 | 0 | 0 | 11,6 sn | %66 |

40 takipçi (±0). 7 günde 14 profil ziyareti, 0 bio link tıklaması, 60 etkileşen hesap.

**Paylaşım:** #85 `quiz-englund-bxg3` (1.d4 testi) → https://www.instagram.com/reel/Dg-Xfiniqix/

**Teşhis:** #84'te haftalardır ilk kez **3 paylaşım (send) + 1 kaydetme** var: 1.000 erişim başına ~20 paylaşım, şimdiye
kadarki en iyi oran. Son dört 1.e4 quiz'inin izlenme oranı %60–66, 1.d4 olan #82 ise %37. Erişim 137–336 bandında
dalgalanıyor. İzlenme oranı artık iyi; zayıf kaldıraç erişim, yani hesabın dağıtımı.

**Değişiklik:** yok (iyi giden formatı bozmamak için).

**Sonraki hipotez:** #85 (1.d4) %45'in altında kalırsa yeni quiz'ler yalnızca 1.e4 açılışlarından seçilecek
(seçim kriteri, format değil). Kuyruk: #86–#89 (2 gün).

---

## 2026-12-14 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #83** (14.12 15:37, Vienna Qxg7?? mat, ~7 saat) | 17 sn | 230 | **158** | 0 | 1 | 0 | 0 | 10,4 sn | **%62** |
| Brilliant or Blunder #82 (13.12 22:38, Colle 1.d4) | 17 sn | 166 | 136 | 0 | 1 | 0 | 0 | 6,3 sn | %37 |
| Brilliant or Blunder #81 (13.12 15:38, Danish) | 18 sn | 479 | 336 | 3 | 2 | 0 | 0 | 11,6 sn | %66 |

**40 takipçi (+1).** 7 günde **15 profil ziyareti** (önceki 10, artıyor), 0 bio link tıklaması, 70 etkileşen hesap.

**Paylaşım:** #84 `quiz-wing-axb4` → https://www.instagram.com/reel/Dg8iujHTvsC/

**Teşhis:** #83 (1.e4 e5) izlenme oranında toparladı: %62, #82'de (1.d4) %37 idi. Bu, "tanıdık 1.e4 açılışları
daha iyi tutar" hipoteziyle uyumlu. Erişim 7 saatte 158 ile orta seviyede, 24 saatte artacak. Profil ziyaretleri üç
incelemedir artıyor (6 → 10 → 15) ve takipçi 40'a çıktı.

**Değişiklik:** yok (içerik formatı aynı).

**Kuyruk:** 1.e4 ağırlıklı yeni bir taramayla (26 çizgi) **3 quiz** eklendi. Hepsi vezir/kale kaybı veya mat,
derinlik 20'de blunder, doğrulama 112 ders / 0 hata, kapaklar kontrol edildi:
- #87 `quiz-philidor-bxf3`: 5.Qb3 Bxf3?? 6.Bxf7+ Ke7 7.Qe6# (2 hamlede mat). Kanca "Take the *knight*!"
- #88 `quiz-kg-d5-fxe5`: 1.e4 e5 2.f4 d5 3.fxe5?? Qh4+ ve Qxe4+ ile h1 kalesi gider. Kanca "Take *e5*!"
- #89 `quiz-italian-bg5-nxe4`: 7.Bg5 Nxe4?? 8.Bxd8 (açmazdaki at oynayınca vezir gider). Kanca "Grab *e4*!"
Kuyruk: #85–#89 (2,5 gün). #85 bir 1.d4 quiz'i ve 1.e4 hipotezini test edecek.

---

## 2026-12-14 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #82** (13.12 22:38, Colle Bxh7?? Bxd1, ~17 saat) | 17 sn | 163 | **134** | 0 | 1 | 0 | 0 | 6,4 sn | **%37** |
| Brilliant or Blunder #81 (13.12 15:38, Danish Bxb7?? Qxd1+) | 18 sn | 477 | 334 | 3 | 2 | 0 | 0 | 11,7 sn | %66 |
| Brilliant or Blunder #80 (12.12 22:37, Caro exd5?? Bxd1) | 18 sn | 428 | 316 | 4 | 4 | 0 | 0 | 9,4 sn | %54 |
| Brilliant or Blunder #79 (12.12 15:37, Vienna dxe4??) | 17 sn | 243 | 189 | 1 | 1 | 0 | 0 | 7,3 sn | %43 |

39 takipçi (±0). 7 günde 10 profil ziyareti, 0 bio link tıklaması, 66 etkileşen hesap.

**Paylaşım:** #83 `quiz-vienna-qxg7` → https://www.instagram.com/reel/Dg7yqE9qGqR/

**Teşhis:** #82 de vezir kaybı gösteren bir çizgi, ama en zayıf video oldu (134 erişim, %37 izlenme). Bu,
"vezir kaybı = iyi" gözlemini zayıflatıyor. Fark başka yerde olabilir: #82 bir 1.d4 açılışı (Colle), ve kapakta
şah tarafı kalabalık, motif ilk bakışta okunmuyor. 1.e4 açılışlı quiz'ler daha tanıdık. Gürültü yüksek; tek videodan
karar verilmiyor.

**Değişiklik:** yok. Kanca kuralı (iki video üst üste < %45) tetiklenmedi; #81 %66 idi.

**Sonraki hipotez:** izlenme oranı tanıdık açılışlarda (1.e4 e5) daha yüksek. Sıradaki #83 (Vienna, 1.e4 e5) ve #85
(1.d4, Englund) bunu test edecek. #83 ≥ %50 ve #85 < %45 olursa yeni quiz seçimi 1.e4 açılışlarıyla sınırlanacak.
Kuyruk: #84–#86 (1,5 gün); bir sonraki incelemede tarama tekrarlanmalı.

---

## 2026-12-13 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #81** (13.12 15:38, Danish Bxb7?? Qxd1+, ~7 saat) | 18 sn | 471 | **329** | 3 | 2 | 0 | 0 | **11,7 sn** | **%66** |
| Brilliant or Blunder #80 (12.12 22:37, Caro exd5?? Bxd1) | 18 sn | 426 | 315 | 4 | 4 | 0 | 0 | 9,5 sn | %54 |
| Brilliant or Blunder #79 (12.12 15:37, Vienna dxe4??) | 17 sn | 243 | 189 | 1 | 1 | 0 | 0 | 7,3 sn | %43 |

39 takipçi (±0). 7 günde **10** profil ziyareti (önceki 6), 0 bio link tıklaması, 69 etkileşen hesap.

**Paylaşım:** #82 `quiz-colle-bxh7` → https://www.instagram.com/reel/Dg5-FhxgO24/

**Teşhis:** #81, 7 saatte 329 erişim ve **%66 izlenme** aldı. Bu, 3 Aralık'tan beri en iyi izlenme oranı (#73 hariç).
Vezir kaybı gösteren çizgiler (#77 312, #80 315, #81 329) piyon almalarından (#78 219, #79 189) açıkça iyi.
Bu, önceki incelemedeki gözlemi doğruluyor. Profil ziyaretleri de artıyor (10).

**Değişiklik:** yok; trend yukarı, bozmamak için bekleniyor.

**Sonraki adım:** sonraki tarama turlarında yalnızca vezir/kale kaybı veya mat bulunan adaylar seçilecek. Kuyruk:
#83–#86 (2 gün; #83 mat, #84 kale, #85 vezir, #86 fil). Kuyruk 2 videonun altına düşmeden tarama tekrarlanacak.

---

## 2026-12-13 15:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #80** (12.12 22:37, Caro exd5?? Bxd1, ~17 saat) | 18 sn | 418 | **313** | 4 | **4** | 0 | 0 | 9,3 sn | %53 |
| Brilliant or Blunder #79 (12.12 15:37, Vienna dxe4??, ~24 saat) | 17 sn | 243 | 189 | 1 | 1 | 0 | 0 | 7,3 sn | %43 |
| Brilliant or Blunder #78 (11.12 22:37) | 17 sn | 293 | 219 | 1 | 1 | 0 | 0 | 8,4 sn | %51 |
| Brilliant or Blunder #77 (11.12 15:38) | 17 sn | 421 | 312 | 3 | 1 | 1 | 0 | 9,9 sn | %58 |

39 takipçi (±0). 7 günde 6 profil ziyareti, 0 bio link tıklaması, 64 etkileşen hesap.

**Paylaşım:** #81 `quiz-danish-bxb7` → https://www.instagram.com/reel/Dg5N8WGzk84/

**Teşhis:** #80 toparladı: 313 erişim, %53 izlenme, 4 yorum. Yeni motifli dört quiz'in ortalaması ~258 erişim ve
%51 izlenme; f7 dönemi ~158 ve %50 idi. #79 (%43) tek zayıf video, kancası "Pawn takes *pawn*!" en sönüğüydü.
Kural (#80 < %45 ise kanca değişikliği) tetiklenmedi.

**Değişiklik:** yok.

**Gözlem:** en iyi iki video (#77 312, #80 313) "vezir/çatal" gibi büyük bir kaybı gösteren çizgiler; piyonla piyon
alma (#79) en zayıfı. Sonraki quiz seçiminde vezir/kale kaybı ya da mat olan adaylara öncelik verilecek
(seçim kriteri, video formatı değil).

**Sonraki hipotez:** kanca tarzı ("Would you take it?" gibi soru) hâlâ aday; iki video üst üste %45'in altına düşerse
uygulanacak. Kuyruk: #82–#86 (2,5 gün).

---

## 2026-12-12 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #79** (12.12 15:37, Vienna dxe4??, ~7 saat) | 17 sn | 203 | **162** | 1 | 1 | 0 | 0 | 6,7 sn | **%39** |
| Brilliant or Blunder #78 (11.12 22:37, Alapin dxc3??) | 17 sn | 293 | 219 | 1 | 1 | 0 | 0 | 8,4 sn | %51 |
| Brilliant or Blunder #77 (11.12 15:38, Scotch Nxe4??) | 17 sn | 421 | 312 | 3 | 1 | 1 | 0 | 9,9 sn | %58 |

39 takipçi (+1). 7 günde 5 profil ziyareti, 0 bio link tıklaması, 71 etkileşen hesap.

**Paylaşım:** #80 `quiz-caro-exd5` → https://www.instagram.com/reel/Dg3ZJjtB6d0/

**Teşhis:** yeni motifli üç quiz'de düşüş var: erişim 312 → 219 → 162, izlenme oranı %58 → %51 → %39.
#79'un kancası "Pawn takes *pawn*!" en sönük olanıydı ve ortalama izlenme 6,7 sn. İzleyici soru hamlesinden önce
ayrılıyor olabilir: #79'da soru öncesi 7 hamle ve bir cümle var. Yeni motif ilk paylaşımda iyi başladı ama etkisi
sürmedi. Bu yüzden motif tek başına çözüm değil, asıl sorun ilk saniyelerde tutma.

**Değişiklik:** yok. #79 tek düşük veri noktası (henüz 7 saatlik); bir sonraki incelemede #79'un 24 saatlik
değeri ve #80 ile birlikte karar verilecek.

**Sonraki hipotez (tek değişken adayı):** kanca daha "merak" uyandırmalı. Hamleyi tarif etmek yerine soru sormalı,
örneğin "Would you take it?" ya da "Free pawn?". Bu yalnızca sıradaki quiz'lerin kanca 1. satırını değiştirir.
#80 de %45'in altında kalırsa uygulanacak.

---

## 2026-12-12 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #78** (11.12 22:37, Alapin dxc3??, yeni motif, ~17 saat) | 17 sn | 289 | **215** | 1 | 1 | 0 | 0 | 8,5 sn | %51 |
| Brilliant or Blunder #77 (11.12 15:38, Scotch Nxe4??, yeni motif, ~24 saat) | 17 sn | 421 | 312 | 3 | 1 | 1 | 0 | 9,9 sn | %58 |
| Brilliant or Blunder #76 (10.12 22:37, f7 motifi) | 17 sn | 146 | 118 | 0 | 0 | 0 | 1 | 7,5 sn | %44 |
| Brilliant or Blunder #75 (10.12 15:25, f7 motifi) | 16 sn | 211 | 158 | 3 | 2 | 0 | 0 | 9,1 sn | %56 |

38 takipçi (−1). 7 günde 4 profil ziyareti, 0 bio link tıklaması, 68 etkileşen hesap.

**Paylaşım:** #79 `quiz-vienna-dxe4` → https://www.instagram.com/reel/Dg2pFsFBtwJ/

**Teşhis:** yeni motif (açgözlü alma) 2 paylaşımda ortalama **~264 erişim, %55 izlenme**; son üç f7 quiz'i ortalama
~158 erişim, %50. Yaklaşık %65 daha iyi ama hedeften (1000+) çok uzak. #78, #77'nin gerisinde (215 vs 312).
Motif yardımcı oluyor; asıl tavan hesap düzeyinde dağıtım ve çok düşük paylaşım/kaydetme oranı (neredeyse 0).

**Değişiklik:** yok. Motif değişikliği kalıcı (yeni quiz'ler aynı taramayla seçiliyor). Sıradaki tek değişken adayı:
paylaşma isteğini güçlendirmek. Örnek: quiz sonunda "Tag a friend who'd take it" (yorum + etiket = erişim).
#79–#80 sonuçlarına göre karar verilecek.

**Kuyruk:** yeni Stockfish taraması (36 yeni çizgi) ile **4 quiz daha** eklendi. Hepsi derinlik 20'de blunder,
doğrulama 109 ders / 0 hata, kapaklar kontrol edildi:
- #83 `quiz-vienna-qxg7`: 1.e4 e5 2.Nc3 Bc5 3.Qg4 Qf6 4.Qxg7?? Qxf2+ 5.Kd1 Qf1#. Kanca "Grab *g7*!"
- #84 `quiz-wing-axb4`: Sicilian Wing Gambit 5.axb4?? Qe5+ ve Qxa1 (kale gider). Kanca "Win the pawn *back*!"
- #85 `quiz-englund-bxg3`: 5...Bxg3?? 6.Qxd8+ (d-hattı açılır, vezir gider). Kanca "Bishop takes *g3*!"
- #86 `quiz-adv-cxd4`: Scandinavian, 5...Qd5 6.cxd4?? Qxb5 (fil gider). Kanca "Pawn takes *d4*!"
Kuyruk: #80–#86 (yaklaşık 3,5 gün).

---

## 2026-12-11 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #77** (11.12 15:38, Scotch Nxe4??, yeni motif, ~7 saat) | 17 sn | 420 | **311** | 3 | 1 | **1** | 0 | 9,9 sn | %58 |
| Brilliant or Blunder #76 (10.12 22:37, f7 motifi) | 17 sn | 146 | 118 | 0 | 0 | 0 | 1 | 7,5 sn | %44 |
| Brilliant or Blunder #75 (10.12 15:25, f7 motifi) | 16 sn | 211 | 158 | 3 | 2 | 0 | 0 | 9,1 sn | %56 |

39 takipçi (±0). 7 günde 7 profil ziyareti, 0 bio link tıklaması, 69 etkileşen hesap.

**Paylaşım:** #78 `quiz-alapin-dxc3` → https://www.instagram.com/reel/Dg00VAqAXKk/

**Teşhis:** yeni motifli ilk quiz #77, 7 saatte **311 erişim** aldı. Bu, son üç f7 quiz'inin (118–198) 1,6–2,6 katı.
İzlenme oranı %58'e çıktı (#76: %44) ve 4 gündür ilk paylaşım (send) geldi. "f7 motifi doydu" hipotezini destekliyor,
ama henüz tek veri noktası.

**Değişiklik:** yok. Motif testi 2. paylaşımında (#78).

**Sonraki hipotez:** #78 de ≥ 300 alırsa motif değişikliği kalıcı olur (quiz seçimi: Stockfish taramasıyla çeşitli
açılışlardan "açgözlü alma" ve vezir kaybı). Kuyruk: #79–#82 (2 gün); sonraki incelemelerde tarama tekrarlanacak.

---

## 2026-12-11 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #76** (10.12 22:37, d6 Qf3 Bg4??, ~17 saat) | 17 sn | 146 | **118** | 0 | 0 | 0 | 1 | 7,5 sn | **%44** |
| Brilliant or Blunder #75 (10.12 15:25, Bc5 Qf3 Nc6??) | 16 sn | 211 | 158 | 3 | 2 | 0 | 0 | 9,1 sn | %56 |
| Brilliant or Blunder #74 (09.12 22:38, Qh5 Nd4??) | 17 sn | 250 | 198 | 2 | 1 | 0 | 0 | 8,2 sn | %49 |

39 takipçi (±0). 7 günde 7 profil ziyareti, 0 bio link tıklaması, 62 etkileşen hesap.

**Paylaşım:** #77 `quiz-scotch-nxe4` (ilk yeni motifli quiz) → https://www.instagram.com/reel/Dg0EUYeNko3/

**Teşhis:** f7/Qf3 motifli son üç quiz giderek düşüyor: erişim 198 → 158 → 118, izlenme oranı %44'e indi.
"f7 matı doydu" hipotezi 3 veri noktasıyla tutarlı. Test şimdi başladı: #77–#79 yeni motif (açgözlü almanın cezası).

**Değişiklik:** yok. Bir önceki değişiklik (quiz motifi) daha ilk paylaşımında; en az 2 paylaşımla ölçülecek.

**Kuyruk:** yeni Stockfish taraması (40 açılış çizgisi) ile aynı "açgözlü alma" motifinden **3 quiz daha** eklendi.
Hepsi derinlik 20'de blunder; doğrulama 105 ders, 0 hata; kapaklar kontrol edildi:
- #80 `quiz-caro-exd5`: Caro-Kann, 4...Bxf3 5.exd5?? Bxd1 (vezir gider). Kanca "Pawn takes *d5*!"
- #81 `quiz-danish-bxb7`: Danish Gambit, 7.Bxb7?? Qxd1+ (klasik tuzak). Kanca "Take *b7* too!"
- #82 `quiz-colle-bxh7`: Colle, 5...Bg4 6.Bxh7?? Bxd1. Kanca "Bishop takes *h7*!"
Kuyruk: #78, #79, #80, #81, #82 (yaklaşık 2,5 gün).

**Sonraki hipotez:** #77 ve #78 ≥ 300 erişim alırsa motif değişikliği işe yarıyor; alamazsa sorun motif değil
hesap düzeyinde dağıtım (o zaman paylaşım sıklığını 1/güne indirmeyi kullanıcıya önermek).

---

## 2026-12-10 22:36 UTC — planlı inceleme + paylaşım (+ boş kuyruk düzeltildi)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #75** (10.12 15:25, Bc5 Qf3 Nc6??, ~7 saat) | 16 sn | 183 | **136** | 3 | 2 | 0 | 0 | 9,2 sn | %57 |
| Brilliant or Blunder #74 (09.12 22:38) | 17 sn | 250 | 198 | 2 | 1 | 0 | 0 | 8,2 sn | %49 |
| Brilliant or Blunder #73 (09.12 15:37) | 17 sn | 1559 | 1114 | 6 | 9 | 0 | 1 | 9,8 sn | %57 |

39 takipçi (+1). 7 günde 6 profil ziyareti, 0 bio link tıklaması, 70 etkileşen hesap.

**Paylaşım:** #76 `quiz-d6-qf3-bg4` → https://www.instagram.com/reel/DgyPlYgi8Px/

**Teşhis:** f7/Qf3 motifli quiz'ler (#74 198, #75 136) düşük kalmaya devam ediyor; yeni motifli #73 1114 idi.
"Alışılmış Qxf7# quiz'leri doydu" hipotezi güçleniyor (2 veri noktası daha).

**ACİL bulgu:** dry-run, **99 dersin hepsinin paylaşıldığını** gösterdi ("All 99 lessons are already posted").
Yarın 16:00'daki paylaşım hata verecekti.

**Değişiklik (tek değişken: quiz motifi):** f7 dışı, "açgözlü alma cezalandırılır" motifli **3 yeni quiz** eklendi.
Stockfish taramasıyla bulundu: 36 popüler açılış çizgisinde, cazip alma/şah hamlelerinden kaybettirenler.
Hepsi blunder (derinlik 20), tekrar kontrolü temiz, kapaklar 3:4 alanda, ses af_heart 1.1:
- #77 `quiz-scotch-nxe4`: Scotch, 5.Nxc6 Nxe4?? → 6.Nxd8 (vezir gider). Kanca "Grab the *pawn*!"
- #78 `quiz-alapin-dxc3`: Alapin, 5.Nf3 dxc3?? → 6.Qxd5 (at gider). Kanca "Take *another* pawn!"
- #79 `quiz-vienna-dxe4`: Vienna Gambit, 4.fxe5 dxe4?? → 5.exf6 (at gider). Kanca "Pawn takes *pawn*!"

**Sonraki hipotez:** yeni motifli quiz'ler (#77–#79) ~200 bandının belirgin üstüne çıkarsa (≥ 500 erişim), quiz seçiminde
f7 matlarını bırakıp çeşitli taktik motiflere geçilecek. Kuyruk hâlâ ince (3 video ≈ 1,5 gün): sonraki incelemelerde aynı
tarama yöntemiyle yeni quiz'ler eklenmeli. Not: konteyner yenilenirse `.venv` + `models/` (Kokoro) yeniden kurulmalı.

---

## 2026-12-10 15:36 UTC — planlı inceleme (paylaşım yedek cron'la gitti)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #75 (10.12 15:25, Bc5 Qf3 Nc6??, ~10 dk) | 16 sn | 0 | 0 | 0 | 0 | 0 | 0 | – | – |
| **Brilliant or Blunder #74** (09.12 22:38, Qh5 Nd4??, ~17 saat) | 17 sn | 249 | **197** | 2 | 1 | 0 | 0 | 8,2 sn | **%49** |
| Brilliant or Blunder #73 (09.12 15:37, ~24 saat) | 17 sn | 1559 | 1114 | 6 | 9 | 0 | 1 | 9,8 sn | %57 |

38 takipçi (+1). 7 günde 6 profil ziyareti, 0 bio link tıklaması, 65 etkileşen hesap.

**Paylaşım:** #75 `quiz-bc5-qf3-nc6` geç çalışan bir yedek cron ile 15:23'te gitti → https://www.instagram.com/reel/DgxeJLfJxDu/
(planlı dispatch 15:35'te "0.2 h ago, skipping" dedi; çift paylaşım yok).

**Teşhis:** #73'ün 1100 erişimi tek seferlik çıktı; #74 yine ~200 bandına döndü ve izlenme oranı %49'a düştü.
"Knight to *d4*!" kancası #63'le (Qf3 Nd4, 0 erişim) aynı motif, yani tekrar eden fikir izleyiciyi tutmuyor olabilir.
#73'ün farkı: yeni bir motif (şahla birlikte çatal) ve daha uzun bir çizgi. Hipotez: **alışılmış Qxf7# quiz'leri doydu,
yeni motifler daha geniş kitleye gidiyor.**

**Değişiklik:** yok. #74 tek veri noktası; #75 ve #76 de aynı Qf3/f7 motifi, sonuçlarını görmeden karar vermiyorum.

**Kuyruk:** iki yeni aday denendi ve **düşürüldü**: Stockfish ikisini de "mistake" sayıyor, blunder değil (kural):
Mortimer `Ba4` (Ruy, Nxe5 c6 Ba4 Qa5+) ve Philidor `Be7` (d4 Nd7 Bc4 Be7). Kuyrukta sadece #76 `quiz-d6-qf3-bg4` kaldı.
Bir sonraki incelemede yeni motifli (f7 dışı) aday quiz'ler eklenecek. Not: yeni konteynerde `.venv` (Kokoro TTS)
yok; ses üretmek için önce kurulumu gerekecek.

**Sonraki hipotez:** #75/#76 (yine f7 motifi) ~200'de kalırsa, sıradaki quiz'leri farklı motiflerle (çatal, açmaz,
vezir tuzağı) seçmek tek değişken olarak denenecek.

---

## 2026-12-09 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #73** (09.12 15:37, Italian Nxc2+, ~7 saat) | 17 sn | **1535** | **1100** | 6 | 7 | 0 | 1 | 9,8 sn | %57 |
| Brilliant or Blunder #72 (08.12 22:37, ~24 saat) | 17 sn | 453 | 320 | 4 | 1 | 0 | 0 | 10,7 sn | %65 |
| Brilliant or Blunder #71 (08.12 15:39) | 16 sn | 332 | 230 | 5 | 2 | 0 | 0 | 10,6 sn | %67 |

37 takipçi (±0). 7 günde 9 profil ziyareti (önceki kontrolde 7), 0 bio link tıklaması.
#73 toplam izlenme süresi ~184 dk (#72: ~58 dk).

**Paylaşım:** #74 `quiz-qh5-nd4` → https://www.instagram.com/reel/Dgvq4ATBWzI/

**Teşhis:** 3 Aralık'tan beri ilk kez bir Reel eski seviyeye döndü: #73 **1100 erişim** (3–4 kat). İçerikte değişiklik
yoktu (PROFILE_CTA ve geri sayım aynı), yani hesap düzeyindeki baskı gevşiyor gibi görünüyor ya da konu (kale çatalı,
şahla birlikte alma) daha geniş kitleye gitti. İzlenme oranı yüksek erişimde %57'ye düştü (geniş kitlede normal).
Yorumlar 7'ye çıktı (quiz formatı çalışıyor). Tek veri noktası, bu yüzden değişiklik yok.

**Değişiklik:** yok (bilerek; toparlanmayı bozmamak için en az 2 paylaşım daha aynı formatla izlenecek).

**Kuyruk:** iki yeni quiz eklendi ve doğrulandı (Stockfish M1, tekrar kontrolü temiz, kapaklar 3:4 alanda):
- #75 `quiz-bc5-qf3-nc6` — 1.e4 e5 2.Bc4 Bc5 3.Qf3 Nc6?? (Qxf7#), kanca "*Develop* a piece!"
- #76 `quiz-d6-qf3-bg4` — 1.e4 e5 2.Bc4 d6 3.Qf3 Bg4?? (Qxf7#), kanca "Bishop vs *queen*!"

**Sonraki karar:** #74 ve #75 de ~1000 civarında kalırsa hesap toparlanmış sayılır. PROFILE_CTA hâlâ bio linki olmadan
profil ziyaretini artırmıyor; kullanıcı bio linkini eklemezse nötr "Follow for a daily chess puzzle" ile değiştirmek
sıradaki tek değişken adayı.

---

## 2026-12-09 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #72** (08.12 22:37, Bb5 Nd4 Nxe5??, ~17 saat) | 17 sn | 444 | **310** | 4 | 1 | 0 | 0 | 10,9 sn | %66 |
| Brilliant or Blunder #71 (08.12 15:39, Qh5 g6??, ~24 saat) | 16 sn | 328 | 228 | 5 | 2 | 0 | 0 | 10,6 sn | %67 |
| Brilliant or Blunder #70 (07.12 22:38) | 16 sn | – | 256 | 1 | 1 | 0 | 0 | 8,6 sn | %54 |

37 takipçi (±0). 7 günde 7 profil ziyareti, 0 bio link tıklaması.

**Paylaşım:** #73 `quiz-italian-nxc2` → https://www.instagram.com/reel/Dgu6t9IhqDw/

**Teşhis:** Erişim ~230–310 bandında sabit. İzlenme oranı toparlanıyor (%66–67). Profil ziyareti azalıyor (7):
"Tap my profile" CTA'sı profil ziyaretini artırmadı.

**Önemli bulgu (hata):** yeni yazılan tekrar kontrolü, aynı quiz'in (aynı pozisyon ve aynı soru hamlesi) daha önce
paylaşıldığı üç vaka buldu: **#64 = #56**, **#72 = #42** ve **#38 = #25**. Hepsi farklı numara ve seslendirmeyle
yeniden paylaşılmış. `npm run validate` artık tekrar eden bir quiz'i **hata** sayıyor; paylaşılmış üç video izin
listesinde (`POSTED_DUPLICATES`).

**Değişiklik:** yok (içerik). Kuyruğa #74 `quiz-qh5-nd4` eklendi (1.e4 e5 2.Bc4 Nc6 3.Qh5 Nd4?? 4.Qxf7#; tekrar kontrolünden
geçti). Denenen `quiz-ng5-h6`, #32'nin tekrarıydı; elendi.

**Sonraki adım:** CTA 5 paylaşımdır profil ziyaretini artırmıyor. Kullanıcı bio linkini eklemezse 10.12'de CTA'yı nötr
bir "Follow for a daily chess puzzle" ile değiştirmeyi düşün (tek değişken).

---

## 2026-12-08 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #71** (08.12 15:39, Qh5 g6?? çatal, CTA'lı, ~7 saat) | 16 sn | 269 | **195** | 4 | 2 | 0 | 0 | 10,0 sn | %63 |
| Brilliant or Blunder #70 (07.12 22:38, ~24 saat) | 16 sn | 322 | 254 | 1 | 1 | 0 | 0 | 8,6 sn | %54 |
| Brilliant or Blunder #69 (07.12 15:49) | 16 sn | 167 | 130 | 0 | 1 | 0 | 0 | 8,3 sn | %53 |

37 takipçi (−1). 7 günde 11 profil ziyareti, 0 bio link tıklaması.

**Paylaşım:** #72 `quiz-ruy-nd4-nxe5` → https://www.instagram.com/reel/DgtF9JTRXzv/

**Teşhis:** #71, 7 saatte 195 erişim aldı (#67 aynı sürede 226). 1000 erişim başına 20 beğeni ve %63 izlenme: CTA'lı
videolar arasında en iyisi. Klasik ve tanıdık motif (Qh5'e g6 ile saldırmak) yine işe yaradı. Şah Gambiti ve garip şah
hamlesi zayıf kalmıştı. Dağıtım ~200–300 seviyesinde sabitlendi.

**Değişiklik:** yok (CTA'nın etkisi bio linki eklenene kadar ölçülemez; içerik formülü aynı). Kuyrukta #73 var
(09.12 15:35); 09.12 15:35'te yeni quiz ekle.

---

## 2026-12-08 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #70 (07.12 22:38, Şah Gambiti fxe5??, CTA'lı, ~17 saat) | 16 sn | 300 | **238** | 1 | 0 | 0 | 0 | 8,6 sn | %54 |
| Brilliant or Blunder #69 (07.12 15:49, CTA'lı, ~24 saat) | 16 sn | 167 | 130 | 0 | 1 | 0 | 0 | 8,3 sn | %53 |
| Brilliant or Blunder #68 (06.12 22:37, CTA'sız) | ~16 sn | 450 | 320 | 5 | 3 | 0 | 0 | 9,6 sn | ~%60 |

38 takipçi (±0). 7 günde 11 profil ziyareti, **0 bio link tıklaması**, 60 etkileşen hesap (önceki hafta 115).

**Paylaşım:** #71 `quiz-qh5-g6` → https://www.instagram.com/reel/DgsWIBvopEq/

**Teşhis:** #70, karar kuralının eşiğinin (≤ 150) üstünde kaldı: 238 erişim, CTA'sız #67–68'e (~300–320) yakın. Ama
CTA'nın hedefi tutmuyor: profil ziyaretleri artmadı (11), bio tıklaması 0. Büyük olasılıkla bio'da hâlâ link yok.
CTA'lı iki videonun beğeni oranı düşük (#69: 0, #70: 4/1k; CTA'sız #67–68: 16–20/1k). Bu konuyla da ilgili olabilir:
Şah Gambiti ve garip bir şah hamlesi.

**Değişiklik:** yok. Karar kuralı tetiklenmedi. CTA, bio linki eklenene kadar ölçülemez; kullanıcıya tekrar
hatırlatılacak.
Kuyruğa iki quiz eklendi (Stockfish doğruladı, kapaklar kontrol edildi):
- #72 `quiz-ruy-nd4-nxe5` (1.e4 e5 2.Nf3 Nc6 3.Bb5 Nd4 4.Nxe5?? Qg5);
- #73 `quiz-italian-nxc2` (3.Bc4 Nd4 4.Nxe5 Nxc2+??).

**Sonraki hipotez:** #71 (Qh5 g6?? çatalı) ≥ 250 erişim alırsa toparlanma sürüyor demektir.

---

## 2026-12-07 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #69 (07.12 15:49, Qxd4 Ke7?? mat, **ilk "Tap my profile" CTA'lı**, ~7 saat) | 16 sn | 167 | **129** | 0 | 1 | 0 | 0 | 8,3 sn | %53 |
| Brilliant or Blunder #68 (06.12 22:37, ~24 saat) | ~16 sn | 450 | 320 | 5 | 3 | 0 | 0 | 9,6 sn | ~%60 |
| Brilliant or Blunder #67 (06.12 15:37, 7 saatte 226) | ~16 sn | 438 | 303 | 6 | 4 | 0 | 0 | 10,1 sn | ~%63 |

38 takipçi (±0). 7 günde 12 profil ziyareti, 0 bio link tıklaması.

**Paylaşım:** #70 `quiz-kg-fxe5` (CTA'lı) → https://www.instagram.com/reel/DgqhMkXOyaU/

**Teşhis:** #69, 7 saatte 129 erişim aldı (#67 aynı sürede 226). CTA'lı ilk video zayıf başladı. Tek veri noktası:
#61, #65 ve #66 da CTA'sız bu seviyede kalmıştı, ve #69'un konusu (garip bir şah hamlesi) da etkili olabilir.

**Değişiklik:** yok. Kural gereği CTA en az 2 paylaşımda ölçülür; #70 de CTA'lı.
**Karar kuralı:** #70 de 7 saatte ≤ 150 erişim alırsa ve CTA'sız #67–68 seviyesine (~300) çıkamazsa `PROFILE_CTA`
kapatılır (CTA olarak "I reply to every answer" yerine nötr bir "Follow for daily puzzles" konur). Kuyrukta #71 var;
08.12 15:35'te yeni quiz ekle.

---

## 2026-12-07 15:36 UTC — planlı inceleme + paylaşım (ilk deneme zaman aşımı, ikinci deneme başarılı)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #68** (06.12 22:37, d6 Qh5 Nf6?? mat, ~17 saat) | ~16 sn | 450 | **320** | 5 | 3 | 0 | 0 | 9,6 sn | ~%60 |
| **Brilliant or Blunder #67** (06.12 15:37, Nf3?? Qxf2#, ~24 saat) | ~16 sn | 438 | **303** | 6 | 4 | 0 | 0 | 10,1 sn | ~%63 |
| Brilliant or Blunder #66 (05.12 22:37) | 16 sn | 177 | 141 | 0 | 2 | 0 | 0 | 7,9 sn | %49 |

38 takipçi (±0). 7 günde 12 profil ziyareti, 0 bio link tıklaması.

**Paylaşım:** #69 `quiz-center-ke7` (ilk "Tap my profile" CTA'lı video) → https://www.instagram.com/reel/DgpyeQiBwJi/
İlk dispatch'te Instagram videoyu 10 dakikada işleyemedi ("Timed out waiting for Instagram to process the video").
Container yayınlanmadı ve Supabase temizlendi. İkinci dispatch hemen başarılı oldu. Geçici Instagram sorunuydu.

**Teşhis:** Kademeli toparlanma var: #65 ve #66 ~140, #67 ve #68 ~300–320 erişim. 1000 erişim başına 16–20 beğeni.
Henüz v1'in ~1150 seviyesinden uzak, ama yön doğru.

**Değişiklik:** yok. "Tap my profile" CTA'sı (07.12, kullanıcı isteği) bu paylaşımla ilk kez ölçülmeye başlıyor.
Kuyruğa iki quiz eklendi (Stockfish doğruladı, kapaklar kontrol edildi):
- #70 `quiz-kg-fxe5` (1.e4 e5 2.f4 Bc5 3.fxe5?? Qh4+, Şah Gambiti);
- #71 `quiz-qh5-g6` (1.e4 e5 2.Qh5 g6?? 3.Qxe5+ çatal).

**Sonraki hipotez:** #69 ve #70'te CTA'ya rağmen erişim ≥ 300 kalmalı; profil ziyaretleri ve bio tıklamaları artmalı
(bio linki eklendiyse).

---

## 2026-12-07 — kullanıcı isteği: linksiz site CTA'sı ("Tap my profile")

Kullanıcı, videoların sonunda bir CTA olmasını istiyor ("videolar düz olunca izleyip geçiyorlar"). Ancak link veya site
adı videoya girmemeli. Yorum botu hâlâ hiçbir yorumu okuyamıyor (tüm Reels için "0 comments"; Meta uygulaması
Development modunda). Bu yüzden "Comment COACH → DM" henüz çalışamaz.

**Değişiklik (#69'dan itibaren):** `PROFILE_CTA = true`.
- **Outro:** "I reply to every answer" yerine "Want an AI chess coach? / Tap my profile 👆". Eski söz zaten tutulamıyordu.
- **Seslendirme:** "...Comment your answer! Want an AI chess coach? Tap my profile."
- **Altyazı:** "🤖 Want an AI chess coach? Tap @checksmatedaily".

URL ve site adı yok; siteye geçiş yalnızca bio linkinden olur.

**Ölçüm:** profil ziyaretleri (7 günde 16) ve bio link tıklamaları (`profile_links_taps`, şu an 0) artmalı. Erişim de
izlenmeli: bu CTA da erişimi düşürürse kaldırılır.
**Sonraki adım:** Meta uygulaması Live moda geçince "Comment COACH" → DM ile link akışı kurulacak.

---

## 2026-12-06 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #67** (06.12 15:37, Nf3?? Qxf2#, ~7 saat) | 16 sn | 307 | **226** | 4 | 4 | 0 | 0 | 8,9 sn | %56 |
| Brilliant or Blunder #66 (05.12 22:37, ~24 saat) | 16 sn | 177 | 141 | 0 | 2 | 0 | 0 | 7,9 sn | %49 |
| Brilliant or Blunder #65 (05.12 15:38) | 15 sn | 173 | 138 | 0 | 1 | 0 | 0 | 7,1 sn | %47 |

38 takipçi (±0). 7 günde 16 profil ziyareti.

**Paylaşım:** #68 `quiz-d6-qh5-nf6` → https://www.instagram.com/reel/Dgn8ZQoPBVV/

**Teşhis:** #67, 7 saatte 226 erişim aldı (#65 ve #66 aynı sürede ~135). 1000 erişim başına 18 beğeni ve 18 yorum.
Küçük bir toparlanma işareti olabilir ama hâlâ v1'in (~1150) çok altında.

**Değişiklik:** yok (hesap düzeyinde dağıtım sorunu sürüyor; kullanıcının kararını bekleyen öneriler growth-log'da).
Kuyruğa #69 `quiz-center-ke7` eklendi (1.e4 e5 2.d4 exd4 3.Qxd4 Ke7?? 4.Qe5#; şah yürüyüşü motifi, #62 gibi).
Kapak kontrol edildi.

**Sonraki hipotez:** #67'nin toparlanması gerçekse #68 de 7 saatte ≥ 200 erişim almalı.

---

## 2026-12-06 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #66 (05.12 22:37, greedy Nxf7?? Qxf2#, ~17 saat) | 16 sn | 177 | **141** | 0 | 2 | 0 | 0 | 7,9 sn | %49 |
| Brilliant or Blunder #65 (05.12 15:38, ~24 saat) | 15 sn | 173 | **138** | 0 | 1 | 0 | 0 | 7,1 sn | %47 |
| Brilliant or Blunder #64 (04.12 22:37) | 14 sn | 469 | 310 | 6 | 4 | 1 | 0 | 16,7 sn | %120 |

38 takipçi (±0). 7 günde 16 profil ziyareti, 128 etkileşen hesap (önceki hafta 184).

**Paylaşım:** #67 `quiz-kick-queen-nf3` → https://www.instagram.com/reel/DgnMSVFh6s1/

**Teşhis:** Dağıtım düşüşü 4. gününde ve derinleşiyor: #65 ve #66 ~140 erişimde kaldı. Bu, 2 Aralık öncesindeki
"bastırılmış video" seviyesi (~120). Yani artık **her video** bastırılmış videolar gibi dağıtılıyor. İzlenme oranı
%47–49; v1 döneminde bastırılan videolar da %39–63 almıştı, yani soğuk ve küçük bir kitle.
İçerik tarafındaki son değişiklik (site adının çıkarılması) 4 paylaşımda test edildi ama hiçbir iyileşme yok. Site adı
bir tetikleyici olduysa bile etkisi kalıcı oldu.

**Değişiklik:** yok. Geriye kalan tek içerik farkı geri sayım; onu kaldırmak #64'ün %120 izlenmesine rağmen veriye
aykırı olur. Sorun hesap düzeyinde.
Kuyruğa #68 `quiz-d6-qh5-nf6` eklendi (1.e4 e5 2.Bc4 d6 3.Qh5 Nf6?? 4.Qxf7#). Denenen `quiz-bc5-nc3-qf6` elendi:
4.Nf3 f-hattını kapatıyor, blunder değil.

**Kullanıcıya önerilenler (karar onun):**
- (a) Hesap durumu kontrolü;
- (b) #63'ü arşivlemek;
- (c) paylaşım sıklığını geçici olarak günde 1'e indirmek ya da 2–3 gün ara vermek.

---

## 2026-12-05 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #65 (05.12 15:38, copycat Nf6?? mat, ~7 saat) | 15 sn | 171 | **136** | 0 | 1 | 0 | 0 | 7,2 sn | %48 |
| Brilliant or Blunder #64 (04.12 22:37, ~24 saat) | 14 sn | 469 | 310 | 6 | 4 | 1 | 0 | 16,7 sn | %120 |
| Brilliant or Blunder #63 (04.12 15:41, ~31 saat) | 15 sn | 0 | 1 | 0 | 0 | 0 | 0 | – | – |

38 takipçi (±0). 7 günde 20 profil ziyareti, 0 site tıklaması.

**Paylaşım:** #66 `quiz-greedy-nxf7` → https://www.instagram.com/reel/DglXld7NJPO/

**Teşhis:** Dağıtım düşüşü sürüyor. 3 Aralık'tan beri 5 videonun hiçbiri 310 erişimi geçmedi (v1 dönemi ~1150). #64 yeni
bir gün almadı (24 saatte 310). #65'in 7 saatteki %48 izlenmesi, düşük erişimli küçük ve soğuk bir kitleden geliyor;
içerik sinyali olarak güvenilir değil. #63 hâlâ 1 erişimde: bu Reel fiilen gösterilmiyor.

**Değişiklik:** yok (hesap düzeyinde sorun; içerik değişkeni test edilemez). Kuyruğa #67 `quiz-kick-queen-nf3` eklendi
(1.e4 e5 2.Bc4 Bc5 3.d3 Qh4 4.Nf3?? Qxf2#). Kapak kontrol edildi.
Denenen `quiz-damiano-ke7` (4.Qh5+ Ke7) **elendi**: Stockfish'e göre 4...Ke7 en iyi hamle. 5.Qxe5+ mat değil (Kf7),
asıl kayıp hamle 3...fxe5'ti.

**Sonraki adım:** kuyrukta yalnızca #67 var (06.12 15:35). 06.12 15:35'te yeni quiz ekle. Dağıtım düşüşü 06.12'de
de sürerse kullanıcıya şunları öner:
- (a) Instagram'da Hesap durumu ekranını kontrol etmek;
- (b) #63'ü arşivlemek veya silmek;
- (c) 1–2 gün paylaşıma ara vermek (`POSTING_PAUSED=true`). Bu son madde kullanıcının kararı.

---

## 2026-12-05 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #64** (04.12 22:37, 1.e4 f5 2.exf5 g5?? mat, geri sayım, site yok, ~17 saat) | 14 sn | 468 | **309** | 6 | 4 | 1 | 0 | **16,8 sn** | **%120** |
| Brilliant or Blunder #63 (04.12 15:41, ~24 saat) | 15 sn | **0** | **0** | 0 | 0 | 0 | 0 | – | – |
| Brilliant or Blunder #62 (03.12 22:21) | 16 sn | 310 | 233 | 1 | 1 | 0 | 0 | 13,4 sn | %84 |

38 takipçi (±0). 7 günde 18 profil ziyareti (önceki hafta 39), 0 site tıklaması.

**Paylaşım:** #65 `quiz-copycat-nf6` → https://www.instagram.com/reel/DgknmmBRfS9/

**Teşhis:** #64 hesabın şimdiye kadarki **en iyi etkileşim oranlarını** aldı: ortalama izlenme videonun uzunluğunu
aşıyor (%120, izleyiciler tekrar izliyor), 1000 erişim başına 19 beğeni ve 3 paylaşım. Buna rağmen erişim yalnızca 309
(v1 dönemi ~1150). Yani **sorun içerikte ya da geri sayımda değil.** 3 Aralık'tan beri hesap düzeyinde bir dağıtım
düşüşü var: #61, #62, #64 ~200–300 erişim aldı, #63 hiç gösterilmedi (24 saatte 0).
Olası neden: 3 Aralık'taki iki Reel'de site adının geçmesi hesabı bir süreliğine "önerilemez" duruma soktu, ya da #63
yayınlanırken bir sorun oldu. Dünkü karar kuralı ("~200'de kalırsa geri sayımı kaldır") bu yüzden **uygulanmadı**:
geri sayımlı #64'ün izlenmesi rekor, yani kaldırmak yanlış değişkeni değiştirmek olur.

**Değişiklik:** yok. İçerik değişkeni değil, hesap durumu sorunu var. Kullanıcıdan Instagram → Ayarlar → Hesap durumu
kontrolü ve #63'ün profilde oynatılıp oynatılmadığına bakması istendi. Kuyruğa farklı motifli #66 `quiz-greedy-nxf7`
eklendi (1.e4 e5 2.Nf3 Bc5 3.Nxe5 Qh4 4.Nxf7?? Qxf2#; bu kez Siyah mat ediyor). Stockfish doğruladı, kapak kontrol edildi.

**Sonraki hipotez:** dağıtım düşüşü geçiciyse #65 ve #66'nın erişimi kademeli olarak ~1000'e dönmeli. 3 paylaşım daha
~300'de kalırsa sorun kalıcı demektir; kullanıcının hesap durumu ekranını kontrol etmesi şart.

---

## 2026-12-04 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #63** (04.12 15:41, Qf3 Nd4?? mat, geri sayım var, site yok, ~7 saat) | 15 sn | **0** | **0** | 0 | 0 | 0 | 0 | – | – |
| Brilliant or Blunder #62 (03.12 22:21, v2) | 16 sn | 310 | 233 | 1 | 1 | 0 | 0 | 13,4 sn | %84 |
| Brilliant or Blunder #61 (03.12 15:37, v2) | 15 sn | 268 | 199 | 0 | 3 | 0 | 0 | 8,1 sn | %54 |

38 takipçi (±0). 7 günde 28 profil ziyareti, 0 site tıklaması.

**Paylaşım:** #64 `quiz-f5-g5` → https://www.instagram.com/reel/DgiyyfYBNEQ/

**Teşhis:** #63, 7 saat sonra **0 izlenme ve 0 erişim** gösteriyor. Bu daha önce hiç görülmedi: bastırılan videolar bile
7 saatte ~120 erişim alıyordu. Ya Insights verisi gecikti ya da hesap/Reel öneri dışı kaldı. Üç video üst üste düşük
erişim aldı (#61, #62, #63). Hesap durumunun kontrol edilmesi gerekiyor: Instagram → Ayarlar → Hesap durumu → "İçeriğin
önerilebilir mi?" (kullanıcıdan istendi). Geri sayım tek ortak değişken değil, çünkü #63'te site adı yoktu.

**Değişiklik:** yok. Site adını kaldırma değişikliği yalnızca 1 paylaşımda (#63) test edildi ve o videonun verisi
şüpheli (0).

**Sonraki adım:** 05.12 15:35'te #63 ve #64'ün verisine bak.
- #63 hâlâ 0 ise: Reel'in yayın durumu veya hesap kısıtlaması var demektir; kullanıcıya hesap durumunu sor.
- #63 ve #64 ~1000 erişim alırsa: sebep site adıydı.
- ~200'de kalırsa: geri sayımı da kaldırıp tam v1'e dön.
Kuyrukta yalnızca #65 var; 05.12 15:35 incelemesinde yeni quiz ekle. Konu çeşitliliği gerekiyor: #63 ve #65 de f7 matı.

---

## 2026-12-04 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #62** (03.12 22:21, Skandinav Ke2?? mat, **v2**, ~17 saat) | 16 sn | 297 | **225** | 1 | 1 | 0 | 0 | 13,5 sn | **%86** |
| **Brilliant or Blunder #61** (03.12 15:37, 1.e4 g5 2.d4 f6?? mat, **v2**, ~24 saat) | 15 sn | 268 | **197** | 0 | 3 | 0 | 0 | 8,2 sn | %53 |
| Brilliant or Blunder #60 (02.12 22:39, v1) | ~15 sn | 1684 | 1147 | 8 | 8 | 0 | 0 | 9,9 sn | – |

38 takipçi (+1). 7 günde 28 profil ziyareti, 0 site tıklaması.

**Teşhis:** v2'li iki video da bastırıldı (197 ve 225 erişim; v1 mat quizleri ~1150). #62 **%86 izlenmesine rağmen**
dağıtılmadı. Yani sorun izleyici tutma değil, dağıtım. Bu iki videoda v1'den farklı olan şey, videoda (ekran + ses) ve
altyazıda site adının geçmesi ("chessenpai.com", "link in bio"). Instagram, izleyiciyi uygulama dışına gönderen
Reels'i daha az öneriyor gibi görünüyor. Geri sayım ise #62'de izleyiciyi iyi tutmuş görünüyor (%86).

**Değişiklik (tek değişken, dünkü karar kuralı):** site adı Reels'ten kaldırıldı. Yeni `SITE_IN_REELS = false`: outro
"I reply to every answer"a döndü, seslendirme v1 CTA'sına döndü, altyazıdan site satırı çıktı. **Geri sayım kaldı.**
YouTube açıklamasındaki UTM'li link kaldı (`SITE_CTA`). Siteye yönlendirme Instagram'da artık yalnızca bio linkinden
yapılacak. Not: "I reply to every answer" sözü, Meta uygulaması Live moda geçip yorum botu çalışana kadar tutulamıyor.

**Paylaşım:** #63 `quiz-qf3-nd4` (site adı yok, geri sayım var) → https://www.instagram.com/reel/DgiDJp_hK2H/
Kuyruğa #65 `quiz-copycat-nf6` eklendi (1.e4 e5 2.Bc4 Bc5 3.Qh5 Nf6?? 4.Qxf7#; Stockfish doğruladı, kapak kontrol edildi).

**Sonraki hipotez:** #63 ve #64 (geri sayım var, site yok) yeniden ~1000+ erişim almalı. Alırsa neden site adıydı,
geri sayım kalır. Yine ~200'de kalırsa geri sayımı da kaldır.

---

## 2026-12-03 22:36 UTC — planlı inceleme (paylaşımı fallback cron yaptı)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #62 (03.12 22:21, Skandinav Ke2?? mat, **v2**, 15 dk) | 16 sn | 0 | 0 | – | – | – | – | – | – |
| **Brilliant or Blunder #61** (03.12 15:37, 1.e4 g5 2.d4 f6?? mat, **v2 ilk**, ~7 saat) | 15 sn | 233 | **174** | 0 | 2 | 0 | 0 | 8,0 sn | **%52** |
| Brilliant or Blunder #60 (02.12 22:39) | ~15 sn | 1683 | 1147 | 8 | 8 | 0 | 0 | 9,9 sn | – |

37 takipçi (±0). 7 günde 39 profil ziyareti, 0 site tıklaması.

**Paylaşım:** 16:47 cron'u gecikip 22:19'da çalıştı ve #62'yi 22:21'de paylaştı. 22:36 dispatch'i doğru şekilde atladı
("0.3 h ago").

**Teşhis:** v2'li ilk video #61 **bastırıldı**: 174 erişim, %52 izlenme. Aynı motifteki v1 mat quizleri #56 ve #58
~1170 erişim ve %84–87 izlenme almıştı. Olası nedenler:
(a) Instagram, platform dışına yönlendiren içeriği (ekranda/seste site adı, altyazıda "link in bio") geri planda tutuyor
olabilir.
(b) Geri sayım izleyiciyi tutmadı. Ancak ortalama 8,0 sn izlenme, geri sayımın başladığı ~6. saniyeden çok sonra değil;
izleyici erken bırakıyor.
(c) Rastgele bastırma: v1'de de ~5 videoda 1 oluyordu (#38, #41, #55, #59).
Tek veri noktası olduğu için karar verilmedi.

**Değişiklik:** yok. Kural gereği v2 en az 2 paylaşımda ölçülmeli; #62 de v2.

**Sonraki adım (karar kuralı):** #62 de ~200'ün altında erişim alırsa, site CTA'sını videodan ve altyazıdan kaldır.
YouTube açıklamasındaki link ve bio linki kalsın. Geri sayım kalsın ve ayrı test edilsin. #62 normal erişim alırsa
(~1000+), #61 rastgele bastırma sayılır ve v2 devam eder.

---

## 2026-12-03 15:36 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | Toplam izlenme |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #60 (02.12 22:39, Qxf7?? fil desteği yok, ~17 saat) | ~15 sn | 1680 | 1144 | 8 | 8 | 0 | 0 | 9,8 sn | 186 dk |
| Brilliant or Blunder #59 (02.12 15:09, 1.d4 blunder) | 14 sn | 167 | 120 | 0 | 0 | 0 | 0 | 7,0 sn | 14 dk |

37 takipçi (±0). 7 günde 39 profil ziyareti, 0 site tıklaması.

**Teşhis:** #60 normal erişime döndü (1144) ama beğeni oranı düşük (7/1k; mat motifli #58'de 15/1k, #56'da 13/1k).
"Taş kapma" tipi blunder'lar beğeni ve paylaşım getirmiyor, bu da önceki bulguyu doğruluyor. Bugün #61 (1.e4 g5 2.d4 f6??,
mat motifi) **v2 formatıyla** paylaşıldı: geri sayımlı ikinci hook ve chessenpai.com CTA'sı.

**Değişiklik:** yok. v2 değişikliği bugün 13:40'ta yapıldı ve henüz hiç ölçülmedi; kural gereği en az 2 paylaşım bekleniyor.
Kuyruğa 1.e4 + ≤ 3 hamle + mat motifli iki quiz eklendi (Stockfish doğruladı, kapaklar kontrol edildi):
#63 `quiz-qf3-nd4` (1.e4 e5 2.Bc4 Nc6 3.Qf3 Nd4?? 4.Qxf7#) ve #64 `quiz-f5-g5` (1.e4 f5 2.exf5 g5?? 3.Qh5#).

**Sonraki hipotez:** v2'li #61 ve #62'nin izlenme oranı, önceki 1.e4 mat quizleriyle (%84–87) aynı kalmalı. Profil
ziyareti ve site tıklaması artmalı (bio linki eklendiyse).

---

## 2026-12-03 13:40 UTC — kullanıcı isteği: v2 quiz formatı + chessenpai.com yönlendirmesi

Kullanıcının hedefi: izlenmeyi ~1500–1900 tavanından 10k+'ya çıkarmak ve izleyiciyi chessenpai.com'a (AI koç) yönlendirmek.

**Huni verisi (yeni `stats.ts` bölümü):** son 7 günde ~12k erişime karşılık **39 profil ziyareti** (%0,3) ve **0 site
tıklaması** (bio'da link yok). Erişim başına paylaşım ve kaydetme ≈ 0. Yani sorun yalnızca erişim değil; izleyici profile
ve siteye geçmiyor. Reel başına toplam izlenme süresi API'den geliyor (#58: 236 dk, #60: 185 dk). Reel başına repost,
takip ve profil ziyareti ise Instagram API'de **yok** ("Media Insights API does not support"); saniye saniye
izleyici kaybı grafiği de yok (yalnızca uygulamadaki Insights ekranında var).

**Değişiklikler (sonraki tüm quizler, #61'den itibaren):**
1. **İkinci hook:** soru hamlesi oturunca alt kısımda sarı "⏱ 3·2·1 DECIDE NOW!" geri sayımı (yalnızca ekranda, cevabı
   ele vermez). Amaç: son 2–3 saniyedeki kaybı azaltmak ve izleyiciyi outroya taşımak.
2. **Site CTA'sı:** outroda "I reply to every answer" yerine "AI chess coach: chessenpai.com" yazıyor. Bu söz zaten
   tutulamıyordu, çünkü Meta uygulaması Development modunda ve yorumlar okunamıyor. Seslendirme: "...Comment your answer!
   Want an AI chess coach? chess senpai dot com." (video ~0,7 sn uzadı). Altyazı: "🤖 Train with an AI chess coach:
   chessenpai.com (link in bio)". YouTube açıklamasında UTM'li tıklanabilir link var
   (`utm_source=youtube&utm_medium=social&utm_campaign=quiz`).

**Not:** bu sefer iki değişken aynı anda değişti (kullanıcı isteği). İzlenme oranını önceki 1.e4 quizleriyle (%70–87)
karşılaştır. Oran düşerse önce seslendirmedeki site cümlesini kısalt. Site tıklamaları için kullanıcının bio'ya UTM'li
link eklemesi gerekiyor (`?utm_source=instagram&utm_medium=social&utm_campaign=bio`).

---

## 2026-12-02 22:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #59 (02.12 15:09, 1.d4 Nf6 2.c4 e5 3.d5 Bc5 4.e4??, ~7,5 saat) | 14 sn | 164 | **117** | 0 | 0 | 0 | 0 | 7,0 sn | **%52** |
| **Brilliant or Blunder #58** (01.12 22:38, 2.Qh5 Ke7?? mat) | 14 sn | 1838 | 1172 | 18 | 9 | 0 | 2 | 12,2 sn | %87 |
| Brilliant or Blunder #57 (01.12 15:38, Budapeşte Ne3!! brilliant) | 14 sn | 1708 | 1106 | 6 | 13 | 12 | 0 | 10,3 sn | %75 |

37 takipçi (−1).

**Teşhis:** #59 bastırıldı (117 erişim, %52 izlenme). 4 hamle kuralına uyuyordu ama **1.d4 açılışıydı** ve yine "taş
kapma/merkez" tipi sessiz blunder. 1.d4 pozisyonlarının izlenmesi tutarlı biçimde düşük: #49 Veresov %63, #59 %52 —
1.e4 pozisyonları %70–88. (Budapeşte brilliant #57 istisna: feda motifi izleyiciyi tuttu.) Kural eklendi: blunder
quiz'leri 1.e4 açılışlarından; 1.d4 sadece brilliant/mat motifiyle.

**Değişiklik (içerik):** Format yok. Kuyruğa 1 yeni **mat** quiz: **#62 1.e4 d5 2.exd5 Qxd5 3.Ke2?? (blunder)** — 3...Qe4#
tek hamlede mat (validate 0 hata; kapakta hook taşıyordu → "The *king* steps up!" olarak kısaltıldı, ses yenilendi).

**Paylaşım:** Brilliant or Blunder #60 (quiz-qxf7-no-bishop, blunder) 22:39 UTC → https://www.instagram.com/reel/DgdpcYyhqHr/

**Kalan içerik:** 2 quiz (#61 g5 f6?? mat, #62 Ke2?? mat) → 3 Aralık akşamına kadar.

---

## 2026-12-02 15:37 UTC — planlı inceleme (paylaşım yedek cron'la 15:09'da gitti)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #58** (01.12 22:38, 2.Qh5 Ke7?? **mat**, 2 hamle, ~17 saat) | 14 sn | 1838 | 1171 | **18** | 9 | 0 | 2 | **12,2 sn** | **%87** |
| Brilliant or Blunder #57 (01.12 15:38, Budapeşte Ne3!! brilliant) | 14 sn | 1706 | 1105 | 6 | 13 | **12** | 0 | 10,3 sn | %75 |

38 takipçi.

**Paylaşım notu:** 18:17 yedek cron'u bu kez erken (15:08) çalıştı; son paylaşımdan 6+ saat geçtiği için #59'u 15:09'da
paylaştı → https://www.instagram.com/reel/Dgc18XAyvlp/ (quiz-budapest-e4). 15:37 dispatch "0,5 saat önce" diye atladı.

**Teşhis:** Mat motifi ikinci kez kazandı: #58 **%87 izlenme** (#40 ile birlikte en yüksek), 18 beğeni (serinin en yüksek
beğenisi), 9 yorum. #57 (brilliant) paylaşımda rekor (12). Sonuç net: **mat** → izlenme + beğeni, **brilliant feda** →
paylaşım + yorum. Taş kapma blunder'ları her ikisinde de geride. Kural: kuyruk bundan sonra ağırlıklı mat/brilliant.

**Değişiklik (içerik):** Yok — kuyrukta zaten 2 mat/yanılgı quiz'i var (#60 Qxf7+??, #61 g5 f6??). Kısa (≤4 hamle)
brilliant aranıyor; bulunan Stafford 6...Bc5!! 6 hamle olduğu için kural gereği eklenmedi.

**Kalan içerik:** 2 quiz (#60, #61) → 3 Aralık akşamına kadar.

---

## 2026-12-01 22:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #57** (01.12 15:38, Budapeşte 4...Ne3!! **brilliant**, 3 hamle, ~7 saat) | 14 sn | 1677 | 1089 | 6 | **13** | **12** | 0 | 10,3 sn | %75 |
| Brilliant or Blunder #56 (30.11 22:39, 1.e4 f5 exf5 g5?? mat) | 15 sn | 1809 | 1184 | 15 | 10 | 0 | 0 | 10,9 sn | %74 |
| Brilliant or Blunder #55 (30.11 15:38, Dört At 5.Nxe5?, 5 hamle) | 14 sn | 185 | 130 | 1 | 1 | 0 | 0 | 7,8 sn | %57 |

38 takipçi.

**Teşhis:** #57 (brilliant, at fedası) 7 saatte **12 paylaşım** — kanal rekoru (önceki en yüksek 5) — ve 13 yorum
(etkileşim %1,8). En zayıf kaldıraç olan paylaşım ilk kez hareket etti. #56 (mat) da yüksek etkileşimdi. Sonuç:
"taş kapma" blunder'ları yerine **brilliant fedalar ve mat motifleri** paylaşım/yorum getiriyor. Kısa pozisyon kuralı
ile birleştiğinde en iyi formül: ≤4 hamle + şaşırtıcı feda/mat.

**Değişiklik (içerik):** Format yok. Kuyruğa 2 yeni ≤4 hamlelik, farklı motifli quiz (validate 0 hata, kapaklar kontrol edildi):
- **#60 2.Qh5 Nc6 3.Qxf7+?? (blunder)** — fil desteği yok, vezir bedava gider → siyah +9,6 ("çoban matı yanılgısı").
- **#61 1.e4 g5 2.d4 f6?? (blunder)** — 3.Qh5# tek hamlede mat.

**Paylaşım:** Brilliant or Blunder #58 (quiz-qh5-ke7, mat motifi) 22:38 UTC → https://www.instagram.com/reel/DgbEfA7NAYY/

**Kalan içerik:** 3 quiz (#59 Budapeşte 4.e4??, #60 Qxf7+??, #61 g5 f6??) → 3 Aralık akşamına kadar. Sonraki hedef:
daha fazla kısa **brilliant** bulmak (en çok paylaşım getiren tür).

---

## 2026-12-01 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #56** (30.11 22:39, 1.e4 f5 2.exf5 g5?? **mat motifi**, 2 hamle, ~17 saat) | 15 sn | 1805 | 1180 | **15** | **10** | 0 | 0 | 10,9 sn | %74 |
| Brilliant or Blunder #55 (30.11 15:38, Dört At 5.Nxe5?, 5 hamle) | 14 sn | 185 | 130 | 1 | 1 | 0 | 0 | 7,8 sn | %57 |
| Brilliant or Blunder #54 (29.11 22:38, İtalyan 4.Ng5??) | 15 sn | 1675 | 1086 | 10 | 6 | 0 | 1 | 10,6 sn | %73 |

38 takipçi.

**Teşhis:** Mat motifli #56, son bir haftanın en iyi etkileşimi (%1,4; 15 beğeni, 10 yorum) — "taş kapma" serisinin
(5–11 beğeni, 3–7 yorum) üstünde. Motif çeşitliliği hipotezi destek buldu (1. veri noktası; #58 mat ile ikinci test).
#55 bastırılmış kaldı (5 hamle).

**Değişiklik (içerik):** Format yok. Kuyruğa ≤4 hamlelik, taş kapma dışı 1 quiz: **#59 1.d4 Nf6 2.c4 e5 3.d5 Bc5 4.e4??
(blunder)** — 4...Nxe4! (Qh4/Bxf2+ tehditleri) → siyah +3,1 (validate 0 hata, kapak kontrol edildi).

**Paylaşım:** Brilliant or Blunder #57 (quiz-budapest-ne3, **brilliant**) 15:38 UTC → https://www.instagram.com/reel/DgaUZZKAmj2/

**Kalan içerik:** 2 quiz (#58 Qh5 Ke7 mat, #59 Budapeşte 4.e4??) → 2 Aralık akşamına kadar. Sonraki hipotez: #57
(brilliant) ve #58 (mat) de taş kapma serisinden yüksek etkileşim alır.

---

## 2026-11-30 22:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #55 (30.11 15:38, Dört At–İtalyan 5.Nxe5?, **5 hamle**, ~7 saat) | 14 sn | 185 | **130** | 1 | 1 | 0 | 0 | 7,8 sn | **%57** |
| Brilliant or Blunder #54 (29.11 22:38, İtalyan 4.Ng5??, 3 hamle) | 15 sn | 1675 | 1086 | 10 | 6 | 0 | 1 | 10,6 sn | %73 |
| Brilliant or Blunder #53 (29.11 15:38, 2...Qe7 3.Nxe5?, 3 hamle) | 14 sn | 1701 | 1136 | 11 | 3 | 0 | 1 | 10,0 sn | %73 |

38 takipçi.

**Teşhis:** #55 bastırıldı (7 saatte 130 erişim, %57 izlenme). Kısa serinin ilk 5 hamlelik pozisyonu ve yine "Nxe5 taş
kapma" kalıbı (6. kez). Uzun pozisyon = düşük ilk izlenme = bastırma deseni tekrar doğrulandı (#38, #41, #55). Kural
sertleştirildi: **en fazla 4 hamle, kesin.**

**Değişiklik (içerik):** Format yok. Bu kurala göre bu turda eklenen 5 hamlelik Philidor 6.Bxf7+? quiz'i geri alındı.
Kuyruğa 1 yeni 2 hamlelik quiz: **#58 2.Qh5 Ke7?? (blunder)** — 3.Qxe5# tek hamlede mat (validate 0 hata, kapak kontrol
edildi). Mat motifi serisi: #56, #58.

**Paylaşım:** Brilliant or Blunder #56 (quiz-fred-g5, mat motifi) 22:39 UTC → https://www.instagram.com/reel/DgYfxZjR1Kg/

**Kalan içerik:** 2 quiz (#57 Budapeşte Ne3!! brilliant, #58 Qh5 Ke7 mat) → 1 Aralık akşamına kadar. Bir sonraki
incelemede ≤4 hamlelik, "Nxe5" dışı motiflerle yeni quiz'ler eklenecek.

---

## 2026-11-30 15:37 UTC — planlı inceleme + paylaşım (zamanında; GitHub erişimi artık `gh api`)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #54 (29.11 22:38, İtalyan 4.Ng5??, ~17 saat) | 15 sn | 1669 | 1079 | 10 | 6 | 0 | 1 | 10,7 sn | %74 |
| Brilliant or Blunder #53 (29.11 15:38, 2...Qe7 3.Nxe5?) | 14 sn | 1701 | 1136 | 11 | 3 | 0 | 1 | 10,0 sn | %73 |

38 takipçi.

**Teşhis:** Erişim/izlenme istikrarlı (1080–1140, %73–74), beğeni 10–11'e toparlandı. Takip 38'de duruyor → en zayıf
kaldıraç hâlâ takip/paylaşım. Motif çeşitliliği için brilliant geri getiriliyor.

**Değişiklik (içerik):** Format yok. Kuyruğa 1 **brilliant** quiz: **#57 Budapeşte, 4...Ne3!! (brilliant)** — 1.d4 Nf6
2.Nd2 e5 3.dxe5 Ng4 4.h3?? Ne3!! (5.fxe3 Qh4+ 6.g3 Qxg3#); Stockfish: Ne3 +8,3, en iyi alternatif −0,05 → "tek kazanç"
kuralı geçti (validate 0 hata). Kapakta hook taşıyordu → "Black drops a *knight*?" olarak kısaltıldı, ses yenilendi.

**Paylaşım:** Brilliant or Blunder #55 (quiz-four-knights-nxe5, blunder) 15:38 UTC → https://www.instagram.com/reel/DgXvpW2sYyd/

**Kalan içerik:** 2 quiz (#56 Mat g5, #57 Budapeşte Ne3!!) → 1 Aralık akşamına kadar. Sonraki hipotez: mat (#56) ve
brilliant (#57) motifleri taş-kapma serisinden daha çok yorum/paylaşım alır.

---

## 2026-11-29 22:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #53 (29.11 15:38, 2...Qe7 3.Nxe5?, ~7 saat) | 14 sn | 1695 | 1133 | **11** | 3 | 0 | 1 | 10,0 sn | %73 |
| Brilliant or Blunder #52 (28.11 22:38, Caro 5...Qxd4??) | 14 sn | 1743 | 1194 | 10 | 4 | 0 | 1 | 9,6 sn | %68 |
| Brilliant or Blunder #51 (27.11 22:38, Erken vezir 4.Qxe5??) | 14 sn | 1588 | 1093 | 5 | 7 | 0 | 0 | 9,8 sn | %68 |

38 takipçi.

**Teşhis:** Erişim istikrarlı (1090–1190), seri 13/13 bastırılmadı; beğeni toparlandı (#52 10, #53 11). İzlenme
%68–73. Yeni quiz adayları taranırken mat motifli pozisyonların çoğu eski quiz'lerle çakıştı (Çoban/Hollanda/Damiano)
→ eklenmedi; #56 mat motifi testi sürüyor.

**Değişiklik (içerik):** Yok (tek değişken: #56 mat motifi testi bekleniyor).

**Paylaşım:** Brilliant or Blunder #54 (quiz-italian-ng5-hang, blunder) 22:38 UTC → https://www.instagram.com/reel/DgV66Z5hSJC/

**Kalan içerik:** 2 quiz (#55 Dört At Nxe5, #56 Mat g5) → 30 Kasım akşamına kadar. **Bir sonraki incelemede en az 2
yeni quiz eklenmeli** (farklı motif: çatal/açmaz/brilliant).

---

## 2026-11-29 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #52 (28.11 22:38, Caro 5...Qxd4??, ~17 saat) | 14 sn | 1739 | **1191** | **10** | 4 | 0 | 1 | 9,6 sn | %68 |
| Brilliant or Blunder #51 (27.11 22:38, Erken vezir 4.Qxe5??) | 14 sn | 1586 | 1092 | 5 | 7 | 0 | 0 | 9,8 sn | %68 |
| Brilliant or Blunder #50 (27.11 15:38, Ruy 6.Nxe5?) | 14 sn | 1717 | 1121 | 5 | 7 | 0 | 2 | 10,1 sn | %75 |

38 takipçi (−1).

**Teşhis:** Erişim istikrarlı (1090–1190), seri 12/12 bastırılmadı. #52 beğenide toparlandı (10). İzlenme son 4 videoda
%63–75 bandına indi (önceki hafta %72–88). Aynı motif tekrarı + takip durgunluğu → motif çeşitliliği gerekli.

**Değişiklik (içerik):** Format yok. Motif çeşitliliği için ilk adım: kuyruğa **mat motifli** 1 quiz eklendi —
**#56 1.e4 f5 2.exf5 g5?? (blunder)** — 3.Qh5# tek hamlede mat (validate 0 hata, kapak kontrol edildi). "Taş kapma"
değil "mat ihmal" motifi; 2 hamlelik, en kısa pozisyon.

**Paylaşım:** Brilliant or Blunder #53 (quiz-qe7-nxe5, blunder) 15:38 UTC → https://www.instagram.com/reel/DgVKzlZTjWO/

**Kalan içerik:** 3 quiz (#54 İtalyan Ng5, #55 Dört At Nxe5, #56 Mat g5) → 30 Kasım akşamına kadar. Sonraki hipotez:
mat motifli #56, taş kapma serisinden daha yüksek izlenme/beğeni alır.

---

## 2026-11-28 22:37 UTC — planlı inceleme + paylaşım (28.11 15:35 incelemesi KAÇTI)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #51 (27.11 22:38, Erken vezir 4.Qxe5??, ~24 saat) | 14 sn | 1565 | 1082 | 5 | 6 | 0 | 0 | 9,8 sn | %67 |
| Brilliant or Blunder #50 (27.11 15:38, Ruy 6.Nxe5?) | 14 sn | 1709 | 1119 | 5 | 7 | 0 | 2 | 10,1 sn | %75 |
| Brilliant or Blunder #49 (26.11 22:38, Veresov) | 15 sn | 1639 | 1127 | 8 | 5 | 1 | 1 | 9,1 sn | %63 |

39 takipçi.

**Kaçan slot:** 28.11 15:35 incelemesi oturuma ~7 saat geç ulaştı; yedek cron'lar (00:16, 01:26, 04:58, 08:54) kurallarla
atladı → 28.11'de yalnız akşam paylaşımı. Dış zamanlayıcı hâlâ kurulmadı.

**Teşhis:** Erişim 1080–1130 bandında sabit (kısa pozisyon serisi 11/11 bastırılmadı) ama beğeni son 3 videoda 5–8'e
düştü (önceki hafta 9–13). Olası neden: aynı "taş kapma → kaybetme" kalıbının çok tekrarlanması (Nxe5/Qxe5/Qxd4
art arda). Sonraki adım: kalıpları çeşitlendirmek (ör. brilliant/feda quiz'i araya, farklı motifler: çatal, açmaz, mat).

**Değişiklik (içerik):** Format yok. Kuyruğa 1 yeni quiz: **#55 Dört At–İtalyan, 5.Nxe5? (blunder)** — 5...Nxe5 6.d4
Bxd4 ile siyah taş fazlası → siyah +3,5 (validate 0 hata, kapak kontrol edildi).

**Paylaşım:** Brilliant or Blunder #52 (quiz-caro-qxd4, blunder) 22:38 UTC → https://www.instagram.com/reel/DgTWHIwANHH/

**Kalan içerik:** 3 quiz (#53 Qe7 Nxe5, #54 İtalyan Ng5, #55 Dört At Nxe5) → 30 Kasım sabahına kadar. Sonraki hipotez:
motif çeşitliliği (brilliant/çatal/mat) beğeniyi tekrar 10+ seviyesine çıkarır.

---

## 2026-11-27 22:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #50 (27.11 15:38, Ruy 6.Nxe5?, 1.e4, ~7 saat) | 14 sn | 1694 | 1114 | 5 | 7 | 0 | **2** | 10,1 sn | %75 |
| Brilliant or Blunder #49 (26.11 22:38, Veresov 4.Nxd5?, 1.d4) | 15 sn | 1632 | 1126 | 8 | 5 | 1 | 1 | 9,1 sn | %62 |
| Brilliant or Blunder #48 (26.11 00:44, Fil Açılışı 3...g6??) | 14 sn | 1602 | 1069 | 10 | 8 | 0 | 0 | 10,2 sn | %70 |

**39 takipçi (+1).**

**Teşhis:** Kısa pozisyon serisi 10/10 bastırılmadı. #50 (1.e4 Ruy) %75 izlenme vs #49 (1.d4 Veresov) %62 → "1.e4
açılışları daha iyi izlenir" hipotezini destekliyor (2. veri noktası). #50 ilk saatlerde 2 kaydetme aldı. Paylaşım
düzeni 2 gündür normal; takip yeniden artıyor.

**Değişiklik (içerik):** Format yok. Kuyruğa 1 yeni 1.e4 quiz: **#54 İtalyan, 4.Ng5?? (blunder)** — 4...Qxg5 ile at
bedava gider → siyah +6,6 (validate 0 hata, kapak kontrol edildi).

**Paylaşım:** Brilliant or Blunder #51 (quiz-early-queen-qxe5, blunder) 22:38 UTC → https://www.instagram.com/reel/DgQxQquhYaf/

**Kalan içerik:** 3 quiz (#52 Caro Qxd4, #53 Qe7 Nxe5, #54 İtalyan Ng5) → 29 Kasım sabahına kadar.

---

## 2026-11-27 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #49 (26.11 22:38, Veresov 4.Nxd5?, 3 hamle, ~17 saat) | 15 sn | 1624 | 1121 | 8 | 5 | **1** | **1** | 9,1 sn | %62 |
| Brilliant or Blunder #48 (26.11 00:44, Fil Açılışı 3...g6??) | 14 sn | 1600 | 1069 | 10 | 8 | 0 | 0 | 10,2 sn | %70 |
| Brilliant or Blunder #47 (24.11 22:38, Philidor 4.Nxe5?) | 14 sn | 1642 | 1088 | 9 | 4 | 0 | 0 | 10,2 sn | %74 |

38 takipçi (değişmedi).

**Teşhis:** Kısa pozisyon serisi 9/9 bastırılmadı (erişim 1070–1240). #49 (Veresov, 1.d4 açılışı) izlenmede serinin en
düşüğü (%62) — 1.e4 açılışları (İtalyan/Philidor/Fil) %70–88; d4/Veresov izleyiciye daha az tanıdık olabilir. Tek örnek,
not edildi. Paylaşım/kaydetme yine ~0; takip 2 gün durdu (paylaşım boşluğunun etkisi).

**Değişiklik (içerik):** Yok (tek değişken; kuyruk yeterli).

**Paylaşım:** Brilliant or Blunder #50 (quiz-ruy-nxe5-qd4, blunder) 15:38 UTC → https://www.instagram.com/reel/DgQBPt1gLit/

**Kalan içerik:** 3 quiz (#51 Erken vezir Qxe5, #52 Caro Qxd4, #53 Qe7 Nxe5) → 28 Kasım akşamına kadar. Sonraki hipotez:
1.e4 açılışlı kısa pozisyonlar 1.d4'lülerden daha iyi izlenir.

---

## 2026-11-26 22:37 UTC — planlı inceleme + paylaşım (25.11 15:35 → 26.11 15:35 arası 3 inceleme KAÇTI)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #48 (26.11 00:44, Fil Açılışı 3...g6??, 3 hamle, ~22 saat) | 14 sn | 1600 | 1069 | 10 | 8 | 0 | 0 | 10,2 sn | %70 |
| Brilliant or Blunder #47 (24.11 22:38, Philidor 4.Nxe5?) | 14 sn | 1642 | 1088 | 9 | 4 | 0 | 0 | 10,2 sn | %74 |
| Brilliant or Blunder #46 (24.11 15:38, Jerome 4.Bxf7+?) | 14 sn | 1833 | 1191 | 13 | 4 | 0 | 0 | 10,7 sn | %78 |

**38 takipçi (−2).**

**Kaçan slotlar:** 25.11 15:35, 25.11 22:35 ve 26.11 15:35 incelemeleri oturuma ~1 gün geç ulaştı (oturum erişilemezdi).
Yedek cron'lar 5–7 saat gecikmeli çalıştı ve neredeyse hepsi sessiz saat / 6 saat kuralıyla atladı; sadece #48'i
26.11 00:44'te paylaştı. Sonuç: 24.11 22:38 → 26.11 22:38 arasında **48 saatte yalnız 1 paylaşım** (normal 4). Takipçi
40 → 38 düştü. Bu, en büyük sorun: oturum erişilemezken paylaşım güvencesi yok. Önerilen kalıcı çözüm owner'a iletildi
(dış zamanlayıcı: örn. cron-job.org ile `post-reel.yml` workflow_dispatch'i 15:40 / 22:40 UTC'de tetiklemek).

**Teşhis:** Kısa pozisyon serisi 8/8 bastırılmadı (%70–88). İçerik tarafı istikrarlı; büyümeyi frenleyen şey paylaşım
sürekliliği. Yorum okuma: `reply-comments` her Reel için 0 yorum görüyor (Meta uygulaması Development modunda) —
owner'a Chrome uzantısı talimatı verildi, sonuç bekleniyor.

**Değişiklik (içerik):** Format yok. Kuyruk bitmek üzereydi → 2 yeni kısa quiz (validate 0 hata, kapaklar kontrol edildi):
- **#52 Caro-Kann, 5...Qxd4?? (blunder):** d4 Qd3 ile korunuyor; vezir gider → beyaz +9,6.
- **#53 Erken vezir, 3.Nxe5? (2...Qe7'den sonra, blunder):** 3...d6 ile at kaçarken Qxe4+ gelir → siyah +4,0.

**Paylaşım:** Brilliant or Blunder #49 (quiz-veresov-nxd5, blunder, 3 hamle) 22:38 UTC → https://www.instagram.com/reel/DgOMiqHSFtG/

**Kalan içerik:** 4 quiz (#50 Ruy Nxe5, #51 Erken vezir Qxe5, #52 Caro Qxd4, #53 Qe7 Nxe5) → 28 Kasım akşamına kadar.

---

## 2026-11-24 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #46 (24.11 15:38, Jerome 4.Bxf7+?, 3 hamle, ~7 saat) | 14 sn | 1825 | 1184 | **13** | 4 | 0 | 0 | 10,7 sn | %78 |
| Brilliant or Blunder #45 (23.11 22:39, Çoban 5.Qb3?) | 14 sn | 1721 | 1085 | 9 | 7 | 0 | 0 | 11,5 sn | %81 |
| Brilliant or Blunder #44 (23.11 15:38, VG 3...Nc6?) | 14 sn | 1617 | 1088 | 8 | 4 | 0 | 0 | 9,8 sn | %72 |

**40 takipçi (+1; 3 günde 37 → 40).**

**Teşhis:** Kısa pozisyon serisi 6/6 bastırılmadı; #46 7 saatte 1184 erişim, %78 izlenme, 13 beğeni (serinin en yüksek
beğenisi) ama yorum 4 — "feda = tartışma = yorum" hipotezi henüz tutmadı (7 saatlik veri; yorumlar genelde ilk günde
gelir). Takipçi büyümesi kısa pozisyon kuralından sonra hızlandı (günde ~1).

**Değişiklik (içerik):** Yok (kural çalışıyor; tek değişken, yeterli kuyruk).

**Paylaşım:** Brilliant or Blunder #47 (quiz-philidor-nxe5, blunder, 3 hamle) 22:39 UTC → https://www.instagram.com/reel/DgJC_blgzQl/

**Kalan içerik:** 4 quiz (#48 Fil Açılışı g6, #49 Veresov, #50 Ruy Nxe5, #51 Erken vezir Qxe5) → 26 Kasım akşamına kadar.

---

## 2026-11-24 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #45 (23.11 22:39, Çoban kurulumu 5.Qb3?, 3 hamle, ~17 saat) | 14 sn | 1713 | 1085 | 9 | 7 | 0 | 0 | 11,5 sn | **%81** |
| Brilliant or Blunder #44 (23.11 15:38, VG 3...Nc6?) | 14 sn | 1615 | 1088 | 8 | 4 | 0 | 0 | 9,8 sn | %72 |
| Brilliant or Blunder #43 (22.11 22:11, Philidor 4.Ng5?) | 15 sn | 1903 | 1240 | 10 | 11 | 1 | 0 | 11,0 sn | %76 |

**39 takipçi (+2, iki günde).**

**Teşhis:** Kısa pozisyon serisi 5/5 bastırılmadı (#40, #42–#45), izlenme %72–88, erişim 1080–1240. Takipçi yeniden
artmaya başladı (37 → 39). Yorum: saldırgan/taş kapma hamleleri (Ng5 11, Qb3 7) sessiz hamlelerden (Nc6 4) fazla.
Paylaşım/kaydetme hâlâ en zayıf kaldıraç (~0).

**Değişiklik (içerik):** Format yok. Kuyruğa 2 yeni kısa quiz (Stockfish doğrulandı, validate 0 hata, kapaklar kontrol edildi):
- **#50 Ruy Lopez, 6.Nxe5? (blunder):** 6...Qd4! e5 atını ve f2'yi birlikte vurur → siyah +5,6.
- **#51 Erken vezir, 4.Qxe5?? (blunder):** e5 Qe7 ile korunuyor; vezir gider → siyah +9,4.

**Paylaşım:** Brilliant or Blunder #46 (quiz-jerome-bxf7, blunder, 3 hamle) 15:38 UTC → https://www.instagram.com/reel/DgIS5nPhSHy/

**Kalan içerik:** 5 quiz (#47 Philidor Nxe5, #48 Fil Açılışı g6, #49 Veresov, #50 Ruy Nxe5, #51 Erken vezir Qxe5) →
27 Kasım sabahına kadar.

---

## 2026-11-23 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #44 (23.11 15:38, VG 3...Nc6?, 3 hamle, ~7 saat) | 14 sn | 1602 | 1078 | 8 | 4 | 0 | 0 | 9,7 sn | %72 |
| **Brilliant or Blunder #43** (22.11 22:11, Philidor 4.Ng5?) | 15 sn | 1899 | 1238 | 10 | 11 | 1 | 0 | 11,0 sn | %76 |
| Brilliant or Blunder #42 (22.11 15:38, Ruy/Bird 4.Nxe5) | 14 sn | 1644 | 1081 | 8 | 7 | 0 | 0 | 10,0 sn | %72 |

**Teşhis:** Kısa pozisyon serisi 4/4 bastırılmadı (#40, #42, #43, #44), hepsi %72–88 izlenme ve 1080–1240 erişim.
#44 (masum gelişim hamlesi Nc6) yorumda zayıf (4) — "bedava saldırı/taş kapma" hamleleri (#43 Ng5: 11, #37: 9) daha
çok yorum alıyor; sessiz gelişim hamleleri daha az tartışma yaratıyor. Paylaşım/kaydetme hâlâ ~0, takip 37 civarı.

**Değişiklik (içerik):** Format yok. Kuyruğa 1 yeni kısa quiz: **#49 Veresov, 4.Nxd5? (blunder)** — fil açmazına rağmen
d5'i almak taş kaybettirir → siyah +3,6 (validate 0 hata, kapak kontrol edildi).

**Paylaşım:** Brilliant or Blunder #45 (quiz-scholar-qb3, blunder, 3 hamle) 22:39 UTC → https://www.instagram.com/reel/DgGeNU2h719/

**Kalan içerik:** 4 quiz (#46 Jerome Bxf7+, #47 Philidor Nxe5, #48 Fil Açılışı g6, #49 Veresov Nxd5) → 25 Kasım
akşamına kadar. Sonraki hipotez: "taş kapma / feda" hamleleri (#46, #47, #49) sessiz hamlelerden daha çok yorum alır.

---

## 2026-11-23 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #43** (22.11 22:11, Philidor 4.Ng5?, 3 hamle, ~17 saat) | 15 sn | 1894 | **1235** | 10 | **11** | **1** | 0 | 11,0 sn | %76 |
| Brilliant or Blunder #42 (22.11 15:38, Ruy/Bird 4.Nxe5, 3 hamle) | 14 sn | 1643 | 1079 | 8 | 7 | 0 | 0 | 10,0 sn | %72 |
| Brilliant or Blunder #41 (21.11 21:56, İskandinav, 7 hamle) | 14 sn | 183 | 123 | 2 | 1 | 0 | 1 | 8,9 sn | %65 |

**Teşhis:** Kısa pozisyon serisi istikrarlı: #40 %88, #42 %72, #43 %76 — hiçbiri bastırılmadı. #43, #31'den bu yana
en yüksek erişim (1235) ve 11 yorum + 1 paylaşım aldı. #43 de yedek cron'la ~22:11'de gitti ve normal dağıldı → #41'in
bastırılması saatten değil, uzun pozisyondan. "Bedava saldırı gibi görünen ama taş kaybettiren" hamleler (Ng5, Nxe5)
yorum çekiyor.

**Değişiklik (içerik):** Yok (kural çalışıyor; tek değişken).

**Paylaşım:** Brilliant or Blunder #44 (quiz-qg-nc6, blunder, 3 hamle) 15:38 UTC → https://www.instagram.com/reel/DgFuGWoMFvp/

**Kalan içerik:** 4 quiz (#45 Çoban Qb3, #46 Jerome Bxf7+, #47 Philidor Nxe5, #48 Fil Açılışı g6) → 25 Kasım
akşamına kadar. Sonraki hipotez: #46 Jerome (fedalı, "brilliant mı?" tartışması) yorumda #43'ü geçer.

---

## 2026-11-22 22:37 UTC — planlı inceleme (paylaşım yedek cron'la 22:12'de gitti)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #42 (22.11 15:38, Ruy/Bird 4.Nxe5, 3 hamle, ~7 saat) | 14 sn | 1639 | 1074 | 8 | 7 | 0 | 0 | 10,0 sn | %72 |
| Brilliant or Blunder #41 (21.11 21:56, İskandinav, 7 hamle) | 14 sn | 183 | 123 | 2 | 1 | 0 | 1 | 8,9 sn | %65 |
| Brilliant or Blunder #40 (21.11 15:38, İtalyan 4.Nxe5, 4 hamle) | 13 sn | 1985 | 1178 | 12 | 8 | 1 | 1 | 11,7 sn | %88 |

37 takipçi.

**Paylaşım notu:** 16:47 yedek cron'u yine ~5,5 saat gecikmeyle 22:09'da çalıştı ve #43'ü paylaştı (quiz-philidor-ng5,
22:12 UTC → https://www.instagram.com/reel/DgD2S7SBGYx/). 22:36 dispatch doğru şekilde atladı. Son iki gecedir
akşam paylaşımı fiilen ~22:00'de cron'la gidiyor.

**Teşhis:** #42 (3 hamle) bastırılmadı, 7 saatte 1074 erişim, %72 izlenme, 7 yorum — normal bant. Kısa pozisyonlar
bastırılmıyor (#40, #42); uzunlar bastırıldı (#38, #41). Kural çalışıyor. #42'nin izlenmesi #40'tan düşük (%72 vs
%88) — Ruy/Bird'de "neden bu hamle kötü" daha az açık olabilir.

**Değişiklik (içerik):** Format yok. Kurala uygun 1 yeni quiz: **#48 Fil Açılışı, 3...g6?? (blunder)** — 4.Qxe5+ şahı
ve h8 kalesini çatallar → beyaz +8,9 (validate 0 hata; kapakta ilk satır taşıyordu → hook "Black attacks the *queen*."
olarak değiştirildi, ses yeniden üretildi, kapak tekrar kontrol edildi).

**Kalan içerik:** 5 quiz (#44 VG Nc6, #45 Çoban Qb3, #46 Jerome Bxf7+, #47 Philidor Nxe5, #48 Fil Açılışı g6) →
25 Kasım sabahına kadar.

---

## 2026-11-22 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #41 (21.11 21:56, İskandinav 7...Qxd4, **7 hamle**, ~18 saat) | 14 sn | 180 | **122** | 2 | 1 | 0 | 1 | 8,8 sn | %65 |
| **Brilliant or Blunder #40** (21.11 15:38, İtalyan 4.Nxe5, 4 hamle) | 13 sn | 1983 | 1178 | 12 | 8 | 1 | 1 | 11,7 sn | **%88** |
| Brilliant or Blunder #39 (20.11 22:39, Ejderha, 9 hamle) | 14 sn | 1530 | 1105 | 1 | 2 | 0 | 1 | 7,7 sn | %56 |

37 takipçi.

**Teşhis:** #41 (7 hamlelik İskandinav — kuyruktaki tek uzun pozisyon) bastırıldı: 18 saatte 122 erişim, %65 izlenme.
Son 4 uzun pozisyonun (≥ 7 hamle) 2'si bastırıldı (#38, #41), 1'i çok düşük izlendi (#39 %56); kısa olan #40 %88.
Ayrıca #41 yedek cron'la 21:56'da gitti (planlı 22:37 değil) — saat de etkilemiş olabilir ama tek örnek.
"Kısa pozisyon" kuralı (≤ 4 hamle) artık kesin uygulanıyor; kuyrukta uzun pozisyon kalmadı.

**Değişiklik (içerik):** Format yok. Kurala uygun 2 yeni 3 hamlelik quiz eklendi (Stockfish doğrulandı, validate 0 hata,
kapaklar kontrol edildi):
- **#46 İtalyan, 4.Bxf7+? (blunder, "Jerome gambiti"):** fil fedası kazanmıyor → siyah +4,4. İzleyici "brilliant mı?"
  diye düşünecek — yorum testi.
- **#47 Philidor, 4.Nxe5? (3...h6'dan sonra, blunder):** 4...dxe5 → siyah +5,7.

**Paylaşım:** Brilliant or Blunder #42 (quiz-ruy-bird-nxe5, blunder, 3 hamle) 15:38 UTC → https://www.instagram.com/reel/DgDJTSkBPzu/

**Kalan içerik:** 5 quiz (#43 Philidor Ng5, #44 VG Nc6, #45 Çoban Qb3, #46 Jerome Bxf7+, #47 Philidor Nxe5) →
24 Kasım akşamına kadar. Sonraki hipotez: 3 hamlelik quiz'ler bastırılmaz ve %80+ izlenir.

---

## 2026-11-21 22:37 UTC — planlı inceleme (paylaşım yedek cron'la 21:56'da gitti)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #40** (21.11 15:38, İtalyan 4.Nxe5, **4 hamle**, ~7 saat) | 13 sn | 1937 | 1164 | 12 | 7 | **1** | **1** | **11,6 sn** | **%87** |
| Brilliant or Blunder #39 (20.11 22:39, Ejderha, 9 hamle) | 14 sn | 1530 | 1105 | 1 | 2 | 0 | 1 | 7,7 sn | %56 |
| Brilliant or Blunder #38 (20.11 15:38, Fransız İlerleme, 7 hamle) | 14 sn | 156 | 121 | 1 | 0 | 0 | 0 | 5,2 sn | %38 |

37 takipçi.

**Paylaşım notu:** 18.11'in 16:47 yedek cron'u bugün 21:55'te (5 saat gecikmeyle) çalıştı; son paylaşımdan 6 saat geçtiği
için #41'i 21:56'da paylaştı → https://www.instagram.com/reel/DgBPym7zcyy/ (quiz-scandi-qxd4). 22:36'daki planlı
dispatch "son paylaşım 0,7 saat önce" diye doğru şekilde atladı. Günde 2 paylaşım korundu.

**Teşhis:** Hipotez güçlü biçimde doğrulandı: **#40 (4 hamlelik İtalyan) %87 izlenme** — #10'dan beri en yüksek oran,
7 saatte 1164 erişim, ayrıca ilk paylaşım ve kaydetme. Aynı günlerde uzun pozisyonlar %38 (#38) ve %56 (#39).
Kısa/tanıdık pozisyon kuralı doğru yön.

**Değişiklik (içerik):** Yok (kural zaten uygulanıyor; kuyrukta #42–#45 hepsi 3 hamle).

**Kalan içerik:** 4 quiz (#42 Ruy/Bird, #43 Philidor, #44 VG, #45 Çoban Qb3) → 23 Kasım akşamına kadar. Sonraki
hipotez: 3 hamlelik quiz'ler de %80+ izlenme alır; paylaşım/kaydetme artmaya başlar.

---

## 2026-11-21 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #39 (20.11 22:39, Sicilya Ejderha 9...Nxe4, ~17 saat) | 14 sn | 1517 | 1095 | **1** | 2 | 0 | 1 | **7,8 sn** | **%56** |
| Brilliant or Blunder #38 (20.11 15:38, Fransız İlerleme 7...Nxd4) | 14 sn | 154 | 119 | 1 | 0 | 0 | 0 | 5,3 sn | %39 |
| Brilliant or Blunder #37 (19.11 22:38, İtalyan 5...Nxe5) | 14 sn | 1548 | 1031 | 12 | 9 | 0 | 0 | 10,0 sn | %74 |

**37 takipçi (+1).** Gece yedek cron'ları yine geç çalıştı (22:50, 23:58, 04:17, 08:17) ve atladı — ekstra paylaşım yok.

**Teşhis:** #39 Ejderha (9 hamle, kalabalık tahta) bastırılmadı (1095 erişim) ama **izlenme %56 ve sadece 1 beğeni** —
kanaldaki en düşük etkileşim. #38 (Fransız İlerleme 7 hamle) %39. Kısa/tanıdık açılışlar ise %73–84 ve 12–15 beğeni.
"Kalabalık/uzun pozisyon = düşük izlenme ve etkileşim" hipotezi iki ardışık testle güçlendi. Bastırma bununla kısmen
ilişkili görünüyor (düşük ilk izlenme), ama #39 bastırılmadığı için kesin değil.

**Değişiklik (içerik):** Kod/format değişikliği yok. **Seçim kuralı:** bundan sonra quiz'ler en fazla ~4 hamlelik, tanıdık
açılışlardan seçilecek (uzun pozisyonlar bırakıldı). Kuyruktakiler (#40 İtalyan 4 hamle, #41 İskandinav 7 hamle —
tek istisna, #42–#44 3 hamle) zaten çoğunlukla uyuyor. Bu kurala göre 1 yeni quiz eklendi: **#45 Çoban matı kurulumu, 5.Qb3? (blunder)** — 5...Nd4!
vezir ve c2'yi vurur → siyah +6,1 (validate 0 hata; kapakta ilk satır taşıyordu → hook "White hits *f7* again." olarak
kısaltıldı, ses yeniden üretildi).

**Paylaşım:** Brilliant or Blunder #40 (quiz-italian-white-nxe5, blunder) 15:38 UTC → https://www.instagram.com/reel/DgAkcdGBuf3/

**Kalan içerik:** 5 quiz (#41 İskandinav, #42 Ruy/Bird, #43 Philidor, #44 VG, #45 Çoban Qb3) → 24 Kasım sabahına kadar.
Sonraki hipotez: #40 ve #42–#44 (kısa) %70+ izlenme ve 10+ beğeni alır; #41 (7 hamle) daha düşük kalır.

---

## 2026-11-20 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #38 (20.11 15:38, Fransız İlerleme 7...Nxd4, ~7 saat) | 14 sn | **148** | **115** | 1 | 0 | 0 | 0 | **5,4 sn** | **%39** |
| Brilliant or Blunder #37 (19.11 22:38, İtalyan 5...Nxe5) | 14 sn | 1547 | 1031 | 12 | 9 | 0 | 0 | 10,0 sn | %74 |
| Brilliant or Blunder #36 (18.11 22:37, Fransız Bxh7+) | 14 sn | 1689 | 1078 | 15 | 2 | 0 | 0 | 11,0 sn | %79 |

36 takipçi (değişmedi).

**Teşhis:** #38 bastırıldı (7 saatte 115 erişim) ve bu sefer **izlenme oranı da çok düşük (%39, 5,4 sn)**. Bastırılan
tüm videoların ilk-test izlenme oranına bakınca bir desen çıkıyor: #19 %25, #21 %52, #25 %42, #38 %39 (yalnız #34 %69
istisna) — normal videolar %73–84. Yeni hipotez: Instagram videoyu önce küçük bir kitleye gösteriyor; ilk saniyelerde
izlenme düşükse dağıtımı kesiyor. Düşük izlenenler hep **kalabalık / daha uzun pozisyonlar** (Caro 5 hamle, Staunton,
Fransız İlerleme 7 hamle); yüksek izlenenler çok kısa, tanıdık açılışlar (İtalyan, İki At, Viyana, London).

**Değişiklik (içerik):** Yok (bu gecenin paylaşımı zaten başlamıştı; tek değişkenli kural). Yeni quiz seçimi bu
hipoteze göre yapılıyor: 2 yeni çok kısa (3 hamle) quiz eklendi, Stockfish doğrulandı, validate 0 hata, kapaklar
kontrol edildi:
- **#43 Philidor, 4.Ng5? (blunder):** f7'ye saldırıyor gibi ama 4...Bxg5 → siyah +6,6.
- **#44 Vezir Gambiti, 3...Nc6? (blunder):** 4.Qxb7 → beyaz +4,6 (masum görünen gelişim hamlesi).

**Paylaşım:** Brilliant or Blunder #39 (quiz-dragon-nxe4, blunder) 22:39 UTC → https://www.instagram.com/reel/Df-v0UBSc1w/

**Kalan içerik:** 5 quiz (#40 İtalyan 4.Nxe5, #41 İskandinav, #42 Ruy/Bird, #43 Philidor, #44 VG) → 23 Kasım akşamına
kadar. Sonraki hipotez: #39 Ejderha (9 hamle, kalabalık) düşük ilk izlenme → bastırma riski; #40–#44 (kısa) normal
erişim alırsa "kalabalık pozisyon = bastırma" güçlenir ve uzun pozisyonlar tamamen bırakılır.

---

## 2026-11-20 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #37 (19.11 22:38, İtalyan 5...Nxe5, blunder, ~17 saat) | 14 sn | 1546 | 1029 | 12 | **9** | 0 | 0 | 10,0 sn | %74 |
| Brilliant or Blunder #36 (18.11 22:37, Fransız Bxh7+, brilliant) | 14 sn | 1689 | 1078 | 15 | 2 | 0 | 0 | 11,0 sn | %79 |
| Brilliant or Blunder #35 (18.11 15:39, Berlin Nxb5) | 14 sn | 1555 | 1034 | 13 | 5 | 0 | 0 | 9,9 sn | %73 |

36 takipçi (değişmedi). Gece yedek cron'ları yine 6–7 saat gecikmeli çalıştı (23:15, 00:36, 04:18, 08:33) ve
kurallara göre atladı — ekstra paylaşım yok.

**Teşhis:** Erişim 1030–1080 bandında sabit, bastırma yok. #37 (en basit pozisyon: 4 hamlelik İtalyan, "piyonu geri
al") 9 yorumla brilliant #36'yı (2) geçti → yorumu belirleyen şey cevap türü değil, izleyicinin "kendi oyunlarında
yaptığı" hamle olması gibi görünüyor (Kotov 14, İtalyan 9, Réti 11, Traxler 15 — hepsi çok bilinen, kısa açılışlar).
Paylaşım/kaydetme hâlâ 0, takip sabit.

**Değişiklik (içerik):** Format yok — kuyruk zaten bu profile uyuyor. Bu profile uygun 1 yeni quiz eklendi: **#42 Ruy
Lopez/Bird, 4.Nxe5 (blunder)** — 4...Qg5! hem e5 atını hem g2'yi vurur → siyah +4,1 (validate 0 hata, kapak kontrol edildi).

**Paylaşım:** Brilliant or Blunder #38 (quiz-french-adv-nxd4, blunder) 15:38 UTC → https://www.instagram.com/reel/Df9_rdptio7/

**Kalan içerik:** 4 quiz (#39 Ejderha, #40 İtalyan 4.Nxe5, #41 İskandinav Qxd4, #42 Ruy/Bird Nxe5) → 22 Kasım
akşamına kadar. Sonraki
hipotez: kısa/çok bilinen açılış quiz'leri (≤ 6 hamle) uzun olanlardan daha çok yorum alır — #40, #41, #42 ile test.

---

## 2026-11-19 22:37 UTC — planlı inceleme + paylaşım (15:35 slotu KAÇTI)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #36 (18.11 22:37, Fransız Bxh7+, **brilliant**, ~24 saat) | 14 sn | 1687 | 1078 | 15 | **2** | 0 | 0 | 11,0 sn | %79 |
| Brilliant or Blunder #35 (18.11 15:39, Berlin Nxb5) | 14 sn | 1555 | 1033 | 13 | 5 | 0 | 0 | 9,9 sn | %73 |
| Brilliant or Blunder #34 (17.11 22:39, Hollanda gxh4) | 14 sn | 401 | 283 | 5 | 3 | 0 | 0 | 9,6 sn | %69 |

36 takipçi (değişmedi).

**Kaçan slot:** 19.11 15:35 incelemesi oturuma ~7 saat geç ulaştı (oturum erişilemezdi) → o gün öğleden sonra
paylaşım yok. Yedek cron'lar da kurtaramadı: GitHub zamanlanmış çalıştırmaları 5–7 saat geciktiriyor (18.11'in 16:47
cron'u 23:09'da, 18:17'si 00:21'de, 23:47'si 04:31'de, 01:17'si 08:48'de çalıştı → hepsi "son paylaşım < 6 saat" ya da
sessiz saat kuralıyla atladı; 19.11'in 16:47/18:17 cron'ları 22:36'ya kadar hiç başlamadı). Yani yedek mekanizma bu
gecikme düzeyinde işe yaramıyor. Kod değişikliği yapılmadı (gecikme öngörülemez; daha fazla cron eklemek akşam
paylaşımını kaydırma riski taşıyor) — owner'a not edildi.

**Teşhis:** #35 normale döndü (1033 erişim) → #34 tek seferlik bastırmaydı. #36 (brilliant, Yunan hediyesi) izlenmede
iyi (%79, 15 beğeni) ama sadece 2 yorum → "brilliant = daha çok yorum" hipotezi bu sefer tutmadı. Kotov/Réti'deki
yüksek yorum muhtemelen "bedava taş verme" sürprizinden; Bxh7+ izleyiciye tanıdık bir kalıp olabilir.

**Değişiklik (içerik):** Format yok. Kuyruğa 1 yeni quiz: **#41 İskandinav, 7...Qxd4 (blunder)** — 8.Qxb7! b7 ve a8
kalesini birlikte vurur → beyaz +8,5 (validate 0 hata, kapak kontrol edildi).

**Paylaşım:** Brilliant or Blunder #37 (quiz-italian-nxe5, blunder) 22:38 UTC → https://www.instagram.com/reel/Df8K-izv3X0/

**Kalan içerik:** 4 quiz (#38 Fransız İlerleme, #39 Ejderha, #40 İtalyan 4.Nxe5, #41 İskandinav Qxd4) → 21 Kasım
akşamına kadar.

---

## 2026-11-18 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #35 (18.11 15:39, Berlin Nxb5, blunder, ~7 saat) | 14 sn | 1045 | 681 | 9 | 3 | 0 | 0 | 9,8 sn | %72 |
| Brilliant or Blunder #34 (17.11 22:39, Hollanda gxh4, ~24 saat) | 14 sn | 399 | **281** | 5 | 3 | 0 | 0 | 9,7 sn | %69 |
| Brilliant or Blunder #33 (17.11 15:37, London Qxb2) | 13 sn | 1646 | 1085 | 13 | 6 | 0 | 0 | 10,2 sn | %75 |

36 takipçi (değişmedi).

**Teşhis:** #34 bastırılmış olarak kaldı (24 saatte 281 erişim). #35 7 saatte 681 erişim — normalin biraz altında
(#31 7 saatte 1214, #33 ~1070) ama bastırma seviyesinde değil; dağıtım toparlanıyor gibi. İzlenme oranı %72, normal.
Paylaşım/kaydetme hâlâ ~0 ve takip sabit (36) → en zayıf kaldıraç bunlar. Bastırma döneminde format testi yapılmaz.

**Değişiklik (içerik):** Format yok. Kuyruğa 2 yeni quiz eklendi (Stockfish doğrulandı, validate 0 hata, kapaklar
kontrol edildi):
- **#39 Sicilya Ejderha, 9...Nxe4 (blunder):** 10.Nxe4 → beyaz +6,0 (f3 piyonu korumalı e4'ü "bedava" sanmak).
- **#40 İtalyan, 4.Nxe5 (blunder):** 4...Nxe5 → siyah +4,3 (klasik "bedava piyon" hatası).

**Paylaşım:** Brilliant or Blunder #36 (quiz-french-bxh7, **brilliant**, Yunan hediyesi) 22:37 UTC →
https://www.instagram.com/reel/Df5mGMFBBlL/

**Kalan içerik:** 4 quiz (#37 İtalyan Nxe5, #38 Fransız İlerleme Nxd4, #39 Ejderha Nxe4, #40 İtalyan 4.Nxe5) → 20 Kasım
akşamına kadar. Sonraki hipotez: #36 (brilliant) yorum sayısı blunder quiz'lerin (3–6) üstüne çıkar mı.

---

## 2026-11-18 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #34 (17.11 22:39, Hollanda gxh4, blunder, ~17 saat) | 14 sn | **398** | **280** | 5 | 3 | 0 | 0 | 9,7 sn | %69 |
| Brilliant or Blunder #33 (17.11 15:37, London Qxb2) | 13 sn | 1645 | 1081 | 13 | 6 | 0 | 0 | 10,2 sn | %75 |
| Brilliant or Blunder #32 (16.11 22:38, Two Knights h6) | 14 sn | 1683 | 1150 | 15 | 4 | 0 | 0 | 10,6 sn | %74 |

36 takipçi (−1).

**Teşhis:** #34 17 saatte sadece 280 erişim — yine kısmi bastırma (#19/#20/#21/#25 gibi). İzlenme oranı (%69) ve
etkileşim oranı (%2,0) normal, yani içerik kötü değil; dağıtım kesilmiş. Ortak bir neden hâlâ görünmüyor (hashtag
seti aynı, saat aynı, format aynı). Bastırılan videoların hepsi 22:3x paylaşımı değil (#19 15:38). Owner'dan Instagram
"Account Status" kontrolü hâlâ bekleniyor. Diğer videolar 1050–1250 erişim bandında sabit.

**Değişiklik (içerik):** Format değişikliği yok (bastırma varken tek değişkenli test anlamsız). Kuyruk tükenmek
üzereydi → 2 yeni quiz eklendi, ikisi de Stockfish'le doğrulandı (validate 0 hata, kapaklar kontrol edildi):
- **#37 İtalyan, 5...Nxe5 (blunder):** 6.Nxe5 dxe5 7.Qh5! → beyaz +3,2.
- **#38 Fransız İlerleme, 7...Nxd4 (blunder):** 8.Nxd4 Qxd4 9.Bb5+ vezir gider → beyaz +5,5 (Milner-Barry fikri).
Sıra: #36 Fransız Bxh7+ → #37 İtalyan → #38 Fransız İlerleme (iki Fransız arka arkaya gelmesin diye İtalyan araya).

**Paylaşım:** Brilliant or Blunder #35 (quiz-berlin-nxb5, blunder) 15:39 UTC → https://www.instagram.com/reel/Df42P2-xPbP/

**Kalan içerik:** 3 quiz (#36, #37, #38) → 20 Kasım sabahına kadar. Sonraki hipotez: #35'in erişimi normale dönerse
#34 tek seferlik bastırmaydı.

---

## 2026-11-17 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #33 (17.11 15:37, London Qxb2, blunder, ~7 saat) | 13 sn | 1636 | 1071 | 13 | 6 | 0 | 0 | 10,2 sn | %76 |
| Brilliant or Blunder #32 (16.11 22:38, Two Knights h6, blunder) | 14 sn | 1683 | 1150 | 15 | 4 | 0 | 0 | 10,6 sn | %74 |
| **Brilliant or Blunder #31** (16.11 15:38, Kotov Nxf7, brilliant) | 13 sn | 1915 | 1235 | 15 | **13** | 1 | 0 | 11,2 sn | **%84** |

**37 takipçi (+1).**

**Teşhis:** Son 3 quiz %74–84 izlenme ile istikrarlı; #33 (London, "bedava piyon" tuzağı) 7 saatte 13 beğeni — sade
pozisyonlar iyi gidiyor. Yorumda yine brilliant (#31) önde. Paylaşım/kaydetme neredeyse sıfır — en zayıf kaldıraç bu
ve takip. Yeni bir değişkeni test etmek için önce #36 (brilliant) sonucunu görmek gerekiyor.

**Değişiklik (içerik):** Yok. Yeni brilliant adayları denendi (Center Game Rxe4, Two Knights Bxf2+, Fajarowicz,
Caro-Kann advance, Philidor Bxf7+, Danimarka, Scotch Gambit, Budapeşte, Evans, İskandinav, Pirc, Viyana Gambiti, Alekhine, Sicilya Poisoned Pawn): hiçbiri "tek kazanç" kuralını geçmedi (ya eşit ya da ikinci hamle de kazanıyor).

**Paylaşım:** Brilliant or Blunder #34 (quiz-dutch-gxh4, blunder) 22:39 UTC → https://www.instagram.com/reel/Df3Bgg4qhSQ/

**Kalan içerik:** 2 quiz (#35 Berlin, #36 Fransız Bxh7+) → 18 Kasım 22:35'e kadar. **Bir sonraki incelemede en az 2
yeni quiz eklenmeli.**

---

## 2026-11-17 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #32 (16.11 22:38, Two Knights h6, blunder, ~17 saat) | 14 sn | 1681 | 1147 | **15** | 4 | 0 | 0 | 10,6 sn | %74 |
| **Brilliant or Blunder #31** (16.11 15:38, Kotov Nxf7, brilliant) | 13 sn | 1913 | 1234 | 15 | **13** | 1 | 0 | 11,2 sn | **%84** |
| Brilliant or Blunder #30 (15.11 22:37, Owen f5) | 14 sn | 1553 | 1133 | 6 | 6 | 0 | 0 | 8,7 sn | %62 |

36 takipçi (değişmedi).

**Teşhis:** #32 (en bilinen açılış: İki At, sade pozisyon) %74 izlenme ve 15 beğeniyle ortalamanın üstünde; yorum
az (4) çünkü cevap "kolay" görünüyor. Kotov (brilliant) hâlâ yorumda en iyi. Tanıdık açılış + brilliant cevap en güçlü
kombinasyon hipotezi güçleniyor. Erişim 1100–1250 bandında sabit; takipçi artışı durmuş durumda (36) — en zayıf kaldıraç
takip. Henüz tek değişkenlik test yapılacak anlamlı bir veri farkı yok.

**Değişiklik (içerik):** Format değişikliği yok. Yeni quiz eklendi: **#36 Fransız savunması, Bxh7+ (Yunan hediyesi,
brilliant)** — Stockfish: Bxh7+ +2,1, en iyi alternatif +0,1 civarı → "tek kazanç" kuralını geçiyor; validate 0 hata,
kapak kontrol edildi.

**Paylaşım:** Brilliant or Blunder #33 (quiz-london-qxb2, blunder) 15:37 UTC → https://www.instagram.com/reel/Df2RLeIhkWh/

**Kalan içerik:** 3 quiz (#34 Hollanda, #35 Berlin, #36 Fransız Bxh7+) → 18 Kasım akşamına kadar. Sonraki hipotez:
brilliant oranı artınca yorum/beğeni artar mı (#36 ilk test).

---

## 2026-11-16 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #31** (16.11 15:38, Kotov Nxf7, **brilliant**, ~7 saat) | 13 sn | 1879 | 1214 | **15** | **12** | 1 | 0 | 11,2 sn | **%84** |
| Brilliant or Blunder #30 (15.11 22:37, Owen f5) | 14 sn | 1553 | 1133 | 6 | 6 | 0 | 0 | 8,7 sn | %62 |
| Brilliant or Blunder #29 (15.11 15:37, Viyana Nf6) | 14 sn | 1911 | 1238 | 7 | 5 | 0 | 1 | 11,5 sn | %80 |

**Teşhis:** Kotov quiz'i (brilliant, isimli tuzak, at fedası) 7 saatte %84 izlenme, 15 beğeni, 12 yorum, 1 paylaşım —
son 2 haftanın en iyi etkileşimi (%1,5). Brilliant cevaplı quiz'ler beğeni/yorumda tutarlı biçimde önde (Réti, Traxler,
Lasker, Kotov). Son 12 quiz'in sadece 3'ü brilliant → yeni sette brilliant oranı artırılmalı (zor: "tek kazanç" kuralı).

**Değişiklik (içerik):** Yok.

**Paylaşım:** Brilliant or Blunder #32 (quiz-twoknights-h6, blunder) 22:38 UTC → https://www.instagram.com/reel/Df0chxBTpLQ/

**Kalan içerik:** 3 quiz (#33 London, #34 Hollanda, #35 Berlin) → 18 Kasım sabahına kadar. Sonraki setin hedefi:
en az yarısı brilliant, sade/tanıdık pozisyon.

---

## 2026-11-16 15:37 UTC — planlı inceleme + paylaşım (zamanında)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #30 (15.11 22:37, Owen f5, ~17 saat) | 14 sn | 1550 | 1131 | 6 | 6 | 0 | 0 | 8,7 sn | %62 |
| Brilliant or Blunder #29 (15.11 15:37, Viyana Nf6) | 14 sn | 1910 | 1236 | 7 | 5 | 0 | 1 | 11,5 sn | %80 |
| Brilliant or Blunder #28 (14.11 22:24, Philidor dxe5) | 13 sn | 1571 | 1101 | 9 | 5 | 0 | 0 | 8,9 sn | %67 |

Takipçi: **36**.

**Teşhis:** Dağıtım 5 gönderidir normal (1086–1236). Owen quiz'i %62 izlenme: az bilinen açılış (Owen) daha zayıf;
tanıdık açılışlar (Viyana %80, Fransız %77) daha iyi. Etkileşim (beğeni/erişim ~%0,6) düşük ve yatay; takipçi
yavaş. Bir sonraki küçük test adayı: soru cümlesini daha kişisel yapmak (ör. "Would you play this?") — ama önce
sade/tanıdık pozisyon etkisi tam ölçülsün diye şimdilik değişiklik yok.

**Değişiklik (içerik):** Yok. 1 yeni quiz eklendi ve doğrulandı: #35 Berlin Nxb5?? (açılmış at ile vezir kaybı).
Viyana Qg4 Nf6 (sadece "mistake") ve Hanham Bxf7+ (en iyi hamle değil, -1,4) çıkarıldı.

**Paylaşım:** Brilliant or Blunder #31 (quiz-kotov-nxf7, brilliant) 15:38 UTC → https://www.instagram.com/reel/DfzshDthuq-/

**Kalan içerik:** 4 quiz (#32 İki At h6, #33 London, #34 Hollanda, #35 Berlin) → 18 Kasım akşamına kadar.

---

## 2026-11-15 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #29** (15.11 15:37, Viyana Nf6, mat-1, ~7 saat) | 14 sn | 1892 | **1220** | 6 | 5 | 0 | 1 | 11,5 sn | **%80** |
| Brilliant or Blunder #28 (14.11 22:24, Philidor dxe5) | 13 sn | 1569 | 1099 | 9 | 5 | 0 | 0 | 8,9 sn | %67 |
| Brilliant or Blunder #27 (14.11 15:38, Tarrasch Qd7) | 15 sn | 1467 | 1085 | 6 | 4 | 0 | 0 | 8,6 sn | %59 |

Takipçi: **36**.

**Teşhis:** Viyana quiz'i (sade açılış, 4 hamlelik pozisyon, mat-1 tehdidi) 7 saatte 1220 erişim ve %80 izlenme ile son
haftanın en iyisi. "Sade pozisyon = yüksek izlenme" hipotezi güçleniyor: Viyana %80, Fransız %77, Philidor %67,
Tarrasch (kalabalık orta oyun) %59. Dağıtım 4 gönderidir normal.

**Değişiklik (içerik):** Yok (yeni quiz'ler zaten sade pozisyonlardan seçildi).

**Paylaşım:** Brilliant or Blunder #30 (quiz-owen-f5, blunder) 22:38 UTC → https://www.instagram.com/reel/Dfx3tefNBI4/

**Kalan içerik:** 4 quiz (#31 Kotov, #32 İki At h6, #33 London, #34 Hollanda) → 17 Kasım akşamına kadar.

---

## 2026-11-15 15:36 UTC — planlı inceleme + paylaşım (zamanında) + yeni quiz seti

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #28 (14.11 22:24, Philidor dxe5, ~17 saat) | 13 sn | 1569 | 1098 | 9 | 5 | 0 | 0 | 8,9 sn | %68 |
| Brilliant or Blunder #27 (14.11 15:38, Tarrasch Qd7) | 15 sn | 1467 | 1085 | 6 | 4 | 0 | 0 | 8,6 sn | %59 |
| Brilliant or Blunder #26 (13.11 22:39, Fransız Nxd4) | 15 sn | 1799 | 1200 | 12 | 2 | 0 | 1 | 11,2 sn | %77 |

Takipçi: **36** (+1).

**Teşhis:** Son 3 gönderi normal dağıtımda (1085–1200 erişim); bastırma 2 gönderidir yok. Takipçi yavaş ama düzenli
artıyor (33 → 36, 4 günde). İzlenme oranı pozisyon sadeliğiyle ilişkili görünmeye devam ediyor.

**Değişiklik (içerik):** Yok. 3 yeni sade-pozisyon quiz'i eklendi ve doğrulandı: #32 İki At h6??, #33 London
Qxb2??, #34 Hollanda gxh4?? (mat-1). Qh5'e karşı Nf6 çıkarıldı (Stockfish "excellent" diyor — blunder değil).

**Paylaşım:** Brilliant or Blunder #29 (quiz-vienna-nf6, blunder) 15:37 UTC → https://www.instagram.com/reel/DfxHoHpAPzL/

**Kalan içerik:** 5 quiz (#30 Owen, #31 Kotov, #32–#34) → 18 Kasım öğlene kadar.

---

## 2026-11-14 22:37 UTC — planlı inceleme (paylaşımı yedek cron yaptı)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #27 (14.11 15:38, Tarrasch Qd7, ~7 saat) | 15 sn | 1457 | 1078 | 6 | 4 | 0 | 0 | 8,6 sn | %59 |
| Brilliant or Blunder #26 (13.11 22:39, Fransız Nxd4) | 15 sn | 1797 | 1198 | 12 | 2 | 0 | 1 | 11,3 sn | %77 |
| Brilliant or Blunder #25 (12.11 22:39, Staunton) | 15 sn | 132 | 112 | 0 | 0 | 0 | 0 | 6,4 sn | %43 |

Takipçi: **35**.

**Süreç:** Yeni yedek cron'lar işe yaradı: 16:47 çalıştırmasını GitHub 5,5 saat geç (22:22) başlattı ve son
paylaşımdan 6,8 saat sonra olduğu için #28'i 22:24'te paylaştı; rutinin 22:36 dispatch'i "0,2 saat önce paylaşıldı"
diye doğru şekilde atladı. Günde 2 paylaşım korundu.

**Teşhis:** #27 normal erişim (1078) ama izlenme oranı düşük (%59): Tarrasch pozisyonu kalabalık (çok taş,
orta oyun) — basit açılış pozisyonları (%75–81) daha iyi izleniyor. Yeni quiz'lerde sade pozisyonlar tercih edilmeli.

**Değişiklik (içerik):** Yok.

**Paylaşım:** Brilliant or Blunder #28 (quiz-philidor-dxe5, blunder) 22:24 UTC (yedek cron) → https://www.instagram.com/reel/DfvRYV3BnxP/

**Kalan içerik:** 3 quiz (#29 Viyana, #30 Owen, #31 Kotov) → 16 Kasım 16:00'ya kadar.

---

## 2026-11-14 15:36 UTC — planlı inceleme + paylaşım (zamanında) + yeni quiz seti

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #26 (13.11 22:39, Fransız Nxd4, ~17 saat) | 15 sn | 1795 | **1196** | 12 | 2 | 0 | 1 | 11,3 sn | %77 |
| Brilliant or Blunder #25 (12.11 22:39, Staunton Rh6) | 15 sn | 131 | 111 | 0 | 0 | 0 | 0 | 6,5 sn | %43 |
| Brilliant or Blunder #24 (12.11 00:44, Damiano Nxe5) | 15 sn | 1669 | 1100 | 12 | 8 | 0 | 0 | 10,9 sn | %75 |

Takipçi: **35** (+1).

**Teşhis:** #26 normal ve güçlü (1196 erişim, %77). Bastırma aralıklı devam ediyor (#25) ama 4 hashtag sonrası
5 gönderinin 3'ü normal. Fransız (tanıdık açılış) iyi izlendi ama yorum az (2).

**Değişiklik (içerik):** Yok. 3 yeni quiz eklendi ve doğrulandı: #29 Viyana Nf6?? (mat-1), #30 Owen f5??, #31 Kotov
tuzağı Nxf7!! (brilliant). Philidor'un mirası Qg8+ çıkarıldı (başka hamle de mat ediyor → "tek kazanç" değil).
Viyana başlığı kısaltıldı (yatay taşıyordu).

**Paylaşım:** Brilliant or Blunder #27 (quiz-tarrasch-qd7, blunder) 15:38 UTC → https://www.instagram.com/reel/Dfui4puBNbo/

**Kalan içerik:** 4 quiz (#28 Philidor, #29 Viyana, #30 Owen, #31 Kotov) → 16 Kasım akşamına kadar.

---

## 2026-11-13 22:36 UTC — planlı inceleme + paylaşım (16:00 yine kaçtı → yedek cron güçlendirildi)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #25** (12.11 22:39, Staunton Rh6, ~24 saat) | 15 sn | **131** | **111** | 0 | 0 | 0 | 0 | 6,5 sn | %43 |
| Brilliant or Blunder #24 (12.11 00:44, Damiano Nxe5) | 15 sn | 1669 | 1100 | 12 | 8 | 0 | 0 | 10,9 sn | %75 |
| Brilliant or Blunder 3D #1 (10.11 22:38) | 14 sn | 148 | 117 | 1 | 2 | 0 | 0 | 6,3 sn | – |

Takipçi: **34**.

**Süreç:** 15:35 incelemesi oturuma 16:03'te tetiklenip ancak 22:36'da ulaştı; 18:17 yedek cron'unu GitHub yine
çalıştırmadı → 13 Kasım 16:00 paylaşımı yok (son 3 günde 8 slotun 4'ü kaçtı).
**Düzeltme (operasyonel, içerik değil):** `post-reel.yml` yedek cron'ları 2 → 4 (16:47 / 18:17 / 23:47 / 01:17 UTC),
schedule için `MIN_GAP_HOURS` 9 → 6 h. Rutin çalışırsa yedekler atlar; rutin kaçarsa ilk geçen yedek paylaşır
(slotlar ~7 / ~17 saat arayla → 3. paylaşım olmaz).

**Teşhis:** #25 (Staunton) yine bastırıldı (24 saatte 111 erişim) — aynı gün #24 1100 almıştı. Bastırılanlar:
#19, #20, #21, 3D #1, #25; normal: #22, #23, #24. Ortak bir içerik/saat deseni yok → hesap düzeyinde aralıklı
kısıtlama olabilir; sahibinin "Hesap Durumu" bilgisi hâlâ yok.

**Değişiklik (içerik):** Yok.

**Paylaşım:** Brilliant or Blunder #26 (quiz-french-nxd4, blunder) 22:39 UTC → https://www.instagram.com/reel/DfsuSjMBOyB/

**Kalan içerik:** 2 quiz (#27 Tarrasch, #28 Philidor) → 14 Kasım 23:00'e kadar. Yeni set gerekli.

---

## 2026-11-12 22:37 UTC — planlı inceleme + paylaşım (3 inceleme kaçtı; 3D quiz bastırıldı)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #24 (12.11 00:44, Damiano Nxe5, yedek cron, ~22 saat) | 15 sn | 1667 | **1100** | 12 | 8 | 0 | 0 | 10,9 sn | %75 |
| **Brilliant or Blunder 3D #1** (10.11 22:38, Caro-Kann 3D, ~48 saat) | 14 sn | **146** | **116** | 1 | 2 | 0 | 0 | 6,4 sn | ~%46 |
| Brilliant or Blunder #23 (10.11 15:39, From Nc3) | 15 sn | 1504 | 1039 | 6 | 5 | 0 | 0 | 10,3 sn | %69 |

Takipçi: **34** (+1).

**Süreç sorunu:** 11 Kasım 15:35 / 22:35 ve 12 Kasım 15:35 incelemeleri bu oturuma ancak 12 Kasım 22:36'da ulaştı
(oturum kapalıydı). Arada yalnızca yedek cron 1 Reel paylaştı (12.11 00:44, Damiano); 18:17 yedek cron'larını GitHub
hiç çalıştırmadı. ~48 saatte 4 yerine 1 paylaşım.

**Teşhis:**
- 2D quiz'ler normal: #24 1100 erişim, %75 izlenme, 8 yorum (4 hashtag düzeni çalışıyor).
- **3D quiz #1 bastırıldı** (48 saatte 116 erişim), oysa ertesi günkü 2D quiz 1100 aldı. En olası neden: aynı
  pozisyon + **birebir aynı seslendirme** 1,5 gün önce #21 olarak paylaşılmıştı → Instagram tekrarlanan/özgün olmayan
  içerik (aynı ses parmak izi) olarak gördü. Légal 3D ise kendi ayrı seslendirmesiyle %5,6 etkileşim almıştı.
- Ders: 3D quiz'ler **daha önce paylaşılmamış** bir quiz'den ve **yeni ses kayıtlarıyla** yapılmalı (aynı içerik
  2D+3D olarak iki kez paylaşılmamalı).

**Değişiklik (içerik):** Yok.

**Paylaşım:** Brilliant or Blunder #25 (quiz-staunton-rh6, blunder) 22:39 UTC → https://www.instagram.com/reel/DfqJcfEMOrj/

**Kalan içerik:** 3 quiz (#26 Fransız, #27 Tarrasch, #28 Philidor) → 14 Kasım öğlene kadar.

**Sonraki hipotez:** Paylaşılmamış bir quiz'in 3D hali (ör. #26 Fransız, 2D yerine 3D) 2D ile en az aynı erişimi alır.

---

## 2026-11-10 22:37 UTC — planlı inceleme + paylaşım (dağıtım normale döndü; ilk 3D quiz)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #23** (10.11 15:39, From Nc3, 4 hashtag, ~7 saat) | 15 sn | 1486 | **951** | 6 | 5 | 0 | 0 | 10,3 sn | %69 |
| **Brilliant or Blunder #22** (09.11 22:40, QGA cxb5, 4 hashtag, ~24 saat) | 14 sn | 1438 | **1000** | 5 | 2 | 0 | 1 | 9,4 sn | %68 |
| Brilliant or Blunder #21 (09.11 15:39, Caro-Kann, 12 hashtag) | 14 sn | 172 | 124 | 0 | 0 | 0 | 0 | 7,6 sn | %54 |

Takipçi: **33**.

**Teşhis:** 4 hashtag'li iki gönderi de normal dağıtıma döndü (#22: 1000, #23 7 saatte 951 erişim) — 12'li hashtag
bloğu dönemindeki 3–327 erişime karşı. Hipotez 2 paylaşımda doğrulandı: her gönderide birebir aynı uzun hashtag
bloğu dağıtımı baskılıyordu. **4 hashtag kalıcı.** Erişim henüz eski ~1150 seviyesine tam dönmedi; izlenme %68–69.

**Değişiklik (içerik):** Yok (bu turda yeni değişken yok; 3D quiz ayrı bir format testi, sahibinin onayıyla).

**Paylaşım:** **Brilliant or Blunder 3D #1** (Caro-Kann boğmaca matı, prerendered 3D quiz, 13,7 sn) 22:38 UTC →
https://www.instagram.com/reel/Dfk_wrpvlfN/

**Sonraki hipotez:** 3D quiz, 2D quiz'lere göre daha fazla beğeni/kaydetme ve erişim getirir mi? (Légal 3D: %5,6
etkileşim.) Ölçüt: 24 saatte erişim ≥ 1000 ve etkileşim ≥ %2.

---

## 2026-11-10 15:37 UTC — planlı inceleme + paylaşım (4 hashtag sonrası toparlanma)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #22** (09.11 22:40, QGA cxb5, **4 hashtag**, ~17 saat) | 14 sn | **1276** | **884** | 4 | 2 | 0 | 1 | 9,1 sn | %66 |
| Brilliant or Blunder #21 (09.11 15:39, Caro-Kann Ngf6, 12 hashtag) | 14 sn | 172 | 124 | 0 | 0 | 0 | 0 | 7,6 sn | %54 |
| Brilliant or Blunder #20 (08.11 22:39, Kieninger, 12 hashtag) | 15 sn | 441 | 327 | 2 | 1 | 0 | 0 | 8,9 sn | %59 |

Takipçi: **33**.

**Teşhis:** 4 hashtag'li ilk gönderi (#22) erişimi 124–327'den **884'e** çıkardı (normalin ~%75'i). Tek veri noktası
ama güçlü bir sinyal: tekrarlanan 12'li hashtag bloğu dağıtımı baskılıyor olabilir. Bir paylaşım daha gerekli.

**Değişiklik (içerik):** Yok (hashtag değişikliği henüz 1 paylaşımda test edildi).

**Paylaşım:** Brilliant or Blunder #23 (quiz-from-nc3, blunder) 15:39 UTC → https://www.instagram.com/reel/DfkPzlEzXFB/

**İçerik:** 3 yeni quiz eklendi ve doğrulandı (#26 Fransız Nxd4??, #27 Tarrasch Qd7??, #28 Philidor dxe5??; Mortimer Nxe5 %33 ile kurala takıldı, çıkarıldı). Sırada 5 quiz → 12 Kasım akşamına kadar.

---

## 2026-11-09 22:37 UTC — planlı inceleme + paylaşım (dağıtım hâlâ düşük → hashtag testi)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #21 (09.11 15:39, Caro-Kann Ngf6, ~7 saat) | 14 sn | **167** | **120** | 0 | 0 | 0 | 0 | 7,8 sn | %54 |
| Brilliant or Blunder #20 (08.11 22:39, Kieninger axb4, ~24 saat) | 15 sn | 437 | 323 | 2 | 1 | 0 | 0 | 8,9 sn | %59 |
| Brilliant or Blunder #19 (08.11 15:38, Lasker Bxb4) | 15 sn | 7 | 3 | 0 | 0 | 0 | 0 | 3,8 sn | – |

Takipçi: **33**.

**Teşhis:** 3. Reel üst üste bastırılmış (#21: 7 saatte 120 erişim; normal 1000+). İzlenme oranı da düştü (%54–59):
Instagram videoyu yabancı kitle yerine az sayıda kişiye gösteriyor. Sahibinden hesap durumu bilgisi henüz yok.

**Değişiklik (tek değişken):** Quiz açıklamalarında her gönderide aynı olan 12'li hashtag bloğu → 4 hashtag
(`#chess #chesspuzzle #brilliantorblunder #learnchess`, `QUIZ_HASHTAGS` in `scripts/post-reel.ts`). Hipotez:
birebir tekrarlanan uzun hashtag bloğu spam/otomasyon sinyali. `marker()` satırı değişmedi.

**Paylaşım:** Brilliant or Blunder #22 (quiz-qga-cxb5) — yeni açıklamayla ilk gönderi, 22:40 UTC → https://www.instagram.com/reel/DfibQ5ShUSo/

**Sonraki hipotez:** #22 ve #23 erişimi > 500'e dönerse hashtag bloğu sorundu; dönmezse hesap düzeyinde kısıtlama /
tekrarlı şablon → format değişikliği (3D, farklı kapak) gerekli.

---

## 2026-11-09 15:37 UTC — planlı inceleme + paylaşım (UYARI: dağıtım çöktü)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #20 (08.11 22:39, Kieninger axb4, ~17 saat) | 15 sn | **353** | **253** | 1 | 1 | 0 | 0 | 8,6 sn | %57 |
| Brilliant or Blunder #19 (08.11 15:38, Lasker Bxb4, ~24 saat) | 15 sn | **7** | **3** | 0 | 0 | 0 | 0 | 4,4 sn | – |
| Brilliant or Blunder #18 (07.11 22:39, Halosar Nb5) | 15 sn | 1967 | 1247 | 7 | 6 | 0 | 1 | 11,8 sn | %81 |

Takipçi: **33**.

**Sorun:** 8 Kasım'dan beri Instagram dağıtımı çöktü: #19 24 saatte 3 erişim, #20 17 saatte 253 erişim (normal: ilk
saatlerde 1000+). İçerik/format #18 ile aynı, paylaşım logları normal → sorun hesap/içerik düzeyinde bir Instagram
kısıtlaması gibi görünüyor. Olası nedenler: (1) art arda ~15 neredeyse aynı şablonda "Brilliant or Blunder" Reel'i
(tekrarlı/özgün olmayan içerik sinyali), (2) her gönderide aynı açıklama kalıbı + hashtag bloğu, (3) otomatik
paylaşım. API'den hesap durumu görülemiyor.

**Değişiklik (içerik):** Yok (önce sahibinin "Hesap Durumu"nu kontrol etmesi gerekiyor; kör bir değişiklik teşhisi bozar).

**Paylaşım:** Brilliant or Blunder #21 (quiz-caro-smothered-ngf6, blunder) 15:39 UTC → https://www.instagram.com/reel/Dfhq9zeOv7W/

**Sonraki hipotez:** #21 de < 500 erişimde kalırsa format çeşitlendirilmeli (ör. 3D video / farklı açıklama şablonu)
ve sahibinin hesap durumunu kontrol etmesi şart.

---

## 2026-11-08 22:37 UTC — planlı inceleme + paylaşım (UYARI: Quiz #19 dağıtılmadı)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #19** (08.11 15:38, Lasker Bxb4, ~7 saat) | 15 sn | **3** | **0** | 0 | 0 | 0 | 0 | 2,8 sn | – |
| Brilliant or Blunder #18 (07.11 22:39, Halosar Nb5) | 15 sn | 1956 | 1240 | 7 | 5 | 0 | 1 | 11,8 sn | %81 |
| Brilliant or Blunder #17 (07.11 15:37, Stafford Bg5) | 16 sn | 1578 | 1122 | 12 | 3 | 0 | 0 | 9,5 sn | %60 |

Takipçi: **33**.

**Sorun:** Quiz #19 7 saatte yalnızca 3 izlenme / 0 erişim aldı (diğer tüm Reel'ler ilk 7 saatte 1000+). Paylaşım
logu normal ("✓ Posted"). Olası nedenler: Instagram tarafında işlenme/dağıtım takıldı ya da Reel "öneriye uygun
değil" işaretlendi. API'den görülemiyor → sahibinin uygulamada Reel'e ve "Hesap Durumu"na bakması gerekiyor.

**İçerik:** 5 yeni quiz eklendi ve Stockfish ile doğrulandı (#21 Caro-Kann boğmaca mat Ngf6??, #22 QGA cxb5??,
#23 From Gambiti Nc3??, #24 Damiano Nxe5!!, #25 Staunton Rh6??); kurulum 1–2 hamle, sesler üretildi, validate 0 hata.
Sıra 9 Kasım'dan itibaren bunlarla devam ediyor (~2,5 gün).

**Paylaşım:** Brilliant or Blunder #20 (quiz-kieninger-axb4, blunder) 22:39 UTC → https://www.instagram.com/reel/Dff2TUnig6O/

**Sonraki hipotez:** #20 normal dağıtılırsa #19 tek seferlik bir Instagram aksaklığıdır; #20 de ~0 erişim alırsa
hesap düzeyinde bir kısıtlama olabilir.

---

## 2026-11-08 15:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #18** (07.11 22:39, Halosar Nb5, brilliant, ~17 saat) | 15 sn | **1949** | **1234** | 7 | 5 | 0 | 1 | 11,8 sn | **%81** |
| Brilliant or Blunder #17 (07.11 15:37, Stafford Bg5) | 16 sn | 1577 | 1122 | 12 | 3 | 0 | 0 | 9,5 sn | %61 |
| Brilliant or Blunder #16 (06.11 22:38, Traxler Bxf2) | 14 sn | 1774 | 1155 | 18 | 4 | 0 | 0 | 11,0 sn | %78 |

Takipçi: **33** (6 gündür aynı).

**Teşhis:** Halosar quiz'i son 10 günün en yüksek erişimini (1234) ve %81 izlenme oranını aldı: 5 hamlelik kısa kurulum,
tek net soru. Stafford'un (7 hamle, %61) tam tersi. Kısa kurulum = yüksek izlenme hipotezi güçlendi.

**Değişiklik (içerik):** Yok.

**Paylaşım:** Brilliant or Blunder #19 (quiz-lasker-bxb4, blunder) 15:38 UTC → https://www.instagram.com/reel/DffGICBhswC/

**Uyarı:** Son quiz (kieninger-axb4) bu akşam 23:00'te. 9 Kasım 16:00'dan itibaren paylaşacak içerik YOK.

---

## 2026-11-07 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #17 (07.11 15:37, Stafford Bg5, blunder, ~7 saat) | 16 sn | 1564 | 1117 | 12 | 3 | 0 | 0 | 9,5 sn | %60 |
| Brilliant or Blunder #16 (06.11 22:38, Traxler Bxf2) | 14 sn | 1770 | 1155 | 18 | 4 | 0 | 0 | 11,0 sn | %78 |
| Brilliant or Blunder #15 (06.11 15:38, Fishing Pole hxg4) | 15 sn | 1603 | 1106 | 10 | 6 | 0 | 0 | 10,3 sn | %67 |

Takipçi: **33** (5 gündür aynı).

**Teşhis:** Stafford quiz'i 16 sn ile en uzun quiz'lerden; izlenme oranı %60 (son 10 quiz'in en düşüğü). Uzun kurulum
(7 hamle) ve 16 sn süre izlenmeyi düşürüyor; 13–14 sn'lik quiz'ler %75–80 alıyor. Yeni quiz'lerde süre ≤ 14 sn
ve kurulum ≤ 5 hamle hedeflenmeli.

**Değişiklik (içerik):** Yok (kalan 2 quiz zaten hazır/paylaşım sırasında).

**Paylaşım:** Brilliant or Blunder #18 (quiz-halosar-nb5, brilliant) 22:39 UTC → https://www.instagram.com/reel/DfdReiBhZ4C/

**Uyarı:** Sırada 2 quiz kaldı (lasker-bxb4, kieninger-axb4) → yarın 16:00 ve 23:00. 9 Kasım'dan itibaren içerik YOK.

---

## 2026-11-07 15:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #16 (06.11 22:38, Traxler Bxf2, brilliant, ~17 saat) | 14 sn | 1767 | 1154 | **18** | 4 | 0 | 0 | 10,9 sn | %78 |
| Brilliant or Blunder #15 (06.11 15:38, Fishing Pole hxg4) | 15 sn | 1600 | 1104 | 10 | 6 | 0 | 0 | 10,3 sn | %67 |
| Brilliant or Blunder #14 (05.11 22:40, Magnus Bxf7) | 15 sn | 1686 | 1154 | 11 | 2 | 2 | 0 | 10,5 sn | %72 |

Takipçi: **33** (5 gündür aynı).

**Teşhis:** Traxler (brilliant, gösterişli Bxf2+ fedası) son quiz'lerin en çok beğenisini aldı (18) ve %78 izlenme.
"Brilliant quiz'ler daha çok beğeni alır" gözlemi devam ediyor (#4 Réti 21, #10 Lasker 16, #16 Traxler 18).
Erişim bandı (1000–1200) ve takipçi değişmiyor: quiz formatı tavanda.

**Değişiklik (içerik):** Yok.

**Paylaşım:** Brilliant or Blunder #17 (quiz-stafford-bg5, blunder) 15:37 UTC → https://www.instagram.com/reel/DfchOessvts/

**Uyarı:** Sırada 3 quiz kaldı (halosar-nb5, lasker-bxb4, kieninger-axb4) → 8 Kasım 22:40 son paylaşım; 9 Kasım
16:00'da post-reel "All lessons are already posted" ile duracak. Sahibinin yeni içerik onayı gerekiyor.

---

## 2026-11-06 22:36 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #15 (06.11 15:38, Fishing Pole hxg4, blunder, ~7 saat) | 15 sn | 1531 | 1062 | 10 | 6 | 0 | 0 | 10,2 sn | %67 |
| Brilliant or Blunder #14 (05.11 22:40, Magnus Bxf7) | 15 sn | 1685 | 1154 | 11 | 2 | 2 | 0 | 10,5 sn | %72 |
| Brilliant or Blunder #13 (04.11 22:40, Petrov Nf6) | 15 sn | 1515 | 1047 | 3 | 3 | 0 | 0 | 10,9 sn | %72 |

Takipçi: **33** (4 gündür aynı).

**Teşhis:** Fishing Pole (isimli, daha önce tuzak videosu olarak da paylaşılmış) 7 saatte 6 yorum aldı; Petrov'un 3
ve Magnus'un 2 yorumuna göre daha iyi → "tanıdık tuzak = daha çok yorum" hipotezi tutuyor. Erişim/izlenme bandı değişmedi.

**Değişiklik (içerik):** Yok.

**Paylaşım:** Brilliant or Blunder #16 (quiz-traxler-bxf2, brilliant) 22:38 UTC → https://www.instagram.com/reel/DfaskVFB1_H/

**Uyarı:** Sırada 4 quiz kaldı (stafford-bg5, halosar-nb5, lasker-bxb4, kieninger-axb4) → 8 Kasım akşamı biter.

---

## 2026-11-06 15:37 UTC — planlı inceleme + paylaşım (önce paylaşım, sonra inceleme)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #14 (05.11 22:40, Magnus Bxf7, brilliant, ~17 saat) | 15 sn | 1683 | 1150 | 11 | 2 | 2 | 0 | 10,5 sn | %72 |
| Brilliant or Blunder #13 (04.11 22:40, Petrov Nf6) | 15 sn | 1515 | 1047 | 3 | 3 | 0 | 0 | 10,9 sn | %72 |
| Légal's Mate 3D (03.11 15:40) | 24 sn | 1287 | 1008 | 42 | 0 | 5 | 23 | 11,4 sn | %48 |

Takipçi: **33** (3 gündür aynı).

**Süreç:** Dünkü kaçan paylaşımdan sonra bu inceleme paylaşımı EN BAŞTA tetikledi (bekleyen içerik değişikliği
yoktu); istatistik/kayıt sonra yapıldı. İçerik değişikliği gerektiğinde sıra yine "değiştir → doğrula → paylaş" olmalı.

**Teşhis:** Quiz'ler sabit bant (1000–1150 erişim, %72). Magnus quiz'i 2 paylaşım aldı ama yorum az (2). Yorumlar
tanıdık/isimli tuzaklarda yüksek kalıyor (#7 Elephant 15, #10/#11 11). Takipçi 33'te durdu.

**Değişiklik (içerik):** Yok.

**Paylaşım:** Brilliant or Blunder #15 (quiz-fishing-hxg4, blunder) 15:38 UTC → https://www.instagram.com/reel/DfZ8kgqBVhO/

**Uyarı:** Sırada 5 quiz kaldı (~2,5 gün; 8 Kasım akşamı biter). Sahibinden yeni içerik onayı gerekiyor.

---

## 2026-11-05 22:36 UTC — planlı inceleme + paylaşım (16:00 paylaşımı KAÇTI)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #13 (04.11 22:40, Petrov Nf6, blunder, ~24 saat) | 15 sn | 1515 | 1047 | 3 | 3 | 0 | 0 | 10,9 sn | %72 |
| Brilliant or Blunder #12 (04.11 15:39, Siberian Nd4) | 14 sn | 1597 | 1065 | 12 | 4 | 0 | 1 | 10,7 sn | %75 |
| Légal's Mate 3D (03.11 15:40) | 24 sn | 1287 | 1008 | 42 | 0 | 5 | 23 | 11,4 sn | %48 |

Takipçi: **33** (değişmedi).

**Sorun (operasyonel):** 15:35 incelemesi istatistik aşamasında yarıda kaldı ve 16:00 paylaşımı yapılmadı; 18:17
yedek cron'unu da GitHub hiç çalıştırmadı. Bugün yalnızca 1 Reel çıkıyor (son paylaşımdan ~24 saat sonra).
Yedek cron'a güvenilemiyor (GitHub zamanlamaları sık sık atlıyor/geciktiriyor).

**Teşhis:** Petrov quiz'i izlenme oranında normal (%72) ama etkileşim çok düşük (3 beğeni, 3 yorum, %0,4): tanıdık
olmayan pozisyon (Petrov) yorum getirmiyor; Elephant/Blackburne/Légal gibi bilinen tuzaklar 10–15 yorum alıyor.
Kalan içerik: 7 quiz (~3,5 gün). Sonra paylaşım sırası biter.

**Değişiklik (içerik):** Yok (tek değişken kuralı; 3D önerisi sahibinin onayında).

**Paylaşım:** Brilliant or Blunder #14 (quiz-magnus-bxf7, brilliant) 22:40 UTC → https://www.instagram.com/reel/DfYICL4tfJK/

**Sonraki hipotez:** Tanıdık tuzak pozisyonları (isimli tuzaklar) quiz'lerde daha çok yorum getirir. Yeni içerik
gerektiğinde ünlü tuzaklardan quiz/3D seçilmeli. Sahibine: içerik ~9 Kasım'da biter.

---

## 2026-11-04 22:37 UTC — planlı inceleme + paylaşım

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #12 (04.11 15:39, Siberian Nd4, brilliant, ~7 saat) | 14 sn | 1587 | 1057 | 12 | 4 | 0 | 1 | 10,7 sn | %75 |
| Brilliant or Blunder #11 (03.11 22:40, Fool's g4) | 14 sn | 1515 | 1029 | 7 | 11 | 1 | 0 | 9,0 sn | %65 |
| Légal's Mate 3D (03.11 15:40, ~31 saat) | 24 sn | 1284 | 1006 | 42 | 0 | 5 | 23 | 11,4 sn | %48 |

Takipçi: **33** (+1; 3D'den bu yana +3). Paylaşım, Shorts (8. çalışma) ve yanıt botu sorunsuz.

**Teşhis:** Quiz'ler yine 1000–1200 erişim / %65–86 izlenme bandında; #12 normal (%75). 3D'nin erişimi 1006'da
durdu (24 saatten sonra büyümüyor) ama beğeni/kaydetme oranı tüm hesabın 2 katı. Takipçi artışı 3D'den sonra
başladı (30 → 33 iki günde) — zayıf ama ilk olumlu sinyal. Darboğaz hâlâ erişim (~1000–1350 tavan).

**Değişiklik (içerik):** Yok. Önerilen tek anlamlı adım (2. 3D video / 3D quiz) büyük iş; sahibinin onayı bekleniyor.

**Paylaşım:** Brilliant or Blunder #13 (quiz-petrov-nf6, blunder) 22:40 UTC → https://www.instagram.com/reel/DfVjN7AoG9k/

**Sonraki hipotez:** Aynı (2. 3D videoyla erişim ≥ 1000 ve etkileşim ≥ %3 tekrar edilebilir mi?).

---

## 2026-11-04 15:37 UTC — planlı inceleme + paylaşım (3D 24 saatte rekor etkileşim)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #11 (03.11 22:40, Fool's g4, Elo'suz, ~17 saat) | 14 sn | 1513 | 1028 | 7 | 11 | 1 | 0 | 9,0 sn | %65 |
| **Légal's Mate 3D** (03.11 15:40, ~24 saat) | 24 sn | 1283 | 1006 | **42** | 0 | **5** | **23** | 11,4 sn | %48 |
| Brilliant or Blunder #10 (02.11 22:43, Elo'suz) | 16 sn | 1894 | 1194 | 16 | 11 | 0 | 0 | 13,5 sn | %86 |

Takipçi: **32** (+2 son 24 saatte; 3D'den sonra 5 günlük durgunluk bitti). Paylaşım/Shorts hatası yok (6 Short yüklendi).

**Teşhis:**
- **3D yavaş başladı ama 24 saatte toparlandı:** erişim 424 → 1006 (2D ile aynı bant), ve hesabın **açık ara en iyi
  etkileşimi**: beğeni/erişim %4,2 (2D en iyi ~%2,5), kaydetme/erişim %2,3, 5 paylaşım; toplam %5,6 (önceki rekor %3,8).
  Ort. izlenme 11,4 sn (24 sn'lik videoda %48), 2D tuzak videolarının üstünde. Instagram'ın ağırlık verdiği
  beğeni/erişim ve paylaşım/erişim sinyallerinde 3D net kazanıyor.
- **Elo'suz quiz 2. ölçüm:** #11 %65 (#10 %86). Fool's g4 çok basit/kısa (14 sn, 9 sn ort.); fark Elo'dan çok
  pozisyondan geliyor gibi. Erişim değişmedi (1028–1194). Sonuç: Elo kaldırma zarar vermedi, kalıcı.

**Değişiklik (içerik):** Yok. 3D'yi artırmak tek satırlık küçük bir değişiklik değil (her video ~1 saat render, yeni
3D sahnesi gerekiyor) → sahibine öneri olarak iletildi: haftada 2–3 3D video (önce 3D quiz formatı).

**Paylaşım:** Brilliant or Blunder #12 (quiz-siberian-nd4, brilliant) 15:39 UTC → https://www.instagram.com/reel/DfUzGimhMf1/

**Sonraki hipotez:** 3D formatı (özellikle beğeni/kaydetme) tekrarlanabilir mi? 2. bir 3D video (tercihen quiz) ile
test et; ölçüt: 24 saatte erişim ≥ 1000 ve etkileşim ≥ %3.

---

## 2026-11-03 22:37 UTC — planlı inceleme + paylaşım (3D'nin ilk sonucu)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Légal's Mate 3D** (03.11 15:40, ~7 saat) | 24 sn | **549** | **424** | 10 | 0 | 0 | **8** | 9,6 sn | %40 |
| Brilliant or Blunder #10 (02.11 22:43, Elo'suz) | 16 sn | 1892 | 1194 | 16 | 11 | 0 | 0 | 13,5 sn | %86 |
| Brilliant or Blunder #9 (02.11 16:43) | 15 sn | 1939 | 1221 | 15 | 10 | 0 | 0 | 12,0 sn | %79 |

Takipçi: **31** (+1, 5 gün sonra ilk artış). YouTube Shorts: 2. Short 19:48'de yüklendi (cron ~1 saat geç).

**Teşhis:** 3D video ilk 7 saatte 2D'nin yarısından az erişim aldı (424 vs. quiz'ler 6 saatte ~1100–1200), izlenme
oranı %40 (24 sn; 2D tuzak videolarıyla aynı seviye, quiz'lerin çok altında). Buna karşılık erişim başına etkileşim
hesabın en yükseği: beğeni %2,4, **kaydetme %1,9** (2D'de en iyi ~%1,4), toplam %3,3. Yorum 0 (soru yok, quiz değil).
Yorum: 3D'yi izleyenler beğeniyor/kaydediyor ama Instagram onu daha az kişiye gösteriyor; ilk 9,6 sn'de çıkış yüksek.
Tek veri noktası; 3D videonun render maliyeti (~1 saat) şu an karşılığını vermiyor.

**Değişiklik (içerik):** Yok (Elo deneyi 1 paylaşımda, 3D 1 paylaşımda test edildi; yeterli veri yok).

**Paylaşım:** Brilliant or Blunder #11 (quiz-fools-g4, blunder) — Elo'suz quiz'in 2. ölçümü, 22:40 UTC → https://www.instagram.com/reel/DfS-aJJRQ1A/

**Sonraki hipotez:** Quiz #11 de ≥ %80 izlenme oranı alırsa Elo'suz düzen kalıcı kabul edilir. 3D için yarın erişim
tekrar ölçülür; 24 saatte < 1000 erişimde kalırsa 3D'yi yalnızca quiz formatında (kısa, soru soran) denemeyi öner.

---

## 2026-11-03 15:37 UTC — planlı inceleme + paylaşım (ilk 3D video)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #10** (02.11 22:43, Lasker fxg1=N, **Elo'suz**, ~17 saat) | 16 sn | 1889 | 1193 | 16 | 11 | 0 | 0 | 13,6 sn | **%86** |
| Brilliant or Blunder #9 (02.11 16:43, Blackburne) | 15 sn | 1931 | 1214 | 15 | 10 | 0 | 0 | 12,1 sn | %80 |
| Brilliant or Blunder #8 (02.11 07:43, Fried Liver) | 16 sn | 1629 | 1112 | 9 | 5 | 0 | 1 | 10,8 sn | %67 |

Takipçi: **30** (5 gündür değişmedi). Paylaşım hataları yok (07:55'teki yedek cron sessiz saatte doğru şekilde atladı).

**Teşhis:** Elo'suz ilk video (Quiz #10) hesabın **en yüksek izlenme oranını** aldı (%86, ort. 13,6 sn) ve erişimi
Elo'lu quiz'lerle aynı bantta (1189–1214). Tek veri noktası: olumlu ama henüz kesin değil (≥ 2 paylaşım gerekli).
Erişim hâlâ ~1100–1350 tavanında, takipçi artmıyor: asıl darboğaz keşfet/erişim.

**Değişiklik (içerik):** Yok (Elo kaldırma deneyi yalnızca 1 paylaşımda test edildi). Bugün ayrıca YouTube Shorts
otomasyonu başladı (eski Reel'ler günde 4, 6 saat arayla; ilk Short: https://youtube.com/shorts/TzPIwCgwlj4).

**Paylaşım:** Légal's Mate **3D** (prerendered, sesli, 24 sn) — ilk 3D deney, 15:40 UTC → https://www.instagram.com/reel/DfSOW2mqipm/

**Sonraki hipotez:** 3D görünüm erişimi (keşfet) ve izlenme oranını 2D quiz'lerin üstüne çıkarır mı? Ölçüt: 3D videonun
erişimi > 1350 ve izlenme oranı ≥ %60 (24 sn'lik video için). Bir sonraki Elo'suz quiz (#11 Fool's g4) Elo deneyinin 2. ölçümü.

---

## 2026-11-02 22:41 UTC — planlı inceleme + paylaşım (son içerik; Elo'suz ilk video)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #9** (02.11 16:43, Blackburne, ~6 saat) | 15 sn | **1900** | 1202 | 15 | 10 | 0 | 0 | 12,0 sn | **%79** |
| Brilliant or Blunder #8 (02.11 07:43, Fried Liver) | 16 sn | 1621 | 1110 | 9 | 5 | 0 | 1 | 10,8 sn | %67 |
| Brilliant or Blunder #7 (01.11 22:39, Elephant) | 13 sn | 1678 | 1076 | 15 | 13 | 0 | 0 | 10,7 sn | %80 |

Takipçi: **30** (4 gündür değişmedi). 18:17 yedek cron'u bu sefer hiç çalışmadı (GitHub); rutin 6 dk geç.

**Teşhis:** Quiz #9 ilk 6 saatte 1900 izlenme (#4'ten sonra en hızlı), %79. Tanıdık açılış quiz'leri sabit
%70–80 izlenme oranı ve 5–13 yorum veriyor. Sabah 07:43'te çıkan #8 en düşük oranı aldı (%67): saat etkisi olabilir.

**Değişiklik (sahibinin isteği, deney):** Videolardan Elo bandı ve oyuncu puanları kaldırıldı ("0–300 ELO" etiketi →
DAILY TRAP / THE DEFENSE / QUIZ; "You (250)" → "You"). İlk test: bu akşamki Quiz #10. Ölçüt: erişim ve izlenme
oranı, Elo'lu quiz'lerle (#5–#9: 1600–1900 izlenme, %67–80) karşılaştır.

**Paylaşım:** Brilliant or Blunder #10 (quiz-lasker-fxg1n, Elo'suz) 22:43 UTC → https://www.instagram.com/reel/DfQaAimvsH1/

**Uyarı:** Paylaşım sırası BİTTİ. Yarın 16:00'da yeni ders yoksa post-reel "All lessons are already posted" hatası
verecek. Sahibinden yeni içerik onayı bekleniyor (ayrıca 3D önizleme deneniyor).

---

## 2026-11-02 16:40 UTC — planlı inceleme + paylaşım (DÜZELTME: yedek cron sabah paylaşmasın)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #8 (02.11 **07:43**, Fried Liver, yedek cron) | 16 sn | 1615 | 1108 | 9 | 5 | 0 | 1 | 10,8 sn | %67 |
| **Brilliant or Blunder #7** (01.11 22:39, Elephant, blunder) | 13 sn | 1674 | 1072 | 15 | **13** | 0 | 0 | 10,7 sn | **%80** |
| Brilliant or Blunder #6 (01.11 15:39, Légal) | 15 sn | 1688 | 1105 | 7 | 5 | 5 | 3 | 10,3 sn | %71 |

Takipçi: **30** (4 gündür değişmedi). Rutin 65 dk geç tetiklendi (16:40).

**Sorun:** 01:17'lik yedek cron GitHub tarafından 07:41'de başlatıldı; son paylaşımdan (22:39) tam 9 saat geçtiği
için 9 saat korumasını geçti ve Quiz #8'i sabah 07:43 UTC'de paylaştı (plan dışı, günde 3 paylaşım).
**Düzeltme (operasyonel, deney değil):** yedek (schedule) çalıştırmalar artık 04:00–14:59 UTC arasında hiç paylaşmıyor
(`QUIET_HOURS_UTC=4-14`, `post-reel.yml` + `post-reel.ts`); rutin dispatch'leri etkilenmiyor.

**Teşhis:** Quiz #7 hesabın en yüksek izlenme oranı (%80) ve en çok yorumu (13): kısa (13 sn), herkesin bildiği
Elephant Trap pozisyonu. Quiz'ler 1600–2000 izlenme bandında sabit; takipçi 4 gündür 30'da → erişim tavanı.

**Değişiklik (içerik):** Yok.

**Paylaşım:** Brilliant or Blunder #9 (quiz-blackburne-nxf7) 16:43 UTC → https://www.instagram.com/reel/DfPw1fKhuuG/

**Sonraki hipotez:** Son quiz #10 (Lasker) yarın paylaşılınca içerik biter; sahibinin yeni içerik onayı gerekiyor.

---

## 2026-11-01 22:36 UTC — planlı inceleme + paylaşım (değişiklik yok, Quiz #7)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #6 (01.11 15:39, Légal, ~7 saat) | 15 sn | 1671 | 1091 | 7 | 4 | **5** | 3 | 10,3 sn | %71 |
| Dodge the Siberian Trap (31.10 22:38) | 28 sn | 924 | 693 | 6 | 0 | 0 | 3 | 12,5 sn | %45 |
| Brilliant or Blunder #5 (30.10 22:39) | 15 sn | 1873 | 1198 | 11 | 9 | 0 | 0 | 11,8 sn | %78 |

Takipçi: **30** (3 gündür değişmedi). 22:01'deki yedek cron doğru şekilde atladı.

**Teşhis:** Quiz #6 hipotezi tutmadı (1671 izlenme, 7 beğeni; hedef ≥ 1800 / ≥ 15) ama ilk kez bir quiz paylaşıldı
(5 paylaşım) ve kaydedildi (3): Légal'in vezir fedası "arkadaşına göster" tipi bir pozisyon. Dodge the Siberian geç
toparladı (558 → 924, %45). Takipçi artışı 3 gündür sıfır: erişim ~1100–1300'de takılı, yeni kitleye ulaşamıyoruz.

**Değişiklik:** Yok. Sırada sadece 3 quiz kalıyor; takipçi kaldıracı için asıl adım "Comment TRAPS → PDF" (sahibinin
PDF linki + Meta Live mod) ve yeni içerik (sahibinin onayı bekleniyor).

**Paylaşım:** Brilliant or Blunder #7 (quiz-elephant-nxd5) 22:39 UTC → https://www.instagram.com/reel/DfN0w6hvmx2/

**Sonraki hipotez:** Quiz #7 (Elephant, blunder) ~1700 izlenme, %70+ izlenme oranı alır (quiz tabanı).

---

## 2026-11-01 15:36 UTC — planlı inceleme + paylaşım (değişiklik yok, Quiz #6)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dodge the Siberian Trap (31.10 22:38, savunma, ~17 saat) | 28 sn | **558** | **415** | 3 | 0 | 0 | 3 | 11,4 sn | %41 |
| Siberian Trap (31.10 15:39) | 25 sn | 1327 | 1114 | 13 | 0 | 3 | 8 | 11,3 sn | %45 |
| Brilliant or Blunder #5 (30.10 22:39, quiz) | 15 sn | 1871 | 1196 | 11 | 9 | 0 | 0 | 11,8 sn | %78 |

Takipçi: **30** (2 gündür değişmedi). 07:33'teki yedek cron doğru şekilde atladı.

**Teşhis:** Dodge the Siberian 17 saatte sadece 558 izlenme / 415 erişim: hesabın son 2 haftadaki en düşük savunma
erişimi (normal ~1100). İzlenme oranı %41 (hipotez ≥ %50 tutmadı). Muhtemel sebep: aynı konunun art arda ikinci
videosu + 900–1500 Elo + uzun (28 sn); Instagram ilk test kitlesinde düşük tutunca dağıtımı kesmiş görünüyor.
Hızlı kurulum: 2 testte %45 ve %41 → eski uzun kurulumlulardan (%35–40) biraz iyi, net bir kazanç değil.
Savunma videoları belirgin şekilde zayıflıyor; quiz'ler istikrarlı en iyi format.

**Değişiklik:** Yok. Sırada sadece quiz'ler var (5 adet), kurulum hızı onları etkilemiyor.

**Paylaşım:** Brilliant or Blunder #6 (quiz-legal-nxe5) 15:39 UTC → https://www.instagram.com/reel/DfNEwLahYfV/

**Sonraki hipotez:** Brilliant quiz #6 (Légal) ≥ 1800 izlenme ve ≥ 15 beğeni alır. İçerik ~2,5 gün içinde bitiyor.

---

## 2026-10-31 22:36 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Siberian Trap (31.10 15:39, hızlı kurulum, ~7 saat) | 25 sn | 1316 | 1108 | 13 | 0 | 3 | 8 | 11,3 sn | **%45** |
| Brilliant or Blunder #5 (30.10 22:39, quiz) | 15 sn | 1862 | 1194 | 11 | 8 | 0 | 0 | 11,7 sn | %78 |
| Dodge the Kieninger Trap (30.10 16:25) | 27 sn | 1317 | 1072 | 13 | 0 | 2 | 2 | 12,2 sn | %46 |

Takipçi: **30** (değişmedi). 21:32'deki yedek cron doğru şekilde atladı.

**Teşhis:** Hızlı kurulumun ilk testi: Siberian %45 (16 hamlelik kurulum, kilit an 11 sn) — eski uzun kurulumlu
tuzaklar %35–40 idi. Hipotez (≥ %45) sınırda tuttu; ikinci test Dodge the Siberian (o da hızlı kurulumlu).
Takipçi 30'da duraksadı.

**Değişiklik:** Yok (hız değişikliği 1 paylaşımda test edildi).

**Paylaşım:** Dodge the Siberian Trap 22:39 UTC → https://www.instagram.com/reel/DfLP5NrBEJb/

**Sonraki hipotez:** Dodge the Siberian %50+ izlenme oranı alır. Sırada 5 video kaldı (~2,5 gün): savunma + 4 quiz.

---

## 2026-10-31 15:36 UTC — planlı inceleme + paylaşım (değişiklik yok, Siberian = hız testi)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #5** (30.10 22:39, blunder quiz, ~17 saat) | 15 sn | **1836** | 1180 | 11 | 8 | 0 | 0 | 11,7 sn | **%78** |
| Dodge the Kieninger Trap (30.10 16:25) | 27 sn | 1317 | 1071 | 13 | 0 | 2 | 2 | 12,2 sn | %46 |
| Brilliant or Blunder #4 (29.10 15:45, brilliant quiz) | 14 sn | 2001 | 1345 | 21 | 8 | 0 | 0 | 10,9 sn | %77 |

Takipçi: **30 (+1)**. 06:59'daki yedek cron doğru şekilde atladı.

**Teşhis:** Quiz'ler artık her seferinde 1600–2000 izlenme ve %70–78 izlenme oranı veriyor (tuzaklar 1300–1650,
%35–57). Hipotez kısmen tuttu: blunder quiz'i #5 brilliant #4'e göre yarı beğeni aldı (11 vs 21), ama izlenme/yorum
benzer (1836/8 vs 2001/8). Dodge the Kieninger geç yükseldi (6 saatte 716 → 1317), %46.

**Değişiklik:** Yok. Bugün Siberian Trap çıkıyor: hızlı kurulum değişikliğinin ilk testi (kilit an 11 sn).

**Paylaşım:** Siberian Trap 15:39 UTC → https://www.instagram.com/reel/DfKf5gtyC_8/

**Sonraki hipotez:** Siberian Trap %45+ izlenme oranı alır (eski uzun kurulumlu tuzaklar %35–40).
**Uyarı:** sırada 6 video kaldı (~3 gün).

---

## 2026-10-30 22:36 UTC — planlı inceleme + paylaşım (değişiklik yok, Quiz #5)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dodge the Kieninger Trap (30.10 16:25, savunma, ~6 saat) | 27 sn | **716** | 592 | 4 | 0 | 0 | 1 | 10,2 sn | %39 |
| Kieninger Trap (29.10 22:39) | 29 sn | 1319 | 1126 | 15 | 0 | 4 | 9 | 11,7 sn | %40 |
| Brilliant or Blunder #4 (29.10 15:45, quiz) | 14 sn | 1999 | 1345 | 21 | 8 | 0 | 0 | 10,9 sn | %77 |

Takipçi: **29 (+1)**. 22:18'deki yedek cron doğru şekilde atladı.

**Teşhis:** Dodge the Kieninger ilk 6 saatte 716 izlenmede (diğer savunmalar bu sürede ~1200+): uzun kurulumlu,
%39 izlenme oranı ve 45 dk geç paylaşım. Kieninger konusu genel olarak zayıf (tuzak da 1319). Kurulum hızı
değişikliği henüz hiçbir paylaşımda test edilmedi (ilk: Siberian).

**Değişiklik:** Yok (son değişiklik 0 paylaşımda test edildi).

**Paylaşım:** Brilliant or Blunder #5 (quiz-englund-bc3) 22:39 UTC → https://www.instagram.com/reel/DfIrMpFpIME/

**Sonraki hipotez:** Blunder quiz'i #5 (Englund) brilliant quiz'i #4'ten (1999) daha az beğeni/erişim alır.

---

## 2026-10-30 16:20 UTC — planlı inceleme + paylaşım (DEĞİŞİKLİK: uzun kurulum adımları hızlı)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kieninger Trap (29.10 22:39, ~17 saat) | 29 sn | 1319 | 1124 | 15 | 0 | 4 | 9 | 11,7 sn | **%40** |
| Brilliant or Blunder #4 (29.10 15:45, quiz) | 14 sn | **1993** | 1339 | 21 | 8 | 0 | 0 | 10,9 sn | %77 |
| Beat the Stafford Gambit (28.10 22:39) | 26 sn | 1454 | 1100 | 10 | 0 | 0 | 2 | 14,5 sn | %55 |

Takipçi: **28 (+2)**. Rutin 45 dk geç tetiklendi (16:20); yedek cron'lar (22:44, 07:07) doğru şekilde atladı.
İlk paylaşım denemesi Instagram'ın boş yanıtıyla düştü ("Unexpected end of JSON input", render'dan önce, hiçbir şey
paylaşılmadı); tek yeniden deneme başarılı.

**Teşhis:** Uzun kurulumlu iki tuzak (Stafford %35, Kieninger %40) kısa kurulumlulardan (Back Rank %57, Fishing Pole
%48) belirgin şekilde az izlendi: Kieninger'de kilit an 12,3 sn, Stafford'da 11,8 sn, ama ortalama izleyici 9–12 sn'de
çıkıyor. 2 gözlem → hipotez yeterince desteklendi.

**Değişiklik (tek değişken: kurulum hızı):** 8'den fazla hamleli kurulum adımları artık hızlı oynanıyor (hamle başı
0,33 sn yerine 0,5 sn; `T.fastAfter/fastMove/fastGap`, `src/lib/timeline.ts`). Sıradaki son tuzak Siberian'ın iki
kurulum adımı tek adımda birleştirildi ("Smith-Morra Gambit. Queen and knight hit h2."), "h3" satırı kısaltıldı →
kilit hamle Nd4 15,5 sn'den **11,0 sn**'ye, video 29,5 → 25,0 sn. Seslendirme yenilendi, validate 0 hata, kapak
kontrol edildi, PDF rehberi yeniden üretildi.

**Paylaşım:** Dodge the Kieninger Trap 16:25 UTC → https://www.instagram.com/reel/DfIAU7DztTT/

**Sonraki hipotez:** Siberian Trap (kilit an 11 sn) %45+ izlenme oranı alır. **Uyarı:** sırada 8 video kaldı
(Englund quiz, Siberian çifti, 5 quiz) → ~4 gün; yeni içerik gerekiyor.

---

## 2026-10-29 22:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #4** (29.10 15:45, quiz, ~7 saat) | 14 sn | **1980** | **1333** | **21** | **8** | 0 | 0 | 10,9 sn | **%77** |
| Beat the Stafford Gambit (28.10 22:39) | 26 sn | 1454 | 1100 | 10 | 0 | 0 | 2 | 14,5 sn | %55 |
| Stafford Gambit Trap (28.10 15:41) | 25 sn | 1351 | 1122 | 20 | 0 | 0 | 13 | 9,0 sn | %35 |

Takipçi: **26** (değişmedi).

**Teşhis:** Quiz #4 (Réti, gerçek brilliant) hesabın rekoru: ilk 7 saatte 1980 izlenme (önceki en iyi 1697),
erişim 1333, %77 izlenme oranı, 21 beğeni, 8 yorum. Hipotez tuttu (≥ 5 yorum, ≥ %60). Quiz formatı 4 testin 3'ünde
hedefi aştı; en zayıf olan (#2) zaten doğrulamadan geçemeyen hatalı quiz'di. Brilliant (fedalı) quiz'ler beğeniyi de
taşıyor (21 vs blunder quiz'lerde 6–17).

**Değişiklik:** Yok. Sıradaki Kieninger tuzağı, Stafford'daki "uzun kurulum" teşhisini test edecek; aynı anda sırayı
değiştirmiyorum. **Uyarı:** sırada sadece 10 video kaldı (2 tuzak/savunma çifti + 6 quiz) → ~5 gün sonra içerik
biter; en iyi performans quiz'lerde olduğu için yeni doğrulanmış quiz'ler eklenmeli.

**Paylaşım:** Kieninger Trap 22:39 UTC → https://www.instagram.com/reel/DfGGXcYPNbi/

**Sonraki hipotez:** Brilliant (fedalı) quiz'ler blunder quiz'lerinden daha çok beğeni/erişim alır (#5 Englund
blunder vs #6 Légal brilliant ile karşılaştır).

---

## 2026-10-29 15:42 UTC — planlı inceleme + paylaşım (değişiklik yok, Quiz #4)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Beat the Stafford Gambit (28.10 22:39, savunma, ~17 saat) | 26 sn | 1450 | 1095 | 10 | 0 | 0 | 2 | 14,5 sn | **%55** |
| Stafford Gambit Trap (28.10 15:41) | 25 sn | 1347 | 1121 | 20 | 0 | 0 | 13 | 9,0 sn | %36 |
| Brilliant or Blunder #3 (27.10 22:39, quiz) | 14 sn | 1632 | 1110 | 6 | 6 | 0 | 1 | 9,8 sn | %70 |

Takipçi: **26** (değişmedi). 07:06'daki yedek cron doğru şekilde atladı. Rutin 7 dk geç tetiklendi.

**Teşhis:** Savunma videosu (Beat the Stafford) tuzaktan daha uzun izlendi (14,5 sn / %55 vs 9,0 sn / %36): aynı
konu, savunmada kurulum kısa ve kilit an erken. Bu, "Stafford tuzak videosunda kurulum uzun" teşhisini destekliyor.
Takipçi artışı 2 gündür durgun (25–26).

**Değişiklik:** Yok. Kurulum kısaltma hipotezi için Kieninger tuzak verisini bekliyorum (bir sonraki tuzak).

**Paylaşım:** Brilliant or Blunder #4 (quiz-reti-qd8) 15:45 UTC → https://www.instagram.com/reel/DfFW_wohauq/

**Sonraki hipotez:** Quiz #4 (Réti, gerçek brilliant) ≥ 5 yorum ve ≥ %60 izlenme oranı alır.

---

## 2026-10-28 22:36 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Stafford Gambit Trap (28.10 15:41, ~7 saat) | 25 sn | 1322 | 1110 | 20 | 0 | 0 | **13** | 8,9 sn | **%35** |
| Brilliant or Blunder #3 (27.10 22:39, quiz) | 14 sn | 1624 | 1108 | 6 | 5 | 0 | 0 | 9,7 sn | %70 |
| Stop Back Rank Mate (27.10 15:47) | 24 sn | 1545 | 1138 | 17 | 1 | 0 | 2 | 13,4 sn | %55 |

Takipçi: **26 (+1)**. 22:34'teki yedek cron doğru şekilde atladı.

**Teşhis:** Stafford kaydetme/beğeni açısından güçlü (13 kaydetme, 20 beğeni = son tuzakların en iyisi) ama izlenme
oranı düşük (%35, ort. 8,9 sn): izleyici kilit andan önce çıkıyor olabilir (Stafford'da kurulum hamleleri uzun).
Tek video; kısaltma kararı için bir sonraki uzun kurulumlu tuzakta (Kieninger) da bakılmalı.

**Değişiklik:** Yok (tek gözlem).

**Paylaşım:** Beat the Stafford Gambit 22:39 UTC → https://www.instagram.com/reel/DfDhmhHpZoB/

**Sonraki hipotez:** Ort. izlenme kilit an zamanının altında kalan tuzaklarda (Stafford gibi) kurulum adımını
kısaltmak izlenme oranını %45+ seviyesine çıkarır; Kieninger verisiyle karşılaştır.

---

## 2026-10-28 15:37 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #3** (27.10 22:39, quiz, ~17 saat) | 14 sn | **1621** | 1105 | 6 | **5** | 0 | 0 | 9,7 sn | **%70** |
| Stop Back Rank Mate (27.10 15:47) | 24 sn | 1539 | 1134 | 17 | 1 | 0 | 2 | 13,4 sn | %55 |
| Back Rank Mate (26.10 22:40) | 22 sn | 1333 | 1099 | 7 | 0 | 3 | 0 | 12,5 sn | %57 |

Takipçi: **25** (değişmedi). 06:52'deki yedek cron doğru şekilde atladı.

Ara not (27–28.10): Sahibinin tespitiyle Quiz #2 (Opera Qb8+) brilliant değildi (Qc3 de +4.9 ile kazanıyor) →
quiz doğrulaması sıkılaştırıldı (brilliant = en iyi + gerçek feda + tek kazanç yolu; blunder = ≤ %25), Opera
listeden çıkarıldı, 6 yeni doğrulanmış quiz (#5–#10) eklendi.

**Teşhis:** Hipotez tuttu: tanıdık açılış pozisyonlu Quiz #3 → 5 yorum, %70 izlenme oranı (rekor); ortaoyun Quiz #2 → 3
yorum, %59. Quiz formatı 3 testte de en yüksek izlenme oranlarını veriyor (%68 / %59 / %70) ama beğeni ve kaydetme
düşük (cevap verilmediği için). Yeni quiz'lerin hepsi açılış pozisyonu, bu doğrultuda. Takipçi artışı hâlâ en zayıf.

**Değişiklik:** Yok. Quiz kararları zaten içerikte uygulandı (yeni quiz'ler açılış pozisyonu); başka bir değişkeni
aynı anda oynatmıyorum.

**Paylaşım:** Stafford Trap 15:41 UTC → https://www.instagram.com/reel/DfCxuYaBlno/

**Sonraki hipotez:** Takipçi artışı için en güçlü aday hâlâ "Comment TRAPS → ücretsiz PDF" (GUIDE_CTA), PDF linki ve
Meta uygulamasının Live moda alınmasını bekliyor.

---

## 2026-10-27 22:35 UTC — planlı inceleme + paylaşım (değişiklik yok, Quiz #3)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Stop Back Rank Mate** (27.10 15:47, savunma, ~7 saat) | 24 sn | **1521** | 1117 | 17 | 1 | 0 | 2 | 13,4 sn | **%55** |
| Back Rank Mate (26.10 22:40) | 22 sn | 1333 | 1099 | 7 | 0 | 3 | 0 | 12,5 sn | %57 |
| Brilliant or Blunder #2 (26.10 15:40, quiz) | 14 sn | 1524 | 1095 | 3 | 3 | 0 | 0 | 8,2 sn | %59 |

Takipçi: **25 (+1)**. 22:13'teki yedek cron doğru şekilde atladı.

**Teşhis:** Stop Back Rank Mate şimdiye kadarki en iyi savunma videosu (ilk 7 saatte 1521 izlenme, %55 izlenme
oranı, 17 beğeni); savunma ile tuzak arasındaki fark artık tamamen kapandı. Back-rank çifti (tuzak + savunma) tüm
videolar arasında en yüksek izlenme oranlarına sahip (%55–57): kısa (22–24 sn) ve tek fikirli. Zayıf kaldıraç hâlâ
takipçi artışı ve kaydetme.

**Değişiklik:** Yok. Sahibi bir başka hesabın edit stilini incelememi istedi (video dosyası bekleniyor); stil
değişikliği o incelemeden sonra tek değişken olarak denenecek.

**Paylaşım:** Brilliant or Blunder #3 (quiz-noahs-ark-qxd4) 22:39 UTC → https://www.instagram.com/reel/DfA8x56N4W5/

**Sonraki hipotez:** Quiz #3 (Noah's Ark, tanıdık açılış pozisyonu) Quiz #2'den (ortaoyun) belirgin şekilde fazla
yorum alır (≥ 5).

---

## 2026-10-27 15:43 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Back Rank Mate (26.10 22:40, ~17 saat) | 22 sn | 1330 | 1097 | 7 | 0 | 3 | **0** | 12,4 sn | **%57** |
| Brilliant or Blunder #2 (26.10 15:40, quiz) | 14 sn | 1521 | 1091 | 3 | 3 | 0 | 0 | 8,1 sn | %59 |
| Dodge the Fishing Pole (25.10 22:39) | 23 sn | 1371 | 1112 | 10 | 1 | 0 | 1 | 10,1 sn | %43 |

Takipçi: **24** (2 gündür değişmedi). 06:17'deki yedek cron doğru şekilde atladı. Rutin 8 dk geç tetiklendi.

**Teşhis:** Back Rank Mate en yüksek tuzak izlenme oranlarından birini aldı (%57, 22 sn), ama kaydetme 0 ve beğeni 7:
izleniyor, fakat "saklanacak / takip edilecek" bir değer hissi bırakmıyor. Son 3 paylaşımda beğeni+kaydetme belirgin
düştü (Fishing Pole 35 → 11, 3, 7). En zayıf kaldıraç takipçi artışı: ~4400 erişimde 0 yeni takipçi.

**Değişiklik:** Yok. Rutin geç başladığı için paylaşımı geciktirecek bir değişiklik yapmadım; ayrıca tek gözlemle
(1 tuzak) bir değişkeni değiştirmek erken.

**Paylaşım:** Stop the Back-Rank Mate 15:47 UTC → https://www.instagram.com/reel/DfANmFAJKqK/

**Sonraki hipotez:** Takipçi artışı videonun sonunda değil, ortasında (kilit andan hemen sonra) gelen bir "Follow for a
new trap every day" çağrısıyla artar; bir sonraki incelemede, Stop the Back-Rank Mate verisiyle birlikte değerlendir.

---

## 2026-10-26 22:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brilliant or Blunder #2 (26.10 15:40, quiz, ~7 saat) | 14 sn | 1509 | 1086 | **3** | 3 | 0 | 0 | 8,1 sn | %59 |
| Dodge the Fishing Pole (25.10 22:39) | 23 sn | 1368 | 1109 | 10 | 1 | 0 | 1 | 10,1 sn | %43 |
| Fishing Pole Trap (25.10 15:40) | 27 sn | 1640 | 1322 | 19 | 1 | 4 | 16 | 12,9 sn | %48 |
| Brilliant or Blunder #1 (24.10 22:38, quiz) | 15 sn | 1696 | 1157 | 17 | 10 | 0 | 0 | 10,5 sn | %68 |

Takipçi: **24** (değişmedi).

**Teşhis:** Quiz hipotezi (≥ 5 yorum, ≥ %55 izlenme oranı) yarım tuttu: izlenme oranı %59 (iyi), ama yorum 3 ve beğeni
sadece 3 (Quiz #1'de 10 yorum / 17 beğeni). Fark büyük ihtimalle konudan: #1 herkesin tanıdığı Scholar's Mate
pozisyonu (cevap vermek kolay), #2 bir oyundan alınmış ortaoyun pozisyonu (Opera Game; düşük Elo izleyici için zor,
cevap veremeyince yorum da yapmıyor). Quiz cevaplarına botun hiç yanıt verememesi (Meta uygulaması hâlâ Development
modunda) yorum sohbetini de büyütmüyor.

**Değişiklik:** Yok. Quiz sıklığını artırma kararı ertelendi (2 testten 1'i net başarılı). Sıradaki quiz'ler (#3 Noah's
Ark, #4 Réti) zaten hazır; açılış tuzaklarından tanıdık pozisyon mu (#3) ortaoyun mu (#4) daha çok yorum alıyor, bakılacak.

**Paylaşım:** Back-Rank Mate 22:40 UTC → https://www.instagram.com/reel/De-YE7Wxipf/ (22:39 yedek cron aynı anda başladı, doğru şekilde atladı)

**Sonraki hipotez:** Tanıdık açılış pozisyonlu quiz'ler (#1, #3) ortaoyun quiz'lerinden (#2, #4) belirgin şekilde daha
çok yorum alır → yeni quiz'ler açılış tuzaklarından seçilmeli.

---

## 2026-10-26 15:35 UTC — planlı inceleme + paylaşım (değişiklik yok, Quiz #2)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dodge the Fishing Pole (25.10 22:39, savunma) | 23 sn | 1367 | 1108 | 10 | 1 | 0 | 1 | 10,1 sn | %43 |
| Fishing Pole Trap (25.10 15:40) | 27 sn | **1638** | 1320 | 19 | 1 | 4 | 16 | 13,0 sn | %48 |
| Brilliant or Blunder #1 (24.10 22:38, quiz) | 15 sn | 1696 | 1157 | 17 | 10 | 0 | 0 | 10,5 sn | %68 |

Takipçi: **24 (+1)**. 06:14'teki yedek cron doğru şekilde atladı.

**Teşhis:** Savunma videoları artık istikrarlı (~1350–1490). Tuzaklar ~1400–1640, quiz 1696. Zayıf kaldıraç hâlâ
takipçi artışı (~1 takipçi / 1000 erişim) ve savunmalarda kaydetme/paylaşım. Sahibinin tespitiyle tahta kare renkleri
düzeltildi (a1 artık koyu); bu bir hata düzeltmesi, deney değil.

**Değişiklik:** Yok. Bugün Quiz #2 (Opera) çıkıyor: quiz formatının 2. testi, sonucu beklenmeli.

**Paylaşım:** Brilliant or Blunder #2 (quiz-opera-qb8) 15:40 UTC → https://www.instagram.com/reel/De9oA6uAHkI/

**Sonraki hipotez:** Quiz #2 ≥ 5 yorum ve ≥ %55 izlenme oranı alırsa quiz sıklığı artırılır (ör. her çiftten sonra
yerine her tuzak ile savunma arasında).

---

## 2026-10-25 22:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Fishing Pole Trap** (25.10 15:40, ~7 saat) | 27 sn | **1620** | 1307 | 19 | 1 | 4 | **16** | 13,0 sn | %48 |
| Brilliant or Blunder #1 (24.10 22:38, quiz) | 15 sn | 1685 | 1154 | 17 | 10 | 0 | 0 | 10,4 sn | %68 |
| Dodge the Elephant Trap (24.10 15:39) | 25 sn | 1487 | 1136 | 14 | 2 | 1 | 3 | 10,9 sn | %44 |

Takipçi: **23** (değişmedi). 20:50'deki yedek cron doğru şekilde atladı.

**Teşhis:** Fishing Pole ilk 7 saatte 1620 izlenme: Blackburne'den (1615) beri en iyi tuzak; 16 kaydetme ve %48
izlenme oranıyla en güçlü tuzaklardan biri. Kısaltılmış format (kilit an ≤ 12 sn) tuzaklarda %44–51 bandında
tutarlı. Takipçi artışı hâlâ en zayıf kaldıraç (2 günde +2). Yorum botu hâlâ yorumları göremiyor (Meta uygulaması
Live moda alınmayı bekliyor, sahibine bildirildi).

**Değişiklik:** Yok. Son test edilen değişken (quiz formatı) yalnızca 1 paylaşımda; Quiz #2 bu çiftten sonra geliyor.

**Paylaşım:** Dodge the Fishing Pole Trap 22:40 UTC → https://www.instagram.com/reel/De7zPmLtPrx/

**Sonraki hipotez:** Quiz #2 (Opera) ≥ 5 yorum ve ≥ %55 izlenme oranı alırsa quiz sıklığını artır.

---

## 2026-10-25 15:35 UTC — planlı inceleme + paylaşım (değişiklik yok, quiz formatı tuttu)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Brilliant or Blunder #1** (24.10 22:38, quiz) | 15 sn | **1676** | 1145 | 17 | **10** | 0 | 0 | 10,4 sn | **%68** |
| Dodge the Elephant Trap (24.10 15:39, savunma) | 25 sn | 1484 | 1133 | 14 | 2 | 1 | 3 | 10,9 sn | %44 |
| Elephant Trap (23.10 22:38) | 27 sn | 1391 | 1158 | 18 | 0 | 0 | 4 | 10,8 sn | %40 |

Takipçi: **23 (+2)**. 06:08'deki yedek cron doğru şekilde atladı.

**Teşhis:** Quiz hipotezi doğrulandı: 10 yorum (önceki rekor 2), %68 izlenme oranı (rekor), ~1400 tavanının üstünde
1676 izlenme. Zayıf taraf: paylaşım/kaydetme 0 (cevap verilmediği için saklanacak bir şey yok, beklenen durum).
**Sorun:** reply-comments botu (11:43) quiz'de "0 comments" okudu, oysa istatistik 10 yorum diyor → Instagram API
yorumları uygulamaya döndürmüyor. En olası sebep: Meta uygulaması Development modunda / Standard Access'te; yorum
içeriği yalnızca uygulamada rolü olan hesaplar için dönüyor. Koddan düzeltilemez; uygulamanın Live moda alınması
(gerekirse instagram_business_manage_comments için App Review) gerekiyor. Sahibine bildirildi.

**Değişiklik:** Yok. Quiz formatı sadece 1 paylaşımda test edildi (kural: ≥ 2). Sahibinin isteğiyle tahta
koordinatları artık her zaman Beyaz tarafında (deney değil, düzeltme); bugünkü Fishing Pole Trap bunu ilk kullanan video.

**Paylaşım:** Fishing Pole Trap 15:40 UTC → https://www.instagram.com/reel/De7DOQ9hJpn/

**Sonraki hipotez:** Quiz #2 (Opera, 26.10 civarı) de ≥ 5 yorum ve ≥ %55 izlenme oranı alırsa quiz sıklığını artır
(ör. her çiftten sonra değil, her tuzak/savunma arasında bir quiz).

---

## 2026-10-24 22:35 UTC — planlı inceleme + paylaşım (değişiklik yok, ilk quiz)

| Video | İzlenme | Beğeni | Yorum | Paylaşım | Kaydetme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- |
| Dodge the Elephant Trap (24.10 15:39, savunma, ~7 saat) | **1230** | 12 | 1 | 0 | 2 | ~%41 |
| Elephant Trap (23.10 22:38) | 1388 | 18 | 0 | 0 | 4 | ~%40 |
| Beat the Blackburne Trap (23.10 15:39, savunma) | 1330 | 12 | 0 | 1 | 5 | ~%38 |
| Blackburne Shilling (22.10 22:38) | 1610 | 20 | 0 | 8 | 15 | ~%43 |

Takipçi: **21** (değişmedi).

**Teşhis:** Tehdit tarzı savunma kancası üçüncü kez tuttu (Englund 1375, Blackburne 1330, Dodge Elephant 1230 ilk 7 saatte);
savunmalar artık tuzaklarla aynı bantta (~1200–1400). Erişim tavanı hâlâ ~1400: yeni bir kaldıraç gerekiyor.

**Değişiklik:** Yok. Test edilecek yeni değişken bu turda ilk "Brilliant or Blunder" quiz'inin kendisi (yeni format);
aynı anda başka bir şeyi değiştirmek etkisini ölçmeyi bozardı. "Comment TRAPS" çağrısı hâlâ PDF'in yüklenmesini bekliyor.

**Paylaşım:** Brilliant or Blunder #1 (quiz-scholars-nf6) 22:38 UTC → https://www.instagram.com/reel/De5OSP-JCI_/

**Sonraki hipotez:** Quiz formatı, cevap verilmediği için video başına 5+ yorum getirir (tuzak videolarında 0–1);
cevap botu ilk gerçek yorumlara yanıt yazdığında yazma izni de doğrulanmış olur.

---

## 2026-10-24 15:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Elephant Trap (23.10 22:38, "send" etiketi) | 26,8 sn | 1388 | 1157 | 18 | 0 | **0** | 4 | 10,8 sn | ~%40 |
| Beat the Blackburne Trap (23.10 15:39, savunma) | 22 sn | **1326** | 1083 | 12 | 0 | 1 | 5 | 8,5 sn | ~%38 |
| Blackburne Shilling (22.10 22:38, "send" etiketi) | 27,2 sn | 1603 | 1318 | 20 | 0 | 8 | 15 | 11,7 sn | ~%43 |

Takipçi: **21 (+2)**. Yedek cron'lar atladı. reply-comments saatlik cron'u GitHub'da ~5 saatte bir çalışıyor
(01:40, 07:23, 12:45): quiz cevapları ve PDF DM'leri birkaç saat gecikebilir.

**Teşhis ("send" etiketi, 2 test):** Blackburne 8 paylaşım, Elephant 0 → etiketin paylaşıma etkisi tutarlı değil;
Blackburne'deki paylaşımlar büyük ihtimalle konudan (popüler, "arkadaşıma göstereyim" tuzağı). Etiket zararsız
(izlenme oranı düşmedi), o yüzden kalıyor. Savunma videoları artık tutarlı: Beat the Blackburne 1326, Beat the Englund 1375.

**Değişiklik:** Yok. Paylaşım/erişim kaldıracında küçük bir değişkenin net etkisi yok; sıradaki büyük kaldıraç
"Comment TRAPS → ücretsiz PDF" çağrısı (yorum + DM). Kod hazır (`GUIDE_CTA`), PDF Payhip'e yüklenip DM test edilince açılacak.

**Paylaşım:** Dodge the Elephant Trap 15:39 UTC → https://www.instagram.com/reel/De4eP2jxco-/

**Sonraki hipotez:** GUIDE_CTA açıldığında yorum sayısı video başına 0–2'den 10+'ya çıkar; yorumlar erişimi büyütür.

---

## 2026-10-23 22:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Beat the Blackburne Trap (15:39, savunma) | 22 sn | **1209** | 995 | 10 | 0 | 0 | 4 | 8,2 sn | ~%37 |
| Blackburne Shilling (22.10 22:38, "send" etiketi) | 27,2 sn | 1595 | 1316 | 20 | 0 | 8 | 15 | 11,7 sn | ~%43 |
| Avoid Fool's Mate (22.10 15:39, savunma) | 24 sn | 397 | 341 | 2 | 0 | 1 | 1 | 7,8 sn | ~%32 |

Takipçi: **19 (+1)**. 18:17 yedek cron'u 21:23'te başladı ve atladı.

**Teşhis:** Beat the Blackburne 7 saatte 1209 izlenme, yeni hook'lu savunmalar arasında ikinci büyük başarı (Beat the
Englund 1375). Desen: savunma videosu, tuzağı çok izlenen ve iyi bilinen bir açılış olduğunda (Englund, Blackburne)
tutuyor; Lasker / Fool's Mate savunmaları zayıf. Blackburne tuzağı 1595 izlenme ve 8 paylaşımla en iyi video olmaya devam ediyor.

**Değişiklik:** Yok ("send" etiketi bu geceki Elephant Trap ile 2. testini alıyor). Ayrıca sahibin isteğiyle bugün
"Brilliant or Blunder" quiz formatı ve otomatik yorum cevaplama eklendi (18b4d3f); ilk quiz yarın 22:35'te.

**Paylaşım:** Elephant Trap 22:38 UTC → https://www.instagram.com/reel/De2pcVTziKF/

**Sonraki hipotez:** Elephant'ta paylaşım/erişim > %0,5 → etiket kalıcı. Quiz: yorum sayısı > 5 (şimdiye kadar tüm
videolarda toplam 3 yorum var).

---

## 2026-10-23 15:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Blackburne Shilling (22.10 22:38, "send" etiketi)** | 27,2 sn | **1564** | **1294** | 20 | 0 | **8** | 15 | 11,7 sn | ~%43 |
| Avoid Fool's Mate (22.10 15:39, savunma) | 24 sn | 397 | 338 | 2 | 0 | 1 | 1 | 7,9 sn | ~%32 |
| Fool's Mate (21.10 22:38) | 20,6 sn | 1549 | 1260 | 10 | 2 | 1 | 3 | 10,5 sn | ~%51 |
| Lasker Trap (20.10 22:38) | 29,6 sn | 1445 | 1110 | 15 | 0 | 0 | 8 | 13,8 sn | ~%47 |

Takipçi: **18 (+2)**. 01:17 yedek cron'u 06:02'de başladı ve atladı.

**Teşhis (etiketin ilk testi):** Blackburne şimdiye kadarki en iyi video: en yüksek izlenme (1564) ve erişim (1294),
**8 paylaşım** (erişim başına %0,62; önceki rekor 6, son iki kısa tuzakta 0–1), kaydetme %1,2, beğeni %1,5. Hedef
(paylaşım > %0,5) tutturuldu; tavan hafifçe aşıldı. Tek veri; Elephant Trap (bu gece) ikinci test.
Avoid Fool's Mate 24 saatte 397'ye çıktı ama savunmalar hâlâ tuzakların ~1/4'ü.

**Değişiklik:** Yok (etiket 1 paylaşımda test edildi). Savunma formatı (bulmaca açılışı) sahibin cevabını bekliyor.

**Paylaşım:** Beat the Blackburne Trap 15:39 UTC → https://www.instagram.com/reel/De15e7Li_vz/

**Sonraki hipotez:** Elephant Trap'te de paylaşım/erişim > %0,5 olursa etiket kalıcı; sonra etiketin savunmalara da
eklenmesi bir aday.

---

## 2026-10-22 22:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Avoid Fool's Mate (15:39, yeni hook) | 24 sn | 216 | 187 | 0 | 0 | 0 | 0 | 6,1 sn | ~%25 |
| Fool's Mate (21.10 22:38) | 20,6 sn | 1545 | 1253 | 10 | 2 | 1 | 3 | 10,5 sn | ~%51 |
| Dodge the Lasker Trap (21.10 15:38, yeni hook) | 23,9 sn | 342 | 281 | 4 | 0 | 0 | 0 | 9,1 sn | ~%38 |
| Beat the Englund Gambit (20.10 15:44, yeni hook) | 26,2 sn | 1374 | 1083 | 11 | 0 | 0 | 12 | 12,3 sn | ~%47 |

Takipçi: 16. 18:17 yedek cron'u 21:35'te başladı ve atladı.

**Teşhis:** Yeni hook'lu 3 savunma videosu: 1374 / 342 / 216 izlenme. Beat the Englund bir istisna gibi duruyor; diğer ikisi
eski hook'lu savunmalara (151 / 499) yakın. Avoid Fool's Mate 7 saatte 216 izlenme, %25, 0 beğeni. Savunma videolarının
asıl sorunu hook metni değil, format: Instagram onları ilk test kitlesinin (≈200–300 kişi) ötesine taşımıyor, çünkü
izleyici ilk 6–9 sn'de çıkıyor. Tuzak videoları her seferinde ~1100–1250 kişiye ulaşıyor.

**Değişiklik:** Yok. Tuzaklardaki "send" etiketi bu geceki Blackburne Shilling ile ilk testini alıyor.

**Paylaşım:** Blackburne Shilling Trap 22:38 UTC → https://www.instagram.com/reel/De0EpfnBUoG/

**Sonraki hipotez / aday (savunmalar için, sahibe sorulacak):** Savunmayı bir bulmaca gibi açmak ("White to move.
Only *one* move doesn't lose. Find it!") → izleyici cevabı görmek için kalır ve yorum yazar. Alternatif: savunma
videolarını günde 2 paylaşımın dışında tutup tuzak sıklığını artırmak (CLAUDE.md'deki tuzak+savunma kuralı değişir →
sahibin kararı).

---

## 2026-10-22 15:35 UTC — inceleme: tuzaklara videonun ortasında "send" etiketi

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fool's Mate (21.10 22:38, sıkıştırılmış) | 20,6 sn | **1542** | 1253 | 10 | **2** | 1 | 3 | 10,5 sn | **~%51** |
| Dodge the Lasker Trap (21.10 15:38, yeni hook) | 23,9 sn | 341 | 280 | 4 | 0 | 0 | 0 | 9,0 sn | ~%38 |
| Lasker Trap (20.10 22:38, sıkıştırılmış) | 29,6 sn | 1442 | 1108 | 14 | 0 | 0 | 8 | 13,8 sn | ~%47 |
| Beat the Englund Gambit (20.10 15:44, yeni hook) | 26,2 sn | 1374 | 1083 | 11 | 0 | 0 | 12 | 12,3 sn | ~%47 |
| Englund Gambit Trap (19.10, eski uzun) | 41 sn | 1507 | 1253 | 31 | 0 | 3 | 23 | 14,4 sn | ~%35 |
| Légal's Mate (19.10, eski uzun) | 38,6 sn | 1426 | 1198 | 36 | 0 | 6 | 16 | 14,6 sn | ~%38 |

Takipçi: 16 (+1). 01:17 yedek cron'u 06:07'de başladı ve atladı.

**Sıkıştırmanın sonucu (2 test):** İzlenme oranı %35–38 → %47–51 ✓, Fool's Mate en çok izlenen video (1542) ve ilk 2 yorum.
Ama erişim ~1100–1250'de sabit (tavan kırılmadı) ve erişim başına beğeni %2,6–3,0 → %0,8–1,3, kaydetme %1,3–1,8 → %0,2–0,7
düştü. Kısalık kalıcı (izlenme oranı ve yorum için iyi); erişimi büyütecek kaldıraç izlenme oranı değil, etkileşim.

**Teşhis:** Ortalama izleme 10–14 sn, ama tek "send" çağrısı outro'da (son birkaç saniye) → izleyicilerin çoğu hiç görmüyor.
Instagram'ın en güçlü erişim sinyali DM paylaşımı ve şu ana kadar toplam sadece 12 paylaşım var.

**Değişiklik (tek değişken, sadece tuzaklar):** Can alıcı andan hemen sonra (brilliant/great adımı, yoksa mat adımı; mat son
adımsa bir önceki adım) ekranın altında sarı bir "➤ Send this to a friend who falls for it" etiketi ~3,5 sn çıkıyor
(`SendNudge`). Sadece ekranda, seslendirme yok → süre değişmedi. O sırada filigranın yerini alıyor. Kapak (kare 0)
etkilenmiyor. Savunma videolarına uygulanmadı (ayrı ölçüm).

**Paylaşım:** Avoid Fool's Mate (savunma, yeni hook) 15:39 UTC → https://www.instagram.com/reel/DezUuQsxC5d/

**Sonraki hipotez:** Blackburne Shilling (bu gece) ve Elephant Trap ile erişim başına paylaşım > %0,5 ve beğeni > %2;
tavanı (≈1500) aşan ilk video.

---

## 2026-10-21 22:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dodge the Lasker Trap (15:38, yeni hook) | 23,9 sn | 203 | 175 | 4 | 0 | 0 | 0 | 7,7 sn | ~%32 |
| Lasker Trap (20.10 22:38, sıkıştırılmış) | 29,6 sn | 1431 | 1102 | 14 | 0 | 0 | 7 | 13,8 sn | ~%47 |
| Beat the Englund Gambit (20.10 15:44, yeni hook) | 26,2 sn | 1371 | 1079 | 11 | 0 | 0 | 12 | 12,4 sn | ~%47 |
| Englund Gambit Trap (19.10 22:23) | 41 sn | 1503 | 1249 | 31 | 0 | 3 | 23 | 14,5 sn | ~%35 |

Takipçi: 15. Lasker'daki tek yorum 0'a düştü (silinmiş / spam olabilir). 18:17 yedek cron'u 21:42'de başladı ve atladı.

**Teşhis:** Savunma hook'unun ikinci testi zayıf: Dodge the Lasker Trap 7 saatte 203 izlenme (Beat the Englund aynı sürede
961), %32, ort. 7,7 sn. Yine de eski hook'lu savunmalardan (%19–20, ~0 beğeni) iyi: 4 beğeni / 175 erişim (%2,3).
Fark büyük ihtimalle konudan: Lasker/Albin 900–1500 bandında, tuzağı zaten Lasker Trap videosu gösterdi; Englund ise
daha bilinen bir açılış. Sonuç: tehdit formatı eski formattan iyi ama tek başına garanti değil → savunma hook'unu
koruyoruz, ek değişiklik yok.

**Değişiklik:** Yok. Tuzak sıkıştırması bu geceki Fool's Mate ile 2. testini alıyor.

**Paylaşım:** Fool's Mate 22:38 UTC → https://www.instagram.com/reel/Dexf5c9CXmr/

**Sonraki hipotez:** Fool's Mate (0–300, 20,6 sn) > 1500 izlenme ve beğeni/erişim > %2,5 olursa sıkıştırma kalıcı;
Lasker'daki düşük beğeni konudandı. Değilse tavan için sıradaki tek değişken: paylaşım çağrısını can alıcı anın hemen
arkasına almak.

---

## 2026-10-21 15:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre (paylaşılan) | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lasker Trap (20.10 22:38, sıkıştırılmış) | 29,6 sn | 1396 | 1078 | 14 | **1** | 0 | 6 | 13,8 sn | **~%46** |
| Beat the Englund Gambit (20.10 15:44, yeni hook) | 26,2 sn | 1370 | 1078 | 11 | 0 | 0 | 12 | 12,4 sn | **~%47** |
| Englund Gambit Trap (19.10 22:23) | 41 sn | 1502 | 1247 | 31 | 0 | 3 | 23 | 14,5 sn | ~%35 |
| Stop Légal's Mate (19.10 15:42, eski hook) | 31,9 sn | 498 | 446 | 1 | 0 | 0 | 0 | 6,2 sn | ~%20 |
| Légal's Mate (19.10 01:11) | 38,6 sn | 1422 | 1196 | 36 | 0 | 6 | 16 | 14,6 sn | ~%38 |

Takipçi: 15 (+2). 01:17 yedek cron'u 06:02'de başladı ve 9 saat kuralıyla atladı.

**Teşhis:**
- Savunma hook'u: Beat the Englund Gambit 1370 izlenmeye çıktı (eski hook'lu savunmanın ~3 katı) ve %47 ile
  tuzaklarla aynı seviyede. Savunma formatı artık zayıf halka değil.
- Tuzak sıkıştırması (Lasker): izlenme oranı %35–38 → %46 (hedef %45 ✓), ilk yorum geldi. Ama izlenme ~1400'de kaldı
  (tavan kırılmadı) ve erişim başına beğeni %2,6–2,9 → %1,3, paylaşım 0. Ortalama izlenme yine ~14 sn → insanlar ödülü
  görüyor ama videoyu bitirip paylaşmıyor. Lasker 900–1500 bandında ve diğerlerinden daha karmaşık (alt-terfi);
  konu etkisi de olabilir, tek veriyle karar yok.

**Değişiklik:** Yok. Savunma hook'u bugünkü Dodge the Lasker Trap ile 2. testini alıyor; tuzak sıkıştırması 1 paylaşımda.

**Paylaşım:** Dodge the Lasker Trap 15:38 UTC → https://www.instagram.com/reel/Dewv0cSC4gB/

**Sonraki hipotez:** Fool's Mate (bu gece, sıkıştırılmış, 0–300 bandı, 20,6 sn) ile sıkıştırmanın 2. testi: bandın
etkisini ayırmak için izlenme > 1500 ve beğeni/erişim > %2,5 bekleniyor. Tavan sürerse sıradaki tek değişken
erişimi artıracak bir şey olmalı (ör. paylaşım sorusu / "send to a friend" anının videonun ortasına alınması).

---

## 2026-10-20 22:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre (paylaşılan) | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Beat the Englund Gambit (15:44, yeni hook) | 26 sn | 961 | 750 | 4 | 0 | 0 | 5 | 11,2 sn | **~%43** |
| Englund Gambit Trap (19.10 22:23) | 41 sn | 1492 | 1240 | 31 | 0 | 3 | 23 | 14,5 sn | ~%35 |
| Stop Légal's Mate (19.10 15:42, eski hook) | 31,9 sn | 494 | 444 | 0 | 0 | 0 | 0 | 6,1 sn | ~%19 |
| Légal's Mate (19.10 01:11) | 38,6 sn | 1416 | 1193 | 35 | 0 | 6 | 16 | 14,5 sn | ~%38 |

Takipçi: 13 (+1). 18:17 yedek cron'u 21:36'da başladı ve 9 saat kuralıyla atladı.

**Teşhis:** Tehdit formatındaki savunma hook'unun ilk sonucu çok güçlü: 7 saatte 961 izlenme (Stop Légal's Mate'in toplamının
~2 katı), ortalama izlenme 6,1 → 11,2 sn, izlenme oranı %19 → %43 (tuzak videolarından bile yüksek), ilk kaydetmeler (5)
ve beğeniler (4). Tek veri noktası ama fark büyük.

**Değişiklik:** Yok. Savunma hook'u 1 paylaşımda, tuzak sıkıştırması 0 paylaşımda test edildi (kural: ≥ 2).
Lasker Trap (sıkıştırılmış sürüm, 29,6 sn, can alıcı an 13,1 sn) 22:38 UTC'de paylaşıldı:
https://www.instagram.com/reel/Deu7IS1hkJ5/

**Sonraki hipotez:** Lasker Trap izlenme oranı > %45 ve 1500+ izlenme (tavanın kırılması). Dodge the Lasker Trap
(yarın 15:35) savunma hook'unun ikinci testi.

---

## 2026-10-20 ~16:00 UTC — ek deney (sahibin isteği): tuzak videolarında "can alıcı an" öne çekildi

Sahip, tuzak videolarının ~1400 izlenme tavanını kırmak için bir deney istedi. Savunma hook değişikliğinden ayrı bir video
türü olduğu için iki deney birbirine karışmaz (tuzak ↔ savunma ayrı ölçülüyor).

**Teşhis:** Tuzaklarda ortalama izlenme süresi uzunluktan bağımsız olarak ~15 sn'de sabit (48 sn → 15,3; 39 sn → 14,6;
41 sn → 14,5). Ama can alıcı an (brilliant hamle / hata / mat) 17–33. saniyede geliyordu (Englund 32,7 sn,
Légal 18,5 sn). İzleyicilerin çoğu ödülü hiç görmeden çıkıyor → tamamlanma, tekrar izleme ve paylaşım düşük kalıyor;
Instagram da videoyu ilk ~1200 kişilik test kitlesinin dışına taşımıyor.

**Değişiklik (tek değişken: ödüle kadar geçen süre):** Henüz paylaşılmamış 8 tuzakta açılış hamleleri tek adımda,
tek kısa cümleyle oynanıyor; gereksiz ara cümleler çıkarıldı. Hamleler birebir aynı (assert ile kontrol edildi),
analiz değişmedi, sesler yeniden üretildi, validate 0 hata.

| Tuzak | Can alıcı an (önce → sonra) | Süre (önce → sonra) |
| --- | --- | --- |
| Lasker Trap (bu gece) | 22,6 → 13,1 sn | 41,8 → 29,6 sn |
| Fool's Mate | 16,2 → 11,5 sn | 25,3 → 20,6 sn |
| Blackburne Shilling (mat) | 30,4 → 18,0 sn | 40,3 → 27,2 sn |
| Elephant Trap | 17,6 → 11,2 sn | 36,6 → 26,8 sn |
| Fishing Pole (mat) | 31,7 → 18,8 sn | 39,9 → 26,9 sn |
| Stafford Trap | 18,3 → 11,8 sn | 36,3 → 25,4 sn |
| Kieninger Trap | 18,9 → 12,3 sn | 35,8 → 29,0 sn |
| Siberian Trap | 23,8 → 15,5 sn | 38,0 → 29,5 sn |

**Hipotez:** Ortalama izlenme ~15 sn'de kalsa bile izlenme oranı %36 → %50+; ödülü görenler arttığı için
erişim başına paylaşım ve kaydetme yükselir ve izlenme 1400 tavanını aşar. Lasker Trap ve Fool's Mate ile ölçülecek;
iki tuzakta sonuç görmeden tuzaklarda başka değişiklik yok.

---

## 2026-10-20 15:35 UTC — planlı inceleme: savunma hook'ları tehdit formatına çevrildi

| Video | Süre (paylaşılan) | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Englund Gambit Trap (19.10 22:23) | 41 sn | 1481 | 1231 | 31 | 0 | 3 | 23 | 14,5 sn | ~%36 |
| Stop Légal's Mate (19.10 15:42) | 31,9 sn | 494 | 444 | 0 | 0 | 0 | 0 | 6,1 sn | ~%19 |
| Légal's Mate (19.10 01:11) | 38,6 sn | 1415 | 1192 | 35 | 0 | 6 | 16 | 14,6 sn | ~%38 |
| Stop the Scholar's Mate (18.10 18:36) | 38,5 sn | 146 | 126 | 1 | 0 | 0 | 0 | 9,2 sn | ~%24 |
| Scholar's Mate (18.10 16:06) | 48 sn | 1317 | 1085 | 20 | 0 | 2 | 15 | 15,4 sn | ~%32 |

Takipçi: **12 (+8)**. 01:17 yedek cron'u 06:01'de (5 saat geç) başladı ve yeni 9 saat kuralı sayesinde paylaşmadan
çıktı → düzeltme işe yarıyor.

**Teşhis:** Tuzak formatı tekrarlanabilir: üç tuzak videosu da ~1300–1500 izlenme, %32–38 izlenme oranı, erişim başına
%2,5+ beğeni ve kaydetme. Englund kaydetmede en iyisi (23). Savunma videoları ise iki sürümde de çöküyor
(%19–24, beğeni ~0, ortalama 6–9 sn). Fark açılışta: tuzak hook'u bir gösteri vaat ediyor, savunma hook'u ders veriyor.

**Değişiklik (tek değişken: savunma hook metni):** Henüz paylaşılmamış 10 savunma videosunun hook'u, izleyicinin
kendisini tehdit eden/kaybettiren formata çevrildi. Satır 1 = yanlış hamlenin bedeli, satır 2 = kısa çağrı. Örnekler:
- Beat the Englund Gambit: "The *obvious* move gets you *mated*." / "Play *this* instead."
- Dodge the Fishing Pole: "Take the free knight and *get mated*." / "Don't bite. Play *this*."
- Avoid Fool's Mate: "Wrong pawn move = *instant mate*." / "Find the *safe* move."

Hareketler, adımlar ve analiz değişmedi. Hook sesleri yeniden üretildi (af_heart 1.1). 10 kapağın hepsi kontrol edildi;
Englund, Kieninger ve Fool's Mate'te taşan satırlar kısaltıldı. Validate 0 hata.

**Sonraki hipotez:** Beat the Englund Gambit (bugün) ve sonraki savunma videolarında izlenme oranı > %30, ort. izlenme
> 10 sn ve ilk beğeniler. İki savunma videosunda sonuç görülmeden başka değişiklik yok. Tuzaklarda sonraki aday: yorum
için YES/NO yerine daha kışkırtıcı bir soru.

---

## 2026-10-19 22:35 UTC — planlı inceleme (içerik değişikliği yok, zamanlama düzeltmesi)

| Video | Süre (paylaşılan) | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Englund Gambit Trap (22:23) | 41 sn | 0 | 0 | 0 | 0 | 0 | 0 | – | – (13 dk) |
| Stop Légal's Mate (15:42) | 31,9 sn | 470 | 424 | 0 | 0 | 0 | 0 | 6,0 sn | ~%19 |
| Légal's Mate (dün 01:11) | 38,6 sn | 1408 | 1187 | 35 | 0 | 6 | 16 | 14,6 sn | ~%38 |
| Stop the Scholar's Mate (18.10 18:36) | 38,5 sn | 145 | 125 | 1 | 0 | 0 | 0 | 9,0 sn | ~%23 |
| Scholar's Mate (18.10 16:06) | 48 sn | 1310 | 1078 | 19 | 0 | 2 | 15 | 15,4 sn | ~%32 |

Takipçi: 4.

**Zamanlama sorunu:** 18:17 yedek cron'u GitHub'da 4 saat gecikip 22:21'de başladı; son paylaşımın üzerinden 5 saatten fazla
geçtiği için Englund Gambit Trap'i 22:23'te paylaştı (rutin ~22:40'ta paylaşacaktı, yani pratikte sadece ~15 dk erken).
Ama aynı gecikme 01:17 cron'unda olursa (03:23 sonrası) gecenin ortasında 3. bir video çıkardı.
**Düzeltme:** cron (schedule) çalışmalarında `MIN_GAP_HOURS` 9 saat; rutin/manuel tetiklemelerde 5 saat kaldı.
Slotlar (~15:45 / ~22:40) arası 7 ve 17 saat olduğundan yedek cron artık sadece rutin bir slotu kaçırırsa paylaşır.

**Teşhis:** Savunma videoları kesin olarak zayıf: Stop Légal's Mate yeni sürüme rağmen %19 izlenme oranı (ort. 6 sn),
424 erişimde 0 beğeni/kaydetme/paylaşım. Aynı çiftin tuzak videosu %38 ve 35 beğeni. Eski sürümdeki Stop the Scholar's Mate
de %23'tü → sorun sürüm değil, savunma formatının açılışı. Tuzak hook'ları bir gösteri vaat ediyor ("queen sacrifice →
checkmate"); savunma hook'ları ders veriyor ("Here's how to stop it") ve ilk 6 saniyede kaybediyor.

**Değişiklik (içerik):** Yok. En yeni paylaşım (Englund) 13 dakikalık; kural gereği bu incelemede içerik değişmiyor.
Bir sonraki savunma videosu (Beat the Englund Gambit) yarın 15:35 incelemesinden sonra çıkacağı için değişiklik orada
yapılabilir, ona da yetişir.

**Sonraki hipotez / plan (yarın 15:35):** Tek değişken: savunma hook'larını tehdit/meydan okuma formatına çevirmek
(ör. "You play this move... and *lose in 6 moves*." / "Can you spot the *trap*?"), kalan savunma videolarına uygulanır.
Hedef: savunma videolarında izlenme oranı > %30 ve ilk beğeniler. Englund Gambit Trap'in sonuçları da tuzak formatının
%38'i tekrarlayıp tekrarlamadığını gösterecek.

---

## 2026-10-19 15:35 UTC — planlı inceleme + paylaşım (değişiklik yok)

| Video | Süre (paylaşılan) | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Légal's Mate (01:11, c7a3eaa) | 38,6 sn | 1400 | 1176 | 34 | 0 | 6 | 16 | 14,6 sn | ~%38 |
| Stop the Scholar's Mate (dün 18:36) | 38,5 sn | 145 | 125 | 1 | 0 | 0 | 0 | 9,0 sn | ~%23 |
| Scholar's Mate (dün 16:06) | 48 sn | 1306 | 1074 | 19 | 0 | 2 | 15 | 15,3 sn | ~%32 |

Takipçi: 4. Son `post-reel` (01:09) başarılı. `refresh-ig-token` 13:11'de hata verdi: token geçerli (60 gün), ama
Instagram yeni token döndürdü ve `GH_PAT` secret'ı olmadığı için kaydedilemedi — paylaşımı engellemiyor, mevcut token
~60 gün daha çalışır.

**Teşhis:** c7a3eaa paketinin ilk testi (Légal's Mate) net iyileşme gösteriyor: erişim başına beğeni %1,8 → %2,9,
ilk gerçek paylaşımlar (6; erişim başına %0,5), izlenme oranı %32 → %38 (hedef %40'a yakın). Ortalama izlenme süresi
~15 sn'de sabit; yani kısalma oranı yükseltti ama izleyiciler hâlâ ~15. saniyede çıkıyor. Yorum hâlâ 0 —
YES/NO sorusu henüz yorum getirmedi.

**Değişiklik:** Yok. c7a3eaa paketi sadece 1 paylaşımda test edildi (kural: ≥ 2). Stop Légal's Mate (31,9 sn,
c7a3eaa sürümünün ilk savunma videosu) 15:42 UTC'de rutin tarafından zamanında paylaşıldı.

**Sonraki hipotez:** Stop Légal's Mate izlenme oranı > %35 olursa savunma formatı sorun değil (eski sürüm suçluydu);
< %25 kalırsa savunma hook'ları güçlendirilecek. Tuzaklarda ~15. saniyedeki düşüş sürerse bir sonraki tek değişken
olarak orta bölüme (ilk hamlelerden hemen sonra) bir "re-hook" eklenmesi denenecek.

---

## 2026-10-18 21:46 UTC — planlı inceleme (değişiklik yok)

| Video | Süre (paylaşılan) | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Stop the Scholar's Mate (18:36) | 38,5 sn | 137 | 121 | 1 | 0 | 0 | 0 | 8,5 sn | ~%22 |
| Scholar's Mate (16:06) | 48 sn | 1227 | 969 | 16 | 0 | 0 | 14 | 15,2 sn | ~%32 |

Takipçi: 4 (+1). Son `post-reel` çalışması başarılı; hata yok.

**Teşhis:** Savunma videosu 3 saatte durdu (134 → 137 izlenme), tuzak videosu büyümeye devam ediyor (1094 → 1227).
Savunma videosu hem eski sürüm hem de tuzaktan 2,5 saat sonra paylaşıldı; tek veriyle hook'un suçlu olduğu söylenemez.

**Değişiklik:** Yok. En yeni paylaşım < 6 saat ve < 150 izlenme; c7a3eaa paketi henüz hiçbir videoda test edilmedi.

**Sonraki hipotez:** Légal's Mate (bu gece, c7a3eaa sürümü) ile izlenme oranı > %40, ilk yorum/paylaşım.
Bir sonraki savunma videosu (Stop Légal's Mate) da < %25 kalırsa savunma hook'ları güçlendirilecek.

---

## 2026-10-18 21:10 UTC — ikinci ölçüm (değişiklik yok)

| Video | Paylaşım | Süre (paylaşılan) | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Scholar's Mate | elle, 16:06 | 48 sn | 1094 | 890 | 13 | 0 | 0 | 14 | 15,0 sn | ~%31 |
| Stop the Scholar's Mate | otomatik, 18:36 | 38,5 sn (eski sürüm) | 134 | 119 | 1 | 0 | 0 | 0 | 8,0 sn | ~%21 |

Takipçi: 3.

**Not:** `stats.ts`'teki "Length/Watch %" güncel kod uzunluğunu kullanıyor; bu iki video eski sürümle paylaşıldı, doğru oranlar yukarıda.
GitHub zamanlayıcısı 16:07 paylaşımını ~2,5 saat geciktirdi (18:34'te başladı), bu yüzden Stop the Scholar's Mate
c7a3eaa iyileştirmelerinden ÖNCEKİ kodla çıktı (başlık kartı, uzun outro, CTA/soru yok).

**Teşhis:** Tuzak videosu büyümeye devam ediyor (503 → 1094 izlenme), kaydetme/erişim %1,6 ile en güçlü sinyal.
Savunma videosu zayıf (%21 izlenme oranı) ama veri yetersiz (2,5 saat, 134 izlenme) ve eski sürüm.
Yorum ve paylaşım 0 — CTA'lar henüz hiçbir videoda yayında değil.

**Değişiklik:** Yok (c7a3eaa paketi henüz hiç test edilmedi; veri yetersiz).

**Sonraki hipotez:** Légal's Mate (c7a3eaa sürümü, 39 sn) ile izlenme oranı > %40 ve ilk yorum/paylaşımlar.
Savunma videoları tuzak videolarından belirgin şekilde düşük kalırsa savunma hook'ları güçlendirilecek.

---

## 2026-10-18 19:30 UTC — ilk ölçüm ve ilk iyileştirme paketi

| Video | Süre (paylaşılan) | İzlenme | Erişim | Beğeni | Yorum | Paylaşım | Kaydetme | Ort. izlenme | İzlenme oranı |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Scholar's Mate (elle, 2026-10-18 16:06) | 48 sn | 503 | 363 | 3 | 0 | 0 | 3 | 13,1 sn | ~%27 |

Takipçi: 2.

**Teşhis:** Hook işe yarıyor (0 takipçiyle 363 erişim), kaydetme iyi, ama izleyici ~13. saniyede kopuyor; yorum ve paylaşım yok.

**Değişiklikler (commit c7a3eaa, bu geceki Stop the Scholar's Mate'ten itibaren):**
- Hook sonrası başlık kartı kaldırıldı; açılış hamleleri ve geçişler hızlandı; seslendirme 1.1x.
- Outro'da maddeler sadece ekranda; sadece CTA seslendiriliyor. Videolar 22–42 sn (önce 31–69 sn).
- Sonda "Send this to a friend who falls for it" (ekran + ses); açıklamaya YES/NO sorusu ve DM paylaşım çağrısı.

**Hipotez:** İzlenme oranı %27 → %45+; paylaşım ve yorum > 0.
