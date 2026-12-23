-- Phase 2.0 STAGING repair: reverts the Phase 1.26 PowerShell Unicode corruption
-- ('?' where U+02BB/U+02BC belong) and reconciles owner-approved text for all
-- 565 approved entries. Source: content.json revision R1-2026-11-25-proposed.
-- Only rows whose DB text differs are touched; the 181 legacy (non-approved) rows are untouched.

begin;

update public.dictionary_entries set uzbek = $vocab$oila$vocab$, example_uzbek = $vocab$Mening oilam menga juda muhim.$vocab$ where id = 2; -- B1/B1-001
update public.dictionary_entries set uzbek = $vocab$ota$vocab$, example_uzbek = $vocab$Otam kasalxonada ishlaydi.$vocab$ where id = 12; -- B1/B1-003
update public.dictionary_entries set uzbek = $vocab$qiz (farzand)$vocab$, example_uzbek = $vocab$Uning qizi juda isteʼdodli.$vocab$ where id = 18; -- B1/B1-010
update public.dictionary_entries set uzbek = $vocab$amaki/toʻga$vocab$, example_uzbek = $vocab$Amakim har yozda bizga tashrif buyuradi.$vocab$ where id = 298; -- B1/B1-016
update public.dictionary_entries set uzbek = $vocab$qarindosh$vocab$, example_uzbek = $vocab$Oʻtgan hafta biz qarindoshlarimizga tashrif buyurdik.$vocab$ where id = 25; -- B1/B1-018
update public.dictionary_entries set uzbek = $vocab$toʻy$vocab$, example_uzbek = $vocab$Ularning toʻyi mayda boʻladi.$vocab$ where id = 603; -- B1/B1-020
update public.dictionary_entries set uzbek = $vocab$kelin$vocab$, example_uzbek = $vocab$Kelin oq koʻylak kiygan edi.$vocab$ where id = 604; -- B1/B1-021
update public.dictionary_entries set uzbek = $vocab$kuyov$vocab$, example_uzbek = $vocab$Kuyov xursand koʻrinyapti.$vocab$ where id = 605; -- B1/B1-022
update public.dictionary_entries set uzbek = $vocab$turmush qurmoq$vocab$, example_uzbek = $vocab$Ular oʻtgan yili turmush qurgan.$vocab$ where id = 607; -- B1/B1-025
update public.dictionary_entries set uzbek = $vocab$fotixa toʻy$vocab$, example_uzbek = $vocab$Ularning fotixa toʻyini uyda nishonladik.$vocab$ where id = 609; -- B1/B1-027
update public.dictionary_entries set uzbek = $vocab$boʻydoq / turmush qurmagan$vocab$, example_uzbek = $vocab$Amakim turmush qurmagan.$vocab$ where id = 610; -- B1/B1-028
update public.dictionary_entries set uzbek = $vocab$qaynona$vocab$, example_uzbek = $vocab$Qaynonam zoʻr osh qiladi.$vocab$ where id = 611; -- B1/B1-030
update public.dictionary_entries set uzbek = $vocab$eng yaqin doʻst$vocab$, example_uzbek = $vocab$U mening eng yaqin doʻstim.$vocab$ where id = 613; -- B1/B1-033
update public.dictionary_entries set uzbek = $vocab$qoʻshni$vocab$, example_uzbek = $vocab$Qoʻshnimizning katta iti bor.$vocab$ where id = 24; -- B1/B1-035
update public.dictionary_entries set uzbek = $vocab$doʻstona / samimiy$vocab$, example_uzbek = $vocab$Bu yerdagi talabalar juda doʻstona.$vocab$ where id = 616; -- B1/B1-037
update public.dictionary_entries set uzbek = $vocab$tugʻilish$vocab$, example_uzbek = $vocab$Ularning oʻgʻli bahorda tugʻilgan.$vocab$ where id = 617; -- B1/B1-038
update public.dictionary_entries set uzbek = $vocab$bolalik$vocab$, example_uzbek = $vocab$Bolaligimni qishloqda oʻtkazdim.$vocab$ where id = 618; -- B1/B1-039
update public.dictionary_entries set uzbek = $vocab$voyaga yetgan odam$vocab$, example_uzbek = $vocab$Bu xonaga faqat kattalar kirishi mumkin.$vocab$ where id = 296; -- B1/B1-041
update public.dictionary_entries set uzbek = $vocab$oʻsmir$vocab$, example_uzbek = $vocab$Amakivachcham oʻsmir.$vocab$ where id = 620; -- B1/B1-042
update public.dictionary_entries set uzbek = $vocab$mehmonxona$vocab$, example_uzbek = $vocab$Biz mehmonxonada televizor koʻramiz.$vocab$ where id = 624; -- B1/B1-048
update public.dictionary_entries set uzbek = $vocab$hovli$vocab$, example_uzbek = $vocab$Hovlimizda koʻp daraxtlar bor.$vocab$ where id = 627; -- B1/B1-052
update public.dictionary_entries set uzbek = $vocab$javon$vocab$, example_uzbek = $vocab$Kitoblarni javonga qoʻying.$vocab$ where id = 634; -- B1/B1-065
update public.dictionary_entries set uzbek = $vocab$parda$vocab$, example_uzbek = $vocab$Iltimos, pardalarni yoping.$vocab$ where id = 637; -- B1/B1-068
update public.dictionary_entries set uzbek = $vocab$parta$vocab$, example_uzbek = $vocab$Uy vazifani partada bajaraman.$vocab$ where id = 318; -- B1/B1-069
update public.dictionary_entries set uzbek = $vocab$sochiq$vocab$, example_uzbek = $vocab$Iltimos, toza sochiq olib keling.$vocab$ where id = 644; -- B1/B1-076
update public.dictionary_entries set uzbek = $vocab$koʻrpa$vocab$, example_uzbek = $vocab$Krovatda koʻrpa bor.$vocab$ where id = 645; -- B1/B1-077
update public.dictionary_entries set uzbek = $vocab$kalit$vocab$, example_uzbek = $vocab$Kalitlarimni yoʻqotdim.$vocab$ where id = 647; -- B1/B1-079
update public.dictionary_entries set uzbek = $vocab$uy egasi$vocab$, example_uzbek = $vocab$Uy egasi eshikni taʼmirladi.$vocab$ where id = 752; -- B1/B1-083
update public.dictionary_entries set uzbek = $vocab$banan$vocab$, example_uzbek = $vocab$Maymunlar bananni juda yaxshi koʻradi.$vocab$ where id = 402; -- B1/B1-085
update public.dictionary_entries set uzbek = $vocab$uzum$vocab$, example_uzbek = $vocab$Bogʻimizda uzum bor.$vocab$ where id = 404; -- B1/B1-087
update public.dictionary_entries set uzbek = $vocab$tarvuz$vocab$, example_uzbek = $vocab$Yozda tarvuz juda shirin boʻladi.$vocab$ where id = 405; -- B1/B1-088
update public.dictionary_entries set uzbek = $vocab$pomidor$vocab$, example_uzbek = $vocab$Salatga ikkita pomidor qoʻshing.$vocab$ where id = 407; -- B1/B1-090
update public.dictionary_entries set uzbek = $vocab$bodring$vocab$, example_uzbek = $vocab$Yozda bodring arzon boʻladi.$vocab$ where id = 409; -- B1/B1-092
update public.dictionary_entries set uzbek = $vocab$karam$vocab$, example_uzbek = $vocab$U karamdan shoʻrva qildi.$vocab$ where id = 411; -- B1/B1-094
update public.dictionary_entries set uzbek = $vocab$sarimsoq$vocab$, example_uzbek = $vocab$Bu taomda koʻp sarimsoq bor.$vocab$ where id = 412; -- B1/B1-095
update public.dictionary_entries set uzbek = $vocab$pishloq$vocab$, example_uzbek = $vocab$Men pishloq va nonni yaxshi koʻraman.$vocab$ where id = 416; -- B1/B1-104
update public.dictionary_entries set uzbek = $vocab$sariyogʻ$vocab$, example_uzbek = $vocab$Nonga ozgina sariyogʻ surting.$vocab$ where id = 417; -- B1/B1-105
update public.dictionary_entries set uzbek = $vocab$osh / palov$vocab$, example_uzbek = $vocab$Oʻsh mashhur oʻzbek taomi.$vocab$ where id = 418; -- B1/B1-108
update public.dictionary_entries set uzbek = $vocab$lagmon$vocab$, example_uzbek = $vocab$Men tovuqli lagmonni yaxshi koʻraman.$vocab$ where id = 419; -- B1/B1-109
update public.dictionary_entries set uzbek = $vocab$kesmoq$vocab$, example_uzbek = $vocab$Iltimos, nonni kesing.$vocab$ where id = 428; -- B1/B1-120
update public.dictionary_entries set uzbek = $vocab$tatib koʻrmoq$vocab$, example_uzbek = $vocab$Tuz solishdan oldin shoʻrvani tatib koʻring.$vocab$ where id = 429; -- B1/B1-121
update public.dictionary_entries set uzbek = $vocab$hisob$vocab$, example_uzbek = $vocab$Iltimos, hisobni keltiring.$vocab$ where id = 434; -- B1/B1-126
update public.dictionary_entries set uzbek = $vocab$sharbat$vocab$, example_uzbek = $vocab$Bolalar olma sharbati soʻrayapti.$vocab$ where id = 437; -- B1/B1-136
update public.dictionary_entries set uzbek = $vocab$vino$vocab$, example_uzbek = $vocab$Ular oʻsha hududda vino ishlab chiqaradi.$vocab$ where id = 442; -- B1/B1-141
update public.dictionary_entries set uzbek = $vocab$oʻrnidan turmoq$vocab$, example_uzbek = $vocab$Men soat yettida turaman.$vocab$ where id = 447; -- B1/B1-147
update public.dictionary_entries set uzbek = $vocab$uxlashga yotmoq$vocab$, example_uzbek = $vocab$Bolalar soat toʻqqizda uxlashga yotadi.$vocab$ where id = 450; -- B1/B1-152
update public.dictionary_entries set uzbek = $vocab$uxlamoq$vocab$, example_uzbek = $vocab$Men har kechasi sakkiz soat uxlayman.$vocab$ where id = 176; -- B1/B1-153
update public.dictionary_entries set uzbek = $vocab$tush koʻrmoq$vocab$, example_uzbek = $vocab$Kechqurun qishlogʻim haqida tush koʻrdim.$vocab$ where id = 451; -- B1/B1-154
update public.dictionary_entries set uzbek = $vocab$shoshilmoq$vocab$, example_uzbek = $vocab$Biz kechikyapmiz, shoshiling!$vocab$ where id = 452; -- B1/B1-156
update public.dictionary_entries set uzbek = $vocab$toza / tozalamoq$vocab$, example_uzbek = $vocab$Xonangizni toza saqlang.$vocab$ where id = 55; -- B1/B1-164
update public.dictionary_entries set uzbek = $vocab$tartibga keltirmoq$vocab$, example_uzbek = $vocab$Iltimos, xoningizni tartibga keltiring.$vocab$ where id = 454; -- B1/B1-165
update public.dictionary_entries set uzbek = $vocab$krovatni yigʻish$vocab$, example_uzbek = $vocab$Men har ertalab krovatni yigʻaman.$vocab$ where id = 455; -- B1/B1-166
update public.dictionary_entries set uzbek = $vocab$dazmolmoq$vocab$, example_uzbek = $vocab$Onam yakshanbalari koʻylak dazmollaydi.$vocab$ where id = 458; -- B1/B1-169
update public.dictionary_entries set uzbek = $vocab$supurmoq$vocab$, example_uzbek = $vocab$Iltimos, polni supuring.$vocab$ where id = 459; -- B1/B1-170
update public.dictionary_entries set uzbek = $vocab$axlat$vocab$, example_uzbek = $vocab$Iltimos, axlatni chiqarib yuboring.$vocab$ where id = 460; -- B1/B1-171
update public.dictionary_entries set uzbek = $vocab$gullarni sugʻormoq$vocab$, example_uzbek = $vocab$Gullarni haftada ikki marta sugʻoring.$vocab$ where id = 462; -- B1/B1-173
update public.dictionary_entries set uzbek = $vocab$boʻsh vaqt$vocab$, example_uzbek = $vocab$Boʻsh vaqtimda kitob oʻqiyman.$vocab$ where id = 464; -- B1/B1-175
update public.dictionary_entries set uzbek = $vocab$koʻrmoq$vocab$, example_uzbek = $vocab$Biz televizorda futbol koʻramiz.$vocab$ where id = 466; -- B1/B1-177
update public.dictionary_entries set uzbek = $vocab$oʻynamoq$vocab$, example_uzbek = $vocab$Bolalar hovlida oʻynaydi.$vocab$ where id = 467; -- B1/B1-179
update public.dictionary_entries set uzbek = $vocab$taklif qilmoq$vocab$, example_uzbek = $vocab$U bizni tugʻilgan kuniga taklif qildi.$vocab$ where id = 468; -- B1/B1-183
update public.dictionary_entries set uzbek = $vocab$koʻchaga chiqmoq$vocab$, example_uzbek = $vocab$Ular har juma koʻchaga chiqadi.$vocab$ where id = 469; -- B1/B1-185
update public.dictionary_entries set uzbek = $vocab$bahramand boʻlmoq$vocab$, example_uzbek = $vocab$Men ziyofatdan juda bahramand boʻldim.$vocab$ where id = 470; -- B1/B1-186
update public.dictionary_entries set uzbek = $vocab$kamdan-kam$vocab$, example_uzbek = $vocab$U ertalab kamdan-kam televizor koʻradi.$vocab$ where id = 471; -- B1/B1-192
update public.dictionary_entries set uzbek = $vocab$bosh$vocab$, example_uzbek = $vocab$Boshim ogʻriyapti.$vocab$ where id = 476; -- B2/B2-001
update public.dictionary_entries set uzbek = $vocab$koʻz$vocab$, example_uzbek = $vocab$Uning koʻzlari chiroyli.$vocab$ where id = 479; -- B2/B2-004
update public.dictionary_entries set uzbek = $vocab$ogʻiz$vocab$, example_uzbek = $vocab$Ogʻizingizni oching.$vocab$ where id = 482; -- B2/B2-007
update public.dictionary_entries set uzbek = $vocab$tish$vocab$, example_uzbek = $vocab$Tishim ogʻriyapti.$vocab$ where id = 483; -- B2/B2-008
update public.dictionary_entries set uzbek = $vocab$qoʻl (kaft)$vocab$, example_uzbek = $vocab$Qoʻlingizni yuving.$vocab$ where id = 484; -- B2/B2-009
update public.dictionary_entries set uzbek = $vocab$qoʻl (bilak)$vocab$, example_uzbek = $vocab$Qoʻlim kuchli.$vocab$ where id = 485; -- B2/B2-010
update public.dictionary_entries set uzbek = $vocab$barmoq$vocab$, example_uzbek = $vocab$U barmogʻiga uzuk taqadi.$vocab$ where id = 488; -- B2/B2-013
update public.dictionary_entries set uzbek = $vocab$tizza$vocab$, example_uzbek = $vocab$Yugurgandan keyin tizzalarim ogʻriyapti.$vocab$ where id = 489; -- B2/B2-014
update public.dictionary_entries set uzbek = $vocab$boʻyli (uzun boʻyli)$vocab$, example_uzbek = $vocab$U juda uzun boʻyli.$vocab$ where id = 381; -- B2/B2-015
update public.dictionary_entries set uzbek = $vocab$qisqa / past boʻyli$vocab$, example_uzbek = $vocab$Ukam past boʻyli.$vocab$ where id = 209; -- B2/B2-016
update public.dictionary_entries set uzbek = $vocab$eski / keksa$vocab$, example_uzbek = $vocab$Bobom keksa.$vocab$ where id = 213; -- B2/B2-018
update public.dictionary_entries set uzbek = $vocab$chiroyli$vocab$, example_uzbek = $vocab$Bogʻ bahorda chiroyli koʻrinadi.$vocab$ where id = 4; -- B2/B2-019
update public.dictionary_entries set uzbek = $vocab$koʻzoynak$vocab$, example_uzbek = $vocab$U koʻzoynak taqadi.$vocab$ where id = 491; -- B2/B2-023
update public.dictionary_entries set uzbek = $vocab$mehribon$vocab$, example_uzbek = $vocab$U hammaga doim mehribon.$vocab$ where id = 227; -- B2/B2-026
update public.dictionary_entries set uzbek = $vocab$jim / osoyishta$vocab$, example_uzbek = $vocab$Kutubxonada jim boʻling.$vocab$ where id = 234; -- B2/B2-029
update public.dictionary_entries set uzbek = $vocab$uyatchan$vocab$, example_uzbek = $vocab$Uyalmang, ovoz chiqarib gapiring.$vocab$ where id = 496; -- B2/B2-031
update public.dictionary_entries set uzbek = $vocab$halol$vocab$, example_uzbek = $vocab$Halol odam doim rost gapiradi.$vocab$ where id = 228; -- B2/B2-033
update public.dictionary_entries set uzbek = $vocab$xushmuomala$vocab$, example_uzbek = $vocab$Mehmonlaringizga doim xushmuomala boʻling.$vocab$ where id = 230; -- B2/B2-034
update public.dictionary_entries set uzbek = $vocab$erkak$vocab$, example_uzbek = $vocab$Oʻsha erkak maktabda ishlaydi.$vocab$ where id = 289; -- B2/B2-037
update public.dictionary_entries set uzbek = $vocab$ayol$vocab$, example_uzbek = $vocab$Ayol shifokor.$vocab$ where id = 290; -- B2/B2-038
update public.dictionary_entries set uzbek = $vocab$vaqt$vocab$, example_uzbek = $vocab$Vaqtimiz koʻp emas.$vocab$ where id = 259; -- B2/B2-040
update public.dictionary_entries set uzbek = $vocab$soat (vaqt birligi)$vocab$, example_uzbek = $vocab$Dars bir soat davom etadi.$vocab$ where id = 371; -- B2/B2-042
update public.dictionary_entries set uzbek = $vocab$ertaga$vocab$, example_uzbek = $vocab$Ertaga maktabda koʻrishamiz.$vocab$ where id = 245; -- B2/B2-046
update public.dictionary_entries set uzbek = $vocab$kecha$vocab$, example_uzbek = $vocab$Kecha film koʻrdik.$vocab$ where id = 246; -- B2/B2-047
update public.dictionary_entries set uzbek = $vocab$tez orada$vocab$, example_uzbek = $vocab$Kechki ovqat tez orada tayyor boʻladi.$vocab$ where id = 502; -- B2/B2-049
update public.dictionary_entries set uzbek = $vocab$tushdan keyin$vocab$, example_uzbek = $vocab$Bugun tushdan keyin uchrashuvimiz bor.$vocab$ where id = 253; -- B2/B2-051
update public.dictionary_entries set uzbek = $vocab$kechqurun$vocab$, example_uzbek = $vocab$U har kechqurun oʻqiydi.$vocab$ where id = 254; -- B2/B2-052
update public.dictionary_entries set uzbek = $vocab$tun$vocab$, example_uzbek = $vocab$Tunda yulduzlar yorqin.$vocab$ where id = 255; -- B2/B2-053
update public.dictionary_entries set uzbek = $vocab$hafta$vocab$, example_uzbek = $vocab$Kelasi hafta bizda imtihonlar bor.$vocab$ where id = 256; -- B2/B2-055
update public.dictionary_entries set uzbek = $vocab$oy$vocab$, example_uzbek = $vocab$Bu oy juda band oʻtdi.$vocab$ where id = 257; -- B2/B2-056
update public.dictionary_entries set uzbek = $vocab$yil$vocab$, example_uzbek = $vocab$Bu yil ingliz tilini oʻrganmoqchiman.$vocab$ where id = 258; -- B2/B2-057
update public.dictionary_entries set uzbek = $vocab$seshanba$vocab$, example_uzbek = $vocab$Biz seshanba kuni futbol oʻynaymiz.$vocab$ where id = 504; -- B2/B2-059
update public.dictionary_entries set uzbek = $vocab$yakshanba$vocab$, example_uzbek = $vocab$Oila yakshanba kuni yigʻiladi.$vocab$ where id = 509; -- B2/B2-064
update public.dictionary_entries set uzbek = $vocab$tugʻilgan kun$vocab$, example_uzbek = $vocab$Tugʻilgan kunim martda.$vocab$ where id = 511; -- B2/B2-066
update public.dictionary_entries set uzbek = $vocab$kalendar$vocab$, example_uzbek = $vocab$Iltimos, kalendarni tekshiring.$vocab$ where id = 512; -- B2/B2-067
update public.dictionary_entries set uzbek = $vocab$mikrotolqinli pech$vocab$, example_uzbek = $vocab$Shoʻrvani mikrotolqinli pechda isiting.$vocab$ where id = 515; -- B2/B2-070
update public.dictionary_entries set uzbek = $vocab$ventilyator$vocab$, example_uzbek = $vocab$Iltimos, ventilyatorni yoqing.$vocab$ where id = 518; -- B2/B2-073
update public.dictionary_entries set uzbek = $vocab$sovun$vocab$, example_uzbek = $vocab$Qoʻlingizni sovun bilan yuving.$vocab$ where id = 521; -- B2/B2-076
update public.dictionary_entries set uzbek = $vocab$tish choʻtkasi$vocab$, example_uzbek = $vocab$Tish choʻtkangizni har uch oyda almashtiring.$vocab$ where id = 523; -- B2/B2-078
update public.dictionary_entries set uzbek = $vocab$kosa$vocab$, example_uzbek = $vocab$U bir kosa shoʻrva ichdi.$vocab$ where id = 525; -- B2/B2-080
update public.dictionary_entries set uzbek = $vocab$pichoq$vocab$, example_uzbek = $vocab$Pichoqdan ehtiyot boʻling.$vocab$ where id = 528; -- B2/B2-083
update public.dictionary_entries set uzbek = $vocab$mahalla$vocab$, example_uzbek = $vocab$Mahallamiz juda sokin.$vocab$ where id = 314; -- B2/B2-084
update public.dictionary_entries set uzbek = $vocab$ijarachi$vocab$, example_uzbek = $vocab$Ijarachi har oy ijara pulini toʻlaydi.$vocab$ where id = 529; -- B2/B2-085
update public.dictionary_entries set uzbek = $vocab$garov puli$vocab$, example_uzbek = $vocab$Bir oylik garov puli toʻlaysiz.$vocab$ where id = 530; -- B2/B2-086
update public.dictionary_entries set uzbek = $vocab$koʻchib kelmoq$vocab$, example_uzbek = $vocab$Biz oʻtgan oy koʻchib kelganmiz.$vocab$ where id = 532; -- B2/B2-088
update public.dictionary_entries set uzbek = $vocab$kommunal toʻlovlar$vocab$, example_uzbek = $vocab$Kommunal toʻlovlar ijara ichida.$vocab$ where id = 533; -- B2/B2-089
update public.dictionary_entries set uzbek = $vocab$qoʻshmoq$vocab$, example_uzbek = $vocab$Shoʻrvaga ozgina tuz qoʻshing.$vocab$ where id = 538; -- B2/B2-094
update public.dictionary_entries set uzbek = $vocab$masalliqlar$vocab$, example_uzbek = $vocab$Pishirishdan oldin masalliqlarni oʻqing.$vocab$ where id = 540; -- B2/B2-096
update public.dictionary_entries set uzbek = $vocab$yopmoq$vocab$, example_uzbek = $vocab$Kafe soat oʻnlda yopiladi.$vocab$ where id = 188; -- B2/B2-098
update public.dictionary_entries set uzbek = $vocab$bepul$vocab$, example_uzbek = $vocab$Yakshanbalari parking bepul.$vocab$ where id = 390; -- B2/B2-099
update public.dictionary_entries set uzbek = $vocab$ziyofat$vocab$, example_uzbek = $vocab$Ular tugʻilgan kun ziyofati uyushtirdi.$vocab$ where id = 277; -- B2/B2-101
update public.dictionary_entries set uzbek = $vocab$faxrlangan$vocab$, example_uzbek = $vocab$Ota-onasi uning ustidan faxrlangan.$vocab$ where id = 116; -- B2/B2-102
update public.dictionary_entries set uzbek = $vocab$fan (maktab)$vocab$, example_uzbek = $vocab$Matematika mening sevimli fanim.$vocab$ where id = 324; -- B2/B2-103
update public.dictionary_entries set uzbek = $vocab$kitob oʻqish$vocab$, example_uzbek = $vocab$Oʻqish lugʻatingizni boyitadi.$vocab$ where id = 137; -- B2/B2-104
update public.dictionary_entries set uzbek = $vocab$shirinlik$vocab$, example_uzbek = $vocab$Shirinlik nima boʻladi?$vocab$ where id = 544; -- B2/B2-108
update public.dictionary_entries set uzbek = $vocab$salvetka$vocab$, example_uzbek = $vocab$Iltimos, salvetkalar olib keling.$vocab$ where id = 545; -- B2/B2-109
update public.dictionary_entries set uzbek = $vocab$kasalxona$vocab$, example_uzbek = $vocab$Onam kasalxonada ishlaydi.$vocab$ where id = 126; -- B3/B3-001
update public.dictionary_entries set uzbek = $vocab$restoran$vocab$, example_uzbek = $vocab$Biz restoranda kechki ovqat yedik.$vocab$ where id = 40; -- B3/B3-002
update public.dictionary_entries set uzbek = $vocab$kutubxona$vocab$, example_uzbek = $vocab$Men kutubxonada oʻqiyman.$vocab$ where id = 327; -- B3/B3-003
update public.dictionary_entries set uzbek = $vocab$bank$vocab$, example_uzbek = $vocab$Bank soat toʻqqizda ochiladi.$vocab$ where id = 546; -- B3/B3-004
update public.dictionary_entries set uzbek = $vocab$ofis$vocab$, example_uzbek = $vocab$Uning ofisi shahar markazida.$vocab$ where id = 76; -- B3/B3-008
update public.dictionary_entries set uzbek = $vocab$bino$vocab$, example_uzbek = $vocab$Oʻsha bino juda eski.$vocab$ where id = 550; -- B3/B3-009
update public.dictionary_entries set uzbek = $vocab$bekat/stansiya$vocab$, example_uzbek = $vocab$Poyezd bekatga keladi.$vocab$ where id = 308; -- B3/B3-011
update public.dictionary_entries set uzbek = $vocab$bogʻ (shahar)$vocab$, example_uzbek = $vocab$Bolalar bogʻda oʻynaydi.$vocab$ where id = 552; -- B3/B3-012
update public.dictionary_entries set uzbek = $vocab$oʻyin maydonchasi$vocab$, example_uzbek = $vocab$Bolalar oʻyin maydonchasidas.$vocab$ where id = 553; -- B3/B3-013
update public.dictionary_entries set uzbek = $vocab$koʻcha$vocab$, example_uzbek = $vocab$Bizning koʻchamiz juda sokin.$vocab$ where id = 60; -- B3/B3-014
update public.dictionary_entries set uzbek = $vocab$yoʻl$vocab$, example_uzbek = $vocab$Qishloqqa boradigan yoʻl uzun.$vocab$ where id = 59; -- B3/B3-015
update public.dictionary_entries set uzbek = $vocab$koʻprik$vocab$, example_uzbek = $vocab$Koʻprik daryoni kesib oʻtadi.$vocab$ where id = 309; -- B3/B3-016
update public.dictionary_entries set uzbek = $vocab$burchak$vocab$, example_uzbek = $vocab$Doʻkon burchakda.$vocab$ where id = 554; -- B3/B3-017
update public.dictionary_entries set uzbek = $vocab$orasida$vocab$, example_uzbek = $vocab$Bank maktab va bogʻ orasida.$vocab$ where id = 555; -- B3/B3-018
update public.dictionary_entries set uzbek = $vocab$oʻng$vocab$, example_uzbek = $vocab$Bank oʻngda.$vocab$ where id = 559; -- B3/B3-022
update public.dictionary_entries set uzbek = $vocab$toʻgʻri$vocab$, example_uzbek = $vocab$Ikki daqiqa toʻgʻri yuring.$vocab$ where id = 560; -- B3/B3-023
update public.dictionary_entries set uzbek = $vocab$xarita$vocab$, example_uzbek = $vocab$Iltimos, xaritani oching.$vocab$ where id = 71; -- B3/B3-024
update public.dictionary_entries set uzbek = $vocab$qishloq$vocab$, example_uzbek = $vocab$Qishlogʻim togʻlarda.$vocab$ where id = 58; -- B3/B3-027
update public.dictionary_entries set uzbek = $vocab$maydon$vocab$, example_uzbek = $vocab$Maydon odamlarga toʻla.$vocab$ where id = 562; -- B3/B3-028
update public.dictionary_entries set uzbek = $vocab$bozor$vocab$, example_uzbek = $vocab$Biz bozordan meva sotib olamiz.$vocab$ where id = 267; -- B3/B3-029
update public.dictionary_entries set uzbek = $vocab$transport harakati$vocab$, example_uzbek = $vocab$Ertalab transport harakati juda koʻp.$vocab$ where id = 307; -- B3/B3-030
update public.dictionary_entries set uzbek = $vocab$olomon$vocab$, example_uzbek = $vocab$Katta olomon oʻyinni tomosha qildi.$vocab$ where id = 566; -- B3/B3-034
update public.dictionary_entries set uzbek = $vocab$pul$vocab$, example_uzbek = $vocab$Pul baxt sotib ola olmaydi.$vocab$ where id = 264; -- B3/B3-036
update public.dictionary_entries set uzbek = $vocab$toʻlamoq$vocab$, example_uzbek = $vocab$Men har oy ijara pulini toʻlaydim.$vocab$ where id = 182; -- B3/B3-037
update public.dictionary_entries set uzbek = $vocab$naqd pul$vocab$, example_uzbek = $vocab$Naqd pulmi yoki kartami toʻlaysiz?$vocab$ where id = 568; -- B3/B3-038
update public.dictionary_entries set uzbek = $vocab$karta$vocab$, example_uzbek = $vocab$Karta bilan toʻlasam boʻladimi?$vocab$ where id = 569; -- B3/B3-039
update public.dictionary_entries set uzbek = $vocab$sotib olmoq$vocab$, example_uzbek = $vocab$Biz har kuni non sotib olamiz.$vocab$ where id = 180; -- B3/B3-041
update public.dictionary_entries set uzbek = $vocab$sotmoq$vocab$, example_uzbek = $vocab$Ular bu yerda yangi meva sotadilar.$vocab$ where id = 181; -- B3/B3-042
update public.dictionary_entries set uzbek = $vocab$chek$vocab$, example_uzbek = $vocab$Iltimos, chekni saqlang.$vocab$ where id = 571; -- B3/B3-043
update public.dictionary_entries set uzbek = $vocab$savdo / chegirma$vocab$, example_uzbek = $vocab$Doʻkonda katta savdo boʻlmoqda.$vocab$ where id = 573; -- B3/B3-045
update public.dictionary_entries set uzbek = $vocab$arzon$vocab$, example_uzbek = $vocab$Bu bozor arzon.$vocab$ where id = 222; -- B3/B3-046
update public.dictionary_entries set uzbek = $vocab$qimmat$vocab$, example_uzbek = $vocab$Mashinalar qimmat.$vocab$ where id = 221; -- B3/B3-047
update public.dictionary_entries set uzbek = $vocab$narx$vocab$, example_uzbek = $vocab$Narxi qancha?$vocab$ where id = 265; -- B3/B3-048
update public.dictionary_entries set uzbek = $vocab$sarflamoq$vocab$, example_uzbek = $vocab$Men kahvaga juda koʻp pul sarflayman.$vocab$ where id = 363; -- B3/B3-050
update public.dictionary_entries set uzbek = $vocab$kambagʻal$vocab$, example_uzbek = $vocab$Oila juda kambagʻal edi.$vocab$ where id = 576; -- B3/B3-052
update public.dictionary_entries set uzbek = $vocab$doʻkon$vocab$, example_uzbek = $vocab$Bu doʻkon arzon poyabzal sotadi.$vocab$ where id = 266; -- B3/B3-053
update public.dictionary_entries set uzbek = $vocab$doʻkon$vocab$, example_uzbek = $vocab$Doʻkon soat sakkizda yopiladi.$vocab$ where id = 577; -- B3/B3-054
update public.dictionary_entries set uzbek = $vocab$xarid qilish$vocab$, example_uzbek = $vocab$Men shanba kunlari xarid qilishni yaxshi koʻraman.$vocab$ where id = 582; -- B3/B3-059
update public.dictionary_entries set uzbek = $vocab$paket / sumka$vocab$, example_uzbek = $vocab$Iltimos, paket bera olasizmi?$vocab$ where id = 583; -- B3/B3-060
update public.dictionary_entries set uzbek = $vocab$onlayn$vocab$, example_uzbek = $vocab$Men koʻpincha onlayn xarid qilaman.$vocab$ where id = 585; -- B3/B3-062
update public.dictionary_entries set uzbek = $vocab$veb-sayt$vocab$, example_uzbek = $vocab$Doʻkonning veb-sayti bor.$vocab$ where id = 89; -- B3/B3-063
update public.dictionary_entries set uzbek = $vocab$mehnatkash$vocab$, example_uzbek = $vocab$Oʻzbek xalqi mehnatkash.$vocab$ where id = 588; -- B3/B3-066
update public.dictionary_entries set uzbek = $vocab$oʻgʻil bola$vocab$, example_uzbek = $vocab$Oʻgʻil bola futbol oʻynayapti.$vocab$ where id = 294; -- B3/B3-067
update public.dictionary_entries set uzbek = $vocab$qiz bola$vocab$, example_uzbek = $vocab$Qiz bola kitob oʻqiyapti.$vocab$ where id = 295; -- B3/B3-068
update public.dictionary_entries set uzbek = $vocab$odamlar$vocab$, example_uzbek = $vocab$Bu yerda koʻp odamlar ishlaydi.$vocab$ where id = 288; -- B3/B3-069
update public.dictionary_entries set uzbek = $vocab$mehmon$vocab$, example_uzbek = $vocab$Bugun bizda mehmonlar bor.$vocab$ where id = 278; -- B3/B3-074
update public.dictionary_entries set uzbek = $vocab$avlod$vocab$, example_uzbek = $vocab$Yosh avlod tez oʻrganadi.$vocab$ where id = 593; -- B3/B3-075
update public.dictionary_entries set uzbek = $vocab$sogʻlom$vocab$, example_uzbek = $vocab$Sogʻlom ovqat yeng.$vocab$ where id = 595; -- B4/B4-003
update public.dictionary_entries set uzbek = $vocab$isitma$vocab$, example_uzbek = $vocab$Bolada isitma bor.$vocab$ where id = 129; -- B4/B4-004
update public.dictionary_entries set uzbek = $vocab$sovuq$vocab$, example_uzbek = $vocab$Bugun havo sovuq.$vocab$ where id = 224; -- B4/B4-005
update public.dictionary_entries set uzbek = $vocab$yoʻtal$vocab$, example_uzbek = $vocab$Uning yoʻtali kuchli.$vocab$ where id = 596; -- B4/B4-006
update public.dictionary_entries set uzbek = $vocab$bosh ogʻrigʻi$vocab$, example_uzbek = $vocab$Boshim ogʻriyapti.$vocab$ where id = 130; -- B4/B4-007
update public.dictionary_entries set uzbek = $vocab$ogʻriq$vocab$, example_uzbek = $vocab$Oyogʻimda ogʻriq sezaman.$vocab$ where id = 128; -- B4/B4-008
update public.dictionary_entries set uzbek = $vocab$ogʻrimoq$vocab$, example_uzbek = $vocab$Tishim ogʻriyapti.$vocab$ where id = 597; -- B4/B4-009
update public.dictionary_entries set uzbek = $vocab$kasallik$vocab$, example_uzbek = $vocab$Kasallik har doim jiddiy boʻlmaydi.$vocab$ where id = 598; -- B4/B4-010
update public.dictionary_entries set uzbek = $vocab$dori$vocab$, example_uzbek = $vocab$Doringizni vaqtida iching.$vocab$ where id = 127; -- B4/B4-013
update public.dictionary_entries set uzbek = $vocab$tez yordam$vocab$, example_uzbek = $vocab$Tez yordam chaqiring, tez!$vocab$ where id = 651; -- B4/B4-016
update public.dictionary_entries set uzbek = $vocab$favqulodda holat$vocab$, example_uzbek = $vocab$Favqulodda holatda 105 ga qoʻngʻiroq qiling.$vocab$ where id = 652; -- B4/B4-017
update public.dictionary_entries set uzbek = $vocab$shifokor$vocab$, example_uzbek = $vocab$Shifokor juda mehribon.$vocab$ where id = 124; -- B4/B4-021
update public.dictionary_entries set uzbek = $vocab$hamshira$vocab$, example_uzbek = $vocab$Hamshira bemorga yordam berdi.$vocab$ where id = 125; -- B4/B4-022
update public.dictionary_entries set uzbek = $vocab$mashq qilmoq$vocab$, example_uzbek = $vocab$Har ertalab mashq qiling.$vocab$ where id = 131; -- B4/B4-026
update public.dictionary_entries set uzbek = $vocab$parhez$vocab$, example_uzbek = $vocab$Sogʻlom parhez sabzavotlarni oʻz ichiga oladi.$vocab$ where id = 659; -- B4/B4-027
update public.dictionary_entries set uzbek = $vocab$baquvvat$vocab$, example_uzbek = $vocab$U fit boʻlib turish uchun sportzalga boradi.$vocab$ where id = 660; -- B4/B4-028
update public.dictionary_entries set uzbek = $vocab$maktab$vocab$, example_uzbek = $vocab$Bolalar maktabga yettida boradilar.$vocab$ where id = 143; -- B4/B4-032
update public.dictionary_entries set uzbek = $vocab$oʻqituvchi$vocab$, example_uzbek = $vocab$Oʻqituvchimiz juda sabrli.$vocab$ where id = 3; -- B4/B4-033
update public.dictionary_entries set uzbek = $vocab$sinfxona$vocab$, example_uzbek = $vocab$Sinfxona katta.$vocab$ where id = 316; -- B4/B4-034
update public.dictionary_entries set uzbek = $vocab$dars$vocab$, example_uzbek = $vocab$Ingliz tili darsi hozir boshlanadi.$vocab$ where id = 146; -- B4/B4-036
update public.dictionary_entries set uzbek = $vocab$uy vazifasi$vocab$, example_uzbek = $vocab$Men har kechqurun uy vazifasini qilaman.$vocab$ where id = 147; -- B4/B4-037
update public.dictionary_entries set uzbek = $vocab$talaba / oʻquvchi$vocab$, example_uzbek = $vocab$Opam talaba.$vocab$ where id = 144; -- B4/B4-038
update public.dictionary_entries set uzbek = $vocab$qalam$vocab$, example_uzbek = $vocab$Qalonda chizing.$vocab$ where id = 321; -- B4/B4-039
update public.dictionary_entries set uzbek = $vocab$ruchka$vocab$, example_uzbek = $vocab$Bu ruchka bilan imzo cheking.$vocab$ where id = 320; -- B4/B4-040
update public.dictionary_entries set uzbek = $vocab$kitob$vocab$, example_uzbek = $vocab$Bu kitob qiziqarli.$vocab$ where id = 322; -- B4/B4-041
update public.dictionary_entries set uzbek = $vocab$daftar$vocab$, example_uzbek = $vocab$Buni daftaringizga yozing.$vocab$ where id = 319; -- B4/B4-042
update public.dictionary_entries set uzbek = $vocab$sahifa$vocab$, example_uzbek = $vocab$Oʻninchi sahifani oching.$vocab$ where id = 323; -- B4/B4-043
update public.dictionary_entries set uzbek = $vocab$sindirmoq$vocab$, example_uzbek = $vocab$Oynani sindirmang.$vocab$ where id = 345; -- B4/B4-044
update public.dictionary_entries set uzbek = $vocab$oʻqimoq (oʻrganish)$vocab$, example_uzbek = $vocab$Men har kuni ingliz tilini oʻrganaman.$vocab$ where id = 154; -- B4/B4-045
update public.dictionary_entries set uzbek = $vocab$oʻrganmoq$vocab$, example_uzbek = $vocab$Biz har darsda yangi soʻzlar oʻrganamiz.$vocab$ where id = 152; -- B4/B4-046
update public.dictionary_entries set uzbek = $vocab$oʻqitmoq$vocab$, example_uzbek = $vocab$U matematika oʻqitadi.$vocab$ where id = 153; -- B4/B4-047
update public.dictionary_entries set uzbek = $vocab$mashq qilmoq$vocab$, example_uzbek = $vocab$Har kuni gapirishni mashq qiling.$vocab$ where id = 9; -- B4/B4-048
update public.dictionary_entries set uzbek = $vocab$savol$vocab$, example_uzbek = $vocab$Savol bering.$vocab$ where id = 150; -- B4/B4-049
update public.dictionary_entries set uzbek = $vocab$javob$vocab$, example_uzbek = $vocab$Men javobni bilaman.$vocab$ where id = 151; -- B4/B4-050
update public.dictionary_entries set uzbek = $vocab$bilim$vocab$, example_uzbek = $vocab$Bilim kuch.$vocab$ where id = 149; -- B4/B4-051
update public.dictionary_entries set uzbek = $vocab$koʻnikma$vocab$, example_uzbek = $vocab$Gapirish muhim koʻnikma.$vocab$ where id = 665; -- B4/B4-052
update public.dictionary_entries set uzbek = $vocab$yozmoq$vocab$, example_uzbek = $vocab$Ismingizni bu yerga yozing.$vocab$ where id = 366; -- B4/B4-053
update public.dictionary_entries set uzbek = $vocab$matematika$vocab$, example_uzbek = $vocab$Men matematikani yaxshi koʻraman.$vocab$ where id = 666; -- B4/B4-054
update public.dictionary_entries set uzbek = $vocab$imtihon$vocab$, example_uzbek = $vocab$Imtihon dushanba boʻladi.$vocab$ where id = 148; -- B4/B4-057
update public.dictionary_entries set uzbek = $vocab$test / sinov$vocab$, example_uzbek = $vocab$Bugun bizda matematika testi bor.$vocab$ where id = 326; -- B4/B4-058
update public.dictionary_entries set uzbek = $vocab$baho$vocab$, example_uzbek = $vocab$Men yaxshi baho oldim.$vocab$ where id = 325; -- B4/B4-059
update public.dictionary_entries set uzbek = $vocab$oʻtmoq (imtihon)$vocab$, example_uzbek = $vocab$Men imtihondan oʻtdim.$vocab$ where id = 670; -- B4/B4-061
update public.dictionary_entries set uzbek = $vocab$muvaffaqiyatsizlikka uchramoq$vocab$, example_uzbek = $vocab$Muvaffaqiyatsizlikka uchrashdan qoʻrqmang.$vocab$ where id = 671; -- B4/B4-062
update public.dictionary_entries set uzbek = $vocab$natija$vocab$, example_uzbek = $vocab$Natijalar tayyor.$vocab$ where id = 373; -- B4/B4-063
update public.dictionary_entries set uzbek = $vocab$universitet$vocab$, example_uzbek = $vocab$Akam universitetda oʻqiydi.$vocab$ where id = 747; -- B4/B4-064
update public.dictionary_entries set uzbek = $vocab$maʼruza$vocab$, example_uzbek = $vocab$Maʼruza soat oʻnlda boshlanadi.$vocab$ where id = 753; -- B4/B4-066
update public.dictionary_entries set uzbek = $vocab$xursand$vocab$, example_uzbek = $vocab$U bugun xursand.$vocab$ where id = 110; -- B5/B5-001
update public.dictionary_entries set uzbek = $vocab$xafa$vocab$, example_uzbek = $vocab$Yangilikdan xafa boʻldi.$vocab$ where id = 111; -- B5/B5-002
update public.dictionary_entries set uzbek = $vocab$jahli chiqqan$vocab$, example_uzbek = $vocab$Mendan jahlingiz chiqmasin.$vocab$ where id = 112; -- B5/B5-003
update public.dictionary_entries set uzbek = $vocab$qoʻrqgan$vocab$, example_uzbek = $vocab$Bola itlardan qoʻrqadi.$vocab$ where id = 113; -- B5/B5-004
update public.dictionary_entries set uzbek = $vocab$xavotirlangan$vocab$, example_uzbek = $vocab$Onam menga xavotirda.$vocab$ where id = 119; -- B5/B5-005
update public.dictionary_entries set uzbek = $vocab$hayron qolgan$vocab$, example_uzbek = $vocab$Yangilikdan hayron qoldim.$vocab$ where id = 118; -- B5/B5-006
update public.dictionary_entries set uzbek = $vocab$hayajonlangan$vocab$, example_uzbek = $vocab$Bolalar sayohatdan hayajonlangan.$vocab$ where id = 114; -- B5/B5-007
update public.dictionary_entries set uzbek = $vocab$tinch$vocab$, example_uzbek = $vocab$Test davomida tinch boʻling.$vocab$ where id = 120; -- B5/B5-008
update public.dictionary_entries set uzbek = $vocab$asabiy$vocab$, example_uzbek = $vocab$Imtihondan oldin asabiy edim.$vocab$ where id = 115; -- B5/B5-009
update public.dictionary_entries set uzbek = $vocab$yigʻlamoq$vocab$, example_uzbek = $vocab$Chaqaloq yigʻlayapti.$vocab$ where id = 674; -- B5/B5-010
update public.dictionary_entries set uzbek = $vocab$yomon koʻrmoq$vocab$, example_uzbek = $vocab$Men sovuq havoni yomon koʻraman.$vocab$ where id = 676; -- B5/B5-012
update public.dictionary_entries set uzbek = $vocab$umid qilmoq$vocab$, example_uzbek = $vocab$Umid qilaman tez orada tuzalasiz.$vocab$ where id = 122; -- B5/B5-013
update public.dictionary_entries set uzbek = $vocab$yolgʻiz$vocab$, example_uzbek = $vocab$Keksalar koʻpincha yolgʻiz his qiladilar.$vocab$ where id = 677; -- B5/B5-014
update public.dictionary_entries set uzbek = $vocab$zerikkan$vocab$, example_uzbek = $vocab$Bu oʻyindan zerikdim.$vocab$ where id = 678; -- B5/B5-015
update public.dictionary_entries set uzbek = $vocab$his qilmoq$vocab$, example_uzbek = $vocab$Men bugun xursand his qilaman.$vocab$ where id = 348; -- B5/B5-016
update public.dictionary_entries set uzbek = $vocab$his-tuygʻu$vocab$, example_uzbek = $vocab$Uning bundan yaxshi his-tuygʻulari bor.$vocab$ where id = 679; -- B5/B5-017
update public.dictionary_entries set uzbek = $vocab$fikr$vocab$, example_uzbek = $vocab$Mening fikrimcha, u toʻgʻri.$vocab$ where id = 681; -- B5/B5-019
update public.dictionary_entries set uzbek = $vocab$rozi boʻlmoq$vocab$, example_uzbek = $vocab$Men siz bilan rozi boʻlaman.$vocab$ where id = 682; -- B5/B5-020
update public.dictionary_entries set uzbek = $vocab$rozi boʻlmaslik$vocab$, example_uzbek = $vocab$Bu reja bilan rozi emasman.$vocab$ where id = 683; -- B5/B5-021
update public.dictionary_entries set uzbek = $vocab$ishonch bilan / albatta$vocab$, example_uzbek = $vocab$Ishonchingiz komilmi?$vocab$ where id = 686; -- B5/B5-024
update public.dictionary_entries set uzbek = $vocab$oʻylamoq$vocab$, example_uzbek = $vocab$Menimcha, u toʻgʻri.$vocab$ where id = 201; -- B5/B5-027
update public.dictionary_entries set uzbek = $vocab$tushunmoq$vocab$, example_uzbek = $vocab$Men sizni tushunaman.$vocab$ where id = 8; -- B5/B5-028
update public.dictionary_entries set uzbek = $vocab$bilmoq / tanimoq$vocab$, example_uzbek = $vocab$Javobni bilasizmi?$vocab$ where id = 202; -- B5/B5-029
update public.dictionary_entries set uzbek = $vocab$aqlli$vocab$, example_uzbek = $vocab$Ukam juda aqlli.$vocab$ where id = 226; -- B5/B5-032
update public.dictionary_entries set uzbek = $vocab$gʻoya / fikr$vocab$, example_uzbek = $vocab$Bu zoʻr gʻoya.$vocab$ where id = 282; -- B5/B5-033
update public.dictionary_entries set uzbek = $vocab$muammo$vocab$, example_uzbek = $vocab$Muammo emas, oling.$vocab$ where id = 280; -- B5/B5-034
update public.dictionary_entries set uzbek = $vocab$yechim$vocab$, example_uzbek = $vocab$Biz yechim topdik.$vocab$ where id = 281; -- B5/B5-035
update public.dictionary_entries set uzbek = $vocab$qaror qilmoq$vocab$, example_uzbek = $vocab$Biz uyda qolishga qaror qildik.$vocab$ where id = 198; -- B5/B5-036
update public.dictionary_entries set uzbek = $vocab$tanlamoq$vocab$, example_uzbek = $vocab$Sevimli rangingizni tanlang.$vocab$ where id = 197; -- B5/B5-037
update public.dictionary_entries set uzbek = $vocab$harakat qilmoq$vocab$, example_uzbek = $vocab$Iltimos, yana bir bor harakat qiling.$vocab$ where id = 196; -- B5/B5-038
update public.dictionary_entries set uzbek = $vocab$sabab$vocab$, example_uzbek = $vocab$Kechikishning sababi nima?$vocab$ where id = 372; -- B5/B5-040
update public.dictionary_entries set uzbek = $vocab$qiziquvchan$vocab$, example_uzbek = $vocab$Bolalar tabiiy qiziquvchan boʻladilar.$vocab$ where id = 694; -- B5/B5-043
update public.dictionary_entries set uzbek = $vocab$internet$vocab$, example_uzbek = $vocab$Men internetda yangiliklar oʻqiyman.$vocab$ where id = 83; -- B5/B5-047
update public.dictionary_entries set uzbek = $vocab$arava (savat)$vocab$, example_uzbek = $vocab$Uni savatga qoʻshing.$vocab$ where id = 699; -- B5/B5-049
update public.dictionary_entries set uzbek = $vocab$svetofor$vocab$, example_uzbek = $vocab$Svetoforda toʻxtang.$vocab$ where id = 703; -- B5/B5-053
update public.dictionary_entries set uzbek = $vocab$ukol / inʼyeksiya$vocab$, example_uzbek = $vocab$Hamshira unga ukol qildi.$vocab$ where id = 754; -- B5/B5-056
update public.dictionary_entries set uzbek = $vocab$ogʻriq qoldiruvchi dori$vocab$, example_uzbek = $vocab$Bosh ogʻrigʻi uchun ogʻriq qoldiruvchi dori iching.$vocab$ where id = 707; -- B5/B5-058
update public.dictionary_entries set uzbek = $vocab$mashgʻulot (sport)$vocab$, example_uzbek = $vocab$Bu qiyin mashgʻulot edi.$vocab$ where id = 709; -- B5/B5-060
update public.dictionary_entries set uzbek = $vocab$arzimoq$vocab$, example_uzbek = $vocab$Bu kitob oʻqishga arziydi.$vocab$ where id = 711; -- B5/B5-062
update public.dictionary_entries set uzbek = $vocab$kitob doʻkoni$vocab$, example_uzbek = $vocab$Kitob doʻkoni bank yonida.$vocab$ where id = 713; -- B5/B5-064
update public.dictionary_entries set uzbek = $vocab$hamyon$vocab$, example_uzbek = $vocab$Hamyonimni yoʻqotdim.$vocab$ where id = 714; -- B5/B5-065
update public.dictionary_entries set uzbek = $vocab$tanga$vocab$, example_uzbek = $vocab$Tanga yoki qogʻoz pul bilan toʻlaysiz?$vocab$ where id = 715; -- B5/B5-066
update public.dictionary_entries set uzbek = $vocab$kredit karta$vocab$, example_uzbek = $vocab$Men kredit karta bilan toʻladim.$vocab$ where id = 716; -- B5/B5-067
update public.dictionary_entries set uzbek = $vocab$chosmoq$vocab$, example_uzbek = $vocab$Choskanda ogʻzingizni yoping.$vocab$ where id = 717; -- B5/B5-068
update public.dictionary_entries set uzbek = $vocab$jarohat$vocab$, example_uzbek = $vocab$Uning oyogʻida jarohat bor edi.$vocab$ where id = 719; -- B5/B5-070
update public.dictionary_entries set uzbek = $vocab$bormoq$vocab$, example_uzbek = $vocab$Biz maktabga avtobusda boramiz.$vocab$ where id = 340; -- B6/B6-001
update public.dictionary_entries set uzbek = $vocab$kelmoq$vocab$, example_uzbek = $vocab$Iltimos, bu yerga keling.$vocab$ where id = 342; -- B6/B6-002
update public.dictionary_entries set uzbek = $vocab$olmoq$vocab$, example_uzbek = $vocab$Yoningizda soyabon oling.$vocab$ where id = 184; -- B6/B6-003
update public.dictionary_entries set uzbek = $vocab$bermoq$vocab$, example_uzbek = $vocab$Iltimos, menga kitobni bering.$vocab$ where id = 183; -- B6/B6-004
update public.dictionary_entries set uzbek = $vocab$yasamoq$vocab$, example_uzbek = $vocab$U oila uchun tortlar yasaydi.$vocab$ where id = 185; -- B6/B6-005
update public.dictionary_entries set uzbek = $vocab$qoʻymoq$vocab$, example_uzbek = $vocab$Qutini stol ustiga qoʻying.$vocab$ where id = 356; -- B6/B6-006
update public.dictionary_entries set uzbek = $vocab$turmoq$vocab$, example_uzbek = $vocab$U deraza oldida turadi.$vocab$ where id = 364; -- B6/B6-008
update public.dictionary_entries set uzbek = $vocab$ochmoq$vocab$, example_uzbek = $vocab$Iltimos, kitoblaringizni oching.$vocab$ where id = 187; -- B6/B6-009
update public.dictionary_entries set uzbek = $vocab$olib kelmoq$vocab$, example_uzbek = $vocab$Uy vazifangizni ertaga olib keling.$vocab$ where id = 344; -- B6/B6-010
update public.dictionary_entries set uzbek = $vocab$koʻrmoq$vocab$, example_uzbek = $vocab$Daraxtda qush koʻryapman.$vocab$ where id = 341; -- B6/B6-011
update public.dictionary_entries set uzbek = $vocab$aytmoq$vocab$, example_uzbek = $vocab$U sizga nima dedi?$vocab$ where id = 161; -- B6/B6-013
update public.dictionary_entries set uzbek = $vocab$aytib bermoq$vocab$, example_uzbek = $vocab$Menga ismingizni ayting.$vocab$ where id = 163; -- B6/B6-014
update public.dictionary_entries set uzbek = $vocab$soʻramoq$vocab$, example_uzbek = $vocab$Oʻqituvchingizga savol bering.$vocab$ where id = 164; -- B6/B6-015
update public.dictionary_entries set uzbek = $vocab$yemoq$vocab$, example_uzbek = $vocab$Biz nonushtani sakkizda yeymiz.$vocab$ where id = 174; -- B6/B6-016
update public.dictionary_entries set uzbek = $vocab$quti$vocab$, example_uzbek = $vocab$Quti ogʻir.$vocab$ where id = 726; -- B6/B6-022
update public.dictionary_entries set uzbek = $vocab$telefon$vocab$, example_uzbek = $vocab$Telefonim yangi.$vocab$ where id = 84; -- B6/B6-023
update public.dictionary_entries set uzbek = $vocab$ish$vocab$, example_uzbek = $vocab$Dodamning yaxshi ishi bor.$vocab$ where id = 74; -- B6/B6-024
update public.dictionary_entries set uzbek = $vocab$narsa$vocab$, example_uzbek = $vocab$Bu narsa nima?$vocab$ where id = 367; -- B6/B6-025
update public.dictionary_entries set uzbek = $vocab$kechirasiz$vocab$, example_uzbek = $vocab$Kechirasiz, men kechikdim.$vocab$ where id = 728; -- B6/B6-027
update public.dictionary_entries set uzbek = $vocab$kechiring$vocab$, example_uzbek = $vocab$Kechiring, bekat qayerda?$vocab$ where id = 729; -- B6/B6-028
update public.dictionary_entries set uzbek = $vocab$arzimaydi$vocab$, example_uzbek = $vocab$Arzimaydi, xohlagan vaqtda.$vocab$ where id = 730; -- B6/B6-029
update public.dictionary_entries set uzbek = $vocab$xayr / koʻrishguncha$vocab$, example_uzbek = $vocab$Xayr, ertaga koʻrishamiz.$vocab$ where id = 731; -- B6/B6-030
update public.dictionary_entries set uzbek = $vocab$xayrli tong$vocab$, example_uzbek = $vocab$Xayrli tong, sinf!$vocab$ where id = 732; -- B6/B6-031
update public.dictionary_entries set uzbek = $vocab$yaxshi uxlang$vocab$, example_uzbek = $vocab$Xayrli tun, yaxshi uxlang.$vocab$ where id = 733; -- B6/B6-032
update public.dictionary_entries set uzbek = $vocab$qachon$vocab$, example_uzbek = $vocab$Tugʻilgan kuningiz qachon?$vocab$ where id = 736; -- B6/B6-035
update public.dictionary_entries set uzbek = $vocab$kim$vocab$, example_uzbek = $vocab$Oʻqituvchingiz kim?$vocab$ where id = 738; -- B6/B6-037
update public.dictionary_entries set uzbek = $vocab$lekin$vocab$, example_uzbek = $vocab$Choy issiq, lekin yaxshi.$vocab$ where id = 742; -- B6/B6-041
update public.dictionary_entries set uzbek = $vocab$agar$vocab$, example_uzbek = $vocab$Yomgʻir yoqsa, uyda qolamiz.$vocab$ where id = 746; -- B6/B6-045

commit;
