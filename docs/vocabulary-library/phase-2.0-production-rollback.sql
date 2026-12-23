-- Phase 2.0 PRODUCTION rollback: restores every affected dictionary_entries row
-- to its pre-import values (snapshotted immediately before the import).
-- cefr/verification did not exist before C1: they roll back to their C1 defaults.
-- Generated 2026-12-07T08:38:29.394Z

begin;

update public.dictionary_entries set uzbek = $rb$oila$rb$, example_uzbek = $rb$Mening oilam Toshkentda yashaydi.$rb$, cefr = null, verification = 'needs_review' where id = 2; -- family
update public.dictionary_entries set uzbek = $rb$oʻqituvchi$rb$, example_uzbek = $rb$Bizning oʻqituvchimiz har bir darsni aniq tushuntiradi.$rb$, cefr = null, verification = 'needs_review' where id = 3; -- teacher
update public.dictionary_entries set uzbek = $rb$chiroyli$rb$, example_uzbek = $rb$Bahorda bogʻ chiroyli koʻrinadi.$rb$, cefr = null, verification = 'needs_review' where id = 4; -- beautiful
update public.dictionary_entries set uzbek = $rb$tushunmoq$rb$, example_uzbek = $rb$Siz bu soʻzni tushunasizmi?$rb$, cefr = null, verification = 'needs_review' where id = 8; -- understand
update public.dictionary_entries set uzbek = $rb$mashq qilmoq$rb$, example_uzbek = $rb$Siz har kuni gapirishni mashq qilishingiz kerak.$rb$, cefr = null, verification = 'needs_review' where id = 9; -- practice
update public.dictionary_entries set uzbek = $rb$ota$rb$, example_uzbek = $rb$Mening otam kasalxonada ishlaydi.$rb$, cefr = null, verification = 'needs_review' where id = 12; -- father
update public.dictionary_entries set uzbek = $rb$ona$rb$, example_uzbek = $rb$Onam har kuni kechqurun ovqat pishiradi.$rb$, cefr = null, verification = 'needs_review' where id = 13; -- mother
update public.dictionary_entries set uzbek = $rb$aka/uka$rb$, example_uzbek = $rb$Akam mendan katta.$rb$, cefr = null, verification = 'needs_review' where id = 14; -- brother
update public.dictionary_entries set uzbek = $rb$opa/singil$rb$, example_uzbek = $rb$Opam Samarqandda yashaydi.$rb$, cefr = null, verification = 'needs_review' where id = 15; -- sister
update public.dictionary_entries set uzbek = $rb$ota-ona$rb$, example_uzbek = $rb$Ota-onam mening taʼlimimni qoʻllab-quvvatlaydi.$rb$, cefr = null, verification = 'needs_review' where id = 16; -- parents
update public.dictionary_entries set uzbek = $rb$oʻgʻil$rb$, example_uzbek = $rb$Ularning oʻgʻli akademiyada oʻqiydi.$rb$, cefr = null, verification = 'needs_review' where id = 17; -- son
update public.dictionary_entries set uzbek = $rb$qiz$rb$, example_uzbek = $rb$Uning qizi juda isteʼdodli.$rb$, cefr = null, verification = 'needs_review' where id = 18; -- daughter
update public.dictionary_entries set uzbek = $rb$buvi$rb$, example_uzbek = $rb$Buvim ajoyib hikoyalar aytib beradi.$rb$, cefr = null, verification = 'needs_review' where id = 19; -- grandmother
update public.dictionary_entries set uzbek = $rb$bobo$rb$, example_uzbek = $rb$Bobom bu daraxtni ekkan.$rb$, cefr = null, verification = 'needs_review' where id = 20; -- grandfather
update public.dictionary_entries set uzbek = $rb$er$rb$, example_uzbek = $rb$Uning eri oʻqituvchi.$rb$, cefr = null, verification = 'needs_review' where id = 21; -- husband
update public.dictionary_entries set uzbek = $rb$xotin$rb$, example_uzbek = $rb$Uning xotini bankda ishlaydi.$rb$, cefr = null, verification = 'needs_review' where id = 22; -- wife
update public.dictionary_entries set uzbek = $rb$doʻst$rb$, example_uzbek = $rb$U mening eng yaqin doʻstim.$rb$, cefr = null, verification = 'needs_review' where id = 23; -- friend
update public.dictionary_entries set uzbek = $rb$qoʻshni$rb$, example_uzbek = $rb$Bizning qoʻshnimiz juda samimiy.$rb$, cefr = null, verification = 'needs_review' where id = 24; -- neighbor
update public.dictionary_entries set uzbek = $rb$qarindosh$rb$, example_uzbek = $rb$Toʻyga koʻplab qarindoshlar keldi.$rb$, cefr = null, verification = 'needs_review' where id = 25; -- relative
update public.dictionary_entries set uzbek = $rb$turmush qurish$rb$, example_uzbek = $rb$Ularning turmush qurishi yozda nishonlandi.$rb$, cefr = null, verification = 'needs_review' where id = 26; -- marriage
update public.dictionary_entries set uzbek = $rb$non$rb$, example_uzbek = $rb$Yangi non ajoyib hid beradi.$rb$, cefr = null, verification = 'needs_review' where id = 27; -- bread
update public.dictionary_entries set uzbek = $rb$suv$rb$, example_uzbek = $rb$Har kuni koʻproq suv iching.$rb$, cefr = null, verification = 'needs_review' where id = 28; -- water
update public.dictionary_entries set uzbek = $rb$sut$rb$, example_uzbek = $rb$Bolalar har kuni sut ichishlari kerak.$rb$, cefr = null, verification = 'needs_review' where id = 29; -- milk
update public.dictionary_entries set uzbek = $rb$guruch$rb$, example_uzbek = $rb$Guruch Oʻzbekistonda keng tarqalgan ovqat.$rb$, cefr = null, verification = 'needs_review' where id = 30; -- rice
update public.dictionary_entries set uzbek = $rb$goʻsht$rb$, example_uzbek = $rb$Bozordan yangi goʻsht sotib oldik.$rb$, cefr = null, verification = 'needs_review' where id = 31; -- meat
update public.dictionary_entries set uzbek = $rb$olma$rb$, example_uzbek = $rb$U qizil olma yedi.$rb$, cefr = null, verification = 'needs_review' where id = 34; -- apple
update public.dictionary_entries set uzbek = $rb$choy$rb$, example_uzbek = $rb$Har ovqatdan keyin choy ichamiz.$rb$, cefr = null, verification = 'needs_review' where id = 35; -- tea
update public.dictionary_entries set uzbek = $rb$shakar$rb$, example_uzbek = $rb$Juda koʻp shakar solmang.$rb$, cefr = null, verification = 'needs_review' where id = 36; -- sugar
update public.dictionary_entries set uzbek = $rb$tuz$rb$, example_uzbek = $rb$Bu shoʻrvaga koʻproq tuz kerak.$rb$, cefr = null, verification = 'needs_review' where id = 37; -- salt
update public.dictionary_entries set uzbek = $rb$tuxum$rb$, example_uzbek = $rb$U nonushta uchun ikkita tuxum qovurdi.$rb$, cefr = null, verification = 'needs_review' where id = 38; -- egg
update public.dictionary_entries set uzbek = $rb$shoʻrva$rb$, example_uzbek = $rb$Issiq shoʻrva qish uchun juda mos.$rb$, cefr = null, verification = 'needs_review' where id = 39; -- soup
update public.dictionary_entries set uzbek = $rb$restoran$rb$, example_uzbek = $rb$Biz yaxshi restoranda kechki ovqatlandik.$rb$, cefr = null, verification = 'needs_review' where id = 40; -- restaurant
update public.dictionary_entries set uzbek = $rb$oshxona$rb$, example_uzbek = $rb$Onam oshxonada ovqat pishirmoqda.$rb$, cefr = null, verification = 'needs_review' where id = 41; -- kitchen
update public.dictionary_entries set uzbek = $rb$mazali$rb$, example_uzbek = $rb$Bu tort mazali.$rb$, cefr = null, verification = 'needs_review' where id = 42; -- delicious
update public.dictionary_entries set uzbek = $rb$och$rb$, example_uzbek = $rb$Men hozir juda ochman.$rb$, cefr = null, verification = 'needs_review' where id = 43; -- hungry
update public.dictionary_entries set uzbek = $rb$chanqagan$rb$, example_uzbek = $rb$U yugurgandan keyin chanqagan edi.$rb$, cefr = null, verification = 'needs_review' where id = 44; -- thirsty
update public.dictionary_entries set uzbek = $rb$uy$rb$, example_uzbek = $rb$Ular yangi uy sotib olishdi.$rb$, cefr = null, verification = 'needs_review' where id = 45; -- house
update public.dictionary_entries set uzbek = $rb$xona$rb$, example_uzbek = $rb$Mening xonam kichik, lekin qulay.$rb$, cefr = null, verification = 'needs_review' where id = 46; -- room
update public.dictionary_entries set uzbek = $rb$eshik$rb$, example_uzbek = $rb$Iltimos, eshikni yoping.$rb$, cefr = null, verification = 'needs_review' where id = 47; -- door
update public.dictionary_entries set uzbek = $rb$deraza$rb$, example_uzbek = $rb$Toza havo uchun derazani oching.$rb$, cefr = null, verification = 'needs_review' where id = 48; -- window
update public.dictionary_entries set uzbek = $rb$stol$rb$, example_uzbek = $rb$Kitoblarni stol ustiga qoʻying.$rb$, cefr = null, verification = 'needs_review' where id = 49; -- table
update public.dictionary_entries set uzbek = $rb$stul$rb$, example_uzbek = $rb$Iltimos, shu stulga oʻtiring.$rb$, cefr = null, verification = 'needs_review' where id = 50; -- chair
update public.dictionary_entries set uzbek = $rb$krovat$rb$, example_uzbek = $rb$Bola krovatda uxlamoqda.$rb$, cefr = null, verification = 'needs_review' where id = 51; -- bed
update public.dictionary_entries set uzbek = $rb$bogʻ$rb$, example_uzbek = $rb$Bogʻda koʻp gullar bor.$rb$, cefr = null, verification = 'needs_review' where id = 53; -- garden
update public.dictionary_entries set uzbek = $rb$tom$rb$, example_uzbek = $rb$Qor tomni qoplab oldi.$rb$, cefr = null, verification = 'needs_review' where id = 54; -- roof
update public.dictionary_entries set uzbek = $rb$toza$rb$, example_uzbek = $rb$Xonangizni toza saqlang.$rb$, cefr = null, verification = 'needs_review' where id = 55; -- clean
update public.dictionary_entries set uzbek = $rb$shahar$rb$, example_uzbek = $rb$Toshkent katta shahar.$rb$, cefr = null, verification = 'needs_review' where id = 57; -- city
update public.dictionary_entries set uzbek = $rb$qishloq$rb$, example_uzbek = $rb$Buvi-bobom qishloqda yashashadi.$rb$, cefr = null, verification = 'needs_review' where id = 58; -- village
update public.dictionary_entries set uzbek = $rb$yoʻl$rb$, example_uzbek = $rb$Bu yoʻl shahar markaziga olib boradi.$rb$, cefr = null, verification = 'needs_review' where id = 59; -- road
update public.dictionary_entries set uzbek = $rb$koʻcha$rb$, example_uzbek = $rb$Bolalar koʻchada oʻynashardi.$rb$, cefr = null, verification = 'needs_review' where id = 60; -- street
update public.dictionary_entries set uzbek = $rb$xarita$rb$, example_uzbek = $rb$Yoʻlni topish uchun xaritaga qarang.$rb$, cefr = null, verification = 'needs_review' where id = 71; -- map
update public.dictionary_entries set uzbek = $rb$yurmoq$rb$, example_uzbek = $rb$Biz maktabga birga yuramiz.$rb$, cefr = null, verification = 'needs_review' where id = 73; -- walk
update public.dictionary_entries set uzbek = $rb$ish$rb$, example_uzbek = $rb$U yaxshi ish topdi.$rb$, cefr = null, verification = 'needs_review' where id = 74; -- job
update public.dictionary_entries set uzbek = $rb$ofis$rb$, example_uzbek = $rb$Otam ofisda ishlaydi.$rb$, cefr = null, verification = 'needs_review' where id = 76; -- office
update public.dictionary_entries set uzbek = $rb$internet$rb$, example_uzbek = $rb$Biz oʻqish uchun internetdan foydalanamiz.$rb$, cefr = null, verification = 'needs_review' where id = 83; -- internet
update public.dictionary_entries set uzbek = $rb$telefon$rb$, example_uzbek = $rb$Telefonimning batareyasi kam qoldi.$rb$, cefr = null, verification = 'needs_review' where id = 84; -- phone
update public.dictionary_entries set uzbek = $rb$veb-sayt$rb$, example_uzbek = $rb$Koʻproq maʼlumot uchun veb-saytimizga tashrif buyuring.$rb$, cefr = null, verification = 'needs_review' where id = 89; -- website
update public.dictionary_entries set uzbek = $rb$xursand$rb$, example_uzbek = $rb$U yangilikdan xursand boʻldi.$rb$, cefr = null, verification = 'needs_review' where id = 110; -- happy
update public.dictionary_entries set uzbek = $rb$xafa$rb$, example_uzbek = $rb$Yutqizgandan keyin u xafa koʻrindi.$rb$, cefr = null, verification = 'needs_review' where id = 111; -- sad
update public.dictionary_entries set uzbek = $rb$jahli chiqqan$rb$, example_uzbek = $rb$U kechikish uchun jahli chiqqan edi.$rb$, cefr = null, verification = 'needs_review' where id = 112; -- angry
update public.dictionary_entries set uzbek = $rb$qoʻrqqan$rb$, example_uzbek = $rb$Bola qorongʻulikdan qoʻrqqan edi.$rb$, cefr = null, verification = 'needs_review' where id = 113; -- afraid
update public.dictionary_entries set uzbek = $rb$hayajonlangan$rb$, example_uzbek = $rb$Biz sayohatdan hayajonlanganmiz.$rb$, cefr = null, verification = 'needs_review' where id = 114; -- excited
update public.dictionary_entries set uzbek = $rb$asabiylashgan$rb$, example_uzbek = $rb$U imtihondan oldin asabiylashgan edi.$rb$, cefr = null, verification = 'needs_review' where id = 115; -- nervous
update public.dictionary_entries set uzbek = $rb$faxrlangan$rb$, example_uzbek = $rb$Ota-onasi undan faxrlanishdi.$rb$, cefr = null, verification = 'needs_review' where id = 116; -- proud
update public.dictionary_entries set uzbek = $rb$charchagan$rb$, example_uzbek = $rb$Uzoq kundan keyin men charchaganman.$rb$, cefr = null, verification = 'needs_review' where id = 117; -- tired
update public.dictionary_entries set uzbek = $rb$hayron qolgan$rb$, example_uzbek = $rb$Biz sovgʻadan hayron qolganmiz.$rb$, cefr = null, verification = 'needs_review' where id = 118; -- surprised
update public.dictionary_entries set uzbek = $rb$xavotirlangan$rb$, example_uzbek = $rb$U imtihon natijalari haqida xavotirlangan edi.$rb$, cefr = null, verification = 'needs_review' where id = 119; -- worried
update public.dictionary_entries set uzbek = $rb$tinch$rb$, example_uzbek = $rb$Test paytida tinch boʻling.$rb$, cefr = null, verification = 'needs_review' where id = 120; -- calm
update public.dictionary_entries set uzbek = $rb$sevmoq$rb$, example_uzbek = $rb$U oilasini juda yaxshi koʻradi.$rb$, cefr = null, verification = 'needs_review' where id = 121; -- love
update public.dictionary_entries set uzbek = $rb$umid qilmoq$rb$, example_uzbek = $rb$Sizni tez orada koʻrishni umid qilamiz.$rb$, cefr = null, verification = 'needs_review' where id = 122; -- hope
update public.dictionary_entries set uzbek = $rb$salomatlik$rb$, example_uzbek = $rb$Salomatlik puldan muhimroq.$rb$, cefr = null, verification = 'needs_review' where id = 123; -- health
update public.dictionary_entries set uzbek = $rb$shifokor$rb$, example_uzbek = $rb$Shifokor bemorni koʻrikdan oʻtkazdi.$rb$, cefr = null, verification = 'needs_review' where id = 124; -- doctor
update public.dictionary_entries set uzbek = $rb$hamshira$rb$, example_uzbek = $rb$Hamshira uning qon bosimini tekshirdi.$rb$, cefr = null, verification = 'needs_review' where id = 125; -- nurse
update public.dictionary_entries set uzbek = $rb$kasalxona$rb$, example_uzbek = $rb$U shahar kasalxonasida ishlaydi.$rb$, cefr = null, verification = 'needs_review' where id = 126; -- hospital
update public.dictionary_entries set uzbek = $rb$dori$rb$, example_uzbek = $rb$Bu dorini ovqatdan keyin iching.$rb$, cefr = null, verification = 'needs_review' where id = 127; -- medicine
update public.dictionary_entries set uzbek = $rb$ogʻriq$rb$, example_uzbek = $rb$Uning oyogʻida ogʻriq bor edi.$rb$, cefr = null, verification = 'needs_review' where id = 128; -- pain
update public.dictionary_entries set uzbek = $rb$isitma$rb$, example_uzbek = $rb$Bolada yuqori isitma bor.$rb$, cefr = null, verification = 'needs_review' where id = 129; -- fever
update public.dictionary_entries set uzbek = $rb$bosh ogʻrigʻi$rb$, example_uzbek = $rb$Bugun mening bosh ogʻrigʻim bor.$rb$, cefr = null, verification = 'needs_review' where id = 130; -- headache
update public.dictionary_entries set uzbek = $rb$mashq qilmoq$rb$, example_uzbek = $rb$Sogʻlom boʻlish uchun har ertalab mashq qiling.$rb$, cefr = null, verification = 'needs_review' where id = 131; -- exercise
update public.dictionary_entries set uzbek = $rb$dam olmoq$rb$, example_uzbek = $rb$Ishdan keyin dam olishingiz kerak.$rb$, cefr = null, verification = 'needs_review' where id = 132; -- rest
update public.dictionary_entries set uzbek = $rb$kuchli$rb$, example_uzbek = $rb$U kuchli va sogʻlom.$rb$, cefr = null, verification = 'needs_review' where id = 133; -- strong
update public.dictionary_entries set uzbek = $rb$zaif$rb$, example_uzbek = $rb$Kasallikdan keyin u zaif his qildi.$rb$, cefr = null, verification = 'needs_review' where id = 134; -- weak
update public.dictionary_entries set uzbek = $rb$kitob oʻqish$rb$, example_uzbek = $rb$Kitob oʻqish soʻz boyligingizni oshiradi.$rb$, cefr = null, verification = 'needs_review' where id = 137; -- reading
update public.dictionary_entries set uzbek = $rb$hobbi$rb$, example_uzbek = $rb$Ovqat pishirish ajoyib hobbi.$rb$, cefr = null, verification = 'needs_review' where id = 142; -- hobby
update public.dictionary_entries set uzbek = $rb$maktab$rb$, example_uzbek = $rb$Farzandlarim yaxshi maktabga borishadi.$rb$, cefr = null, verification = 'needs_review' where id = 143; -- school
update public.dictionary_entries set uzbek = $rb$talaba/oʻquvchi$rb$, example_uzbek = $rb$Har bir oʻquvchi uyga vazifani bajarishi kerak.$rb$, cefr = null, verification = 'needs_review' where id = 144; -- student
update public.dictionary_entries set uzbek = $rb$dars$rb$, example_uzbek = $rb$Bugungi dars grammatika haqida edi.$rb$, cefr = null, verification = 'needs_review' where id = 146; -- lesson
update public.dictionary_entries set uzbek = $rb$uy vazifasi$rb$, example_uzbek = $rb$Kechki ovqatdan oldin uy vazifangizni tugating.$rb$, cefr = null, verification = 'needs_review' where id = 147; -- homework
update public.dictionary_entries set uzbek = $rb$imtihon$rb$, example_uzbek = $rb$Imtihon keyingi hafta boʻladi.$rb$, cefr = null, verification = 'needs_review' where id = 148; -- exam
update public.dictionary_entries set uzbek = $rb$bilim$rb$, example_uzbek = $rb$Kitob oʻqish bilimingizni oshiradi.$rb$, cefr = null, verification = 'needs_review' where id = 149; -- knowledge
update public.dictionary_entries set uzbek = $rb$savol$rb$, example_uzbek = $rb$U qiyin savol berdi.$rb$, cefr = null, verification = 'needs_review' where id = 150; -- question
update public.dictionary_entries set uzbek = $rb$javob$rb$, example_uzbek = $rb$Uning javobi toʻgʻri edi.$rb$, cefr = null, verification = 'needs_review' where id = 151; -- answer
update public.dictionary_entries set uzbek = $rb$oʻrganmoq$rb$, example_uzbek = $rb$Talabalar har kuni yangi soʻzlarni oʻrganishadi.$rb$, cefr = null, verification = 'needs_review' where id = 152; -- learn
update public.dictionary_entries set uzbek = $rb$oʻqitmoq$rb$, example_uzbek = $rb$U akademiyada ingliz tilini oʻqitadi.$rb$, cefr = null, verification = 'needs_review' where id = 153; -- teach
update public.dictionary_entries set uzbek = $rb$oʻqimoq$rb$, example_uzbek = $rb$U har kuni kechqurun oʻqiydi.$rb$, cefr = null, verification = 'needs_review' where id = 154; -- study
update public.dictionary_entries set uzbek = $rb$eslamoq$rb$, example_uzbek = $rb$Men doim uning tugʻilgan kunini eslayman.$rb$, cefr = null, verification = 'needs_review' where id = 157; -- remember
update public.dictionary_entries set uzbek = $rb$unutmoq$rb$, example_uzbek = $rb$Uy vazifangizni unutmang.$rb$, cefr = null, verification = 'needs_review' where id = 158; -- forget
update public.dictionary_entries set uzbek = $rb$tinglamoq$rb$, example_uzbek = $rb$Oʻqituvchini diqqat bilan tingla.$rb$, cefr = null, verification = 'needs_review' where id = 160; -- listen
update public.dictionary_entries set uzbek = $rb$aytmoq$rb$, example_uzbek = $rb$U muhim narsani aytdi.$rb$, cefr = null, verification = 'needs_review' where id = 161; -- say
update public.dictionary_entries set uzbek = $rb$aytib bermoq$rb$, example_uzbek = $rb$U bizga qiziqarli hikoya aytib berdi.$rb$, cefr = null, verification = 'needs_review' where id = 163; -- tell
update public.dictionary_entries set uzbek = $rb$soʻramoq$rb$, example_uzbek = $rb$Bemalol savol berishingiz mumkin.$rb$, cefr = null, verification = 'needs_review' where id = 164; -- ask
update public.dictionary_entries set uzbek = $rb$yugurmoq$rb$, example_uzbek = $rb$U har ertalab yuguradi.$rb$, cefr = null, verification = 'needs_review' where id = 171; -- run
update public.dictionary_entries set uzbek = $rb$yemoq$rb$, example_uzbek = $rb$Biz soat yettida kechki ovqat yeymiz.$rb$, cefr = null, verification = 'needs_review' where id = 174; -- eat
update public.dictionary_entries set uzbek = $rb$ichmoq$rb$, example_uzbek = $rb$Mashq qilishdan oldin suv iching.$rb$, cefr = null, verification = 'needs_review' where id = 175; -- drink
update public.dictionary_entries set uzbek = $rb$uxlamoq$rb$, example_uzbek = $rb$Bolalarga yetarli uyqu kerak.$rb$, cefr = null, verification = 'needs_review' where id = 176; -- sleep
update public.dictionary_entries set uzbek = $rb$uygʻonmoq$rb$, example_uzbek = $rb$Men har kuni soat oltida uygʻonaman.$rb$, cefr = null, verification = 'needs_review' where id = 177; -- wake up
update public.dictionary_entries set uzbek = $rb$yuvmoq$rb$, example_uzbek = $rb$Ovqatlanishdan oldin qoʻlingizni yuving.$rb$, cefr = null, verification = 'needs_review' where id = 178; -- wash
update public.dictionary_entries set uzbek = $rb$pishirmoq$rb$, example_uzbek = $rb$Onam mazali ovqat pishiradi.$rb$, cefr = null, verification = 'needs_review' where id = 179; -- cook
update public.dictionary_entries set uzbek = $rb$sotib olmoq$rb$, example_uzbek = $rb$U kecha yangi poyabzal sotib oldi.$rb$, cefr = null, verification = 'needs_review' where id = 180; -- buy
update public.dictionary_entries set uzbek = $rb$sotmoq$rb$, example_uzbek = $rb$Ular bozorda yangi sabzavot sotishadi.$rb$, cefr = null, verification = 'needs_review' where id = 181; -- sell
update public.dictionary_entries set uzbek = $rb$toʻlamoq$rb$, example_uzbek = $rb$Iltimos, ketishdan oldin toʻlang.$rb$, cefr = null, verification = 'needs_review' where id = 182; -- pay
update public.dictionary_entries set uzbek = $rb$bermoq$rb$, example_uzbek = $rb$U unga chiroyli sovgʻa berdi.$rb$, cefr = null, verification = 'needs_review' where id = 183; -- give
update public.dictionary_entries set uzbek = $rb$olmoq$rb$, example_uzbek = $rb$Bu kitobni oʻzingiz bilan oling.$rb$, cefr = null, verification = 'needs_review' where id = 184; -- take
update public.dictionary_entries set uzbek = $rb$yasamoq$rb$, example_uzbek = $rb$U ziyofat uchun tort yasadi.$rb$, cefr = null, verification = 'needs_review' where id = 185; -- make
update public.dictionary_entries set uzbek = $rb$ochmoq$rb$, example_uzbek = $rb$Iltimos, eshikni oching.$rb$, cefr = null, verification = 'needs_review' where id = 187; -- open
update public.dictionary_entries set uzbek = $rb$yopmoq$rb$, example_uzbek = $rb$Derazani yoping, sovuq boʻlyapti.$rb$, cefr = null, verification = 'needs_review' where id = 188; -- close
update public.dictionary_entries set uzbek = $rb$boshlamoq$rb$, example_uzbek = $rb$Dars soat toʻqqizda boshlanadi.$rb$, cefr = null, verification = 'needs_review' where id = 189; -- start
update public.dictionary_entries set uzbek = $rb$tugatmoq$rb$, example_uzbek = $rb$Kechki ovqatdan oldin ishingizni tugating.$rb$, cefr = null, verification = 'needs_review' where id = 190; -- finish
update public.dictionary_entries set uzbek = $rb$yordam bermoq$rb$, example_uzbek = $rb$Bu vazifada menga yordam bera olasizmi?$rb$, cefr = null, verification = 'needs_review' where id = 191; -- help
update public.dictionary_entries set uzbek = $rb$kutmoq$rb$, example_uzbek = $rb$Iltimos, bir necha daqiqa kuting.$rb$, cefr = null, verification = 'needs_review' where id = 192; -- wait
update public.dictionary_entries set uzbek = $rb$harakat qilmoq$rb$, example_uzbek = $rb$Har doim eng yaxshisini qilishga harakat qiling.$rb$, cefr = null, verification = 'needs_review' where id = 196; -- try
update public.dictionary_entries set uzbek = $rb$tanlamoq$rb$, example_uzbek = $rb$Eng yaxshi javobni tanlang.$rb$, cefr = null, verification = 'needs_review' where id = 197; -- choose
update public.dictionary_entries set uzbek = $rb$qaror qilmoq$rb$, example_uzbek = $rb$U tibbiyotni oʻrganishga qaror qildi.$rb$, cefr = null, verification = 'needs_review' where id = 198; -- decide
update public.dictionary_entries set uzbek = $rb$oʻzgartirmoq$rb$, example_uzbek = $rb$Biz rejamizni oʻzgartirishimiz kerak.$rb$, cefr = null, verification = 'needs_review' where id = 199; -- change
update public.dictionary_entries set uzbek = $rb$oʻylamoq$rb$, example_uzbek = $rb$Bu fikr haqida nima deb oʻylaysiz?$rb$, cefr = null, verification = 'needs_review' where id = 201; -- think
update public.dictionary_entries set uzbek = $rb$bilmoq$rb$, example_uzbek = $rb$Men bu savolning javobini bilaman.$rb$, cefr = null, verification = 'needs_review' where id = 202; -- know
update public.dictionary_entries set uzbek = $rb$yoqtirmoq$rb$, example_uzbek = $rb$Men bu qoʻshiqni juda yoqtiraman.$rb$, cefr = null, verification = 'needs_review' where id = 205; -- like
update public.dictionary_entries set uzbek = $rb$qisqa$rb$, example_uzbek = $rb$Uning sochi qisqa.$rb$, cefr = null, verification = 'needs_review' where id = 209; -- short
update public.dictionary_entries set uzbek = $rb$eski/keksa$rb$, example_uzbek = $rb$Bu eski bino.$rb$, cefr = null, verification = 'needs_review' where id = 213; -- old
update public.dictionary_entries set uzbek = $rb$qimmat$rb$, example_uzbek = $rb$Bu mashina juda qimmat.$rb$, cefr = null, verification = 'needs_review' where id = 221; -- expensive
update public.dictionary_entries set uzbek = $rb$arzon$rb$, example_uzbek = $rb$Bu poyabzallar arzon.$rb$, cefr = null, verification = 'needs_review' where id = 222; -- cheap
update public.dictionary_entries set uzbek = $rb$sovuq$rb$, example_uzbek = $rb$Bugun tashqarida sovuq.$rb$, cefr = null, verification = 'needs_review' where id = 224; -- cold
update public.dictionary_entries set uzbek = $rb$aqlli$rb$, example_uzbek = $rb$U aqlli qiz.$rb$, cefr = null, verification = 'needs_review' where id = 226; -- clever
update public.dictionary_entries set uzbek = $rb$mehribon$rb$, example_uzbek = $rb$U hamma bilan doim mehribon.$rb$, cefr = null, verification = 'needs_review' where id = 227; -- kind
update public.dictionary_entries set uzbek = $rb$halol$rb$, example_uzbek = $rb$Halol odam doim haqiqatni aytadi.$rb$, cefr = null, verification = 'needs_review' where id = 228; -- honest
update public.dictionary_entries set uzbek = $rb$botir$rb$, example_uzbek = $rb$Oʻt oʻchiruvchi juda botir edi.$rb$, cefr = null, verification = 'needs_review' where id = 229; -- brave
update public.dictionary_entries set uzbek = $rb$xushmuomala$rb$, example_uzbek = $rb$Mehmonlaringiz bilan doim xushmuomala boʻling.$rb$, cefr = null, verification = 'needs_review' where id = 230; -- polite
update public.dictionary_entries set uzbek = $rb$kulgili$rb$, example_uzbek = $rb$U juda kulgili latifa aytdi.$rb$, cefr = null, verification = 'needs_review' where id = 231; -- funny
update public.dictionary_entries set uzbek = $rb$jim/osoyishta$rb$, example_uzbek = $rb$Kutubxonada iltimos jim boʻling.$rb$, cefr = null, verification = 'needs_review' where id = 234; -- quiet
update public.dictionary_entries set uzbek = $rb$doim$rb$, example_uzbek = $rb$U doim vaqtida keladi.$rb$, cefr = null, verification = 'needs_review' where id = 236; -- always
update public.dictionary_entries set uzbek = $rb$hech qachon$rb$, example_uzbek = $rb$U hech qachon taslim boʻlmaydi.$rb$, cefr = null, verification = 'needs_review' where id = 237; -- never
update public.dictionary_entries set uzbek = $rb$tez-tez$rb$, example_uzbek = $rb$Biz dam olish kunlari tez-tez uchrashamiz.$rb$, cefr = null, verification = 'needs_review' where id = 238; -- often
update public.dictionary_entries set uzbek = $rb$baʼzan$rb$, example_uzbek = $rb$Baʼzan men kech tunda oʻqiyman.$rb$, cefr = null, verification = 'needs_review' where id = 239; -- sometimes
update public.dictionary_entries set uzbek = $rb$odatda$rb$, example_uzbek = $rb$Men odatda erta uygʻonaman.$rb$, cefr = null, verification = 'needs_review' where id = 240; -- usually
update public.dictionary_entries set uzbek = $rb$bugun$rb$, example_uzbek = $rb$Bugun bizda imtihon bor.$rb$, cefr = null, verification = 'needs_review' where id = 244; -- today
update public.dictionary_entries set uzbek = $rb$ertaga$rb$, example_uzbek = $rb$Ertaga maktabda koʻrishguncha.$rb$, cefr = null, verification = 'needs_review' where id = 245; -- tomorrow
update public.dictionary_entries set uzbek = $rb$kecha$rb$, example_uzbek = $rb$Kecha biz film koʻrdik.$rb$, cefr = null, verification = 'needs_review' where id = 246; -- yesterday
update public.dictionary_entries set uzbek = $rb$hozir$rb$, example_uzbek = $rb$Men hozir bandman.$rb$, cefr = null, verification = 'needs_review' where id = 247; -- now
update public.dictionary_entries set uzbek = $rb$ertalab$rb$, example_uzbek = $rb$Men har ertalab mashq qilaman.$rb$, cefr = null, verification = 'needs_review' where id = 252; -- morning
update public.dictionary_entries set uzbek = $rb$tushdan keyin$rb$, example_uzbek = $rb$Bugun tushdan keyin bizda yigʻilish bor.$rb$, cefr = null, verification = 'needs_review' where id = 253; -- afternoon
update public.dictionary_entries set uzbek = $rb$kechqurun$rb$, example_uzbek = $rb$U har kuni kechqurun kitob oʻqiydi.$rb$, cefr = null, verification = 'needs_review' where id = 254; -- evening
update public.dictionary_entries set uzbek = $rb$tun$rb$, example_uzbek = $rb$Tunda yulduzlar yorqin boʻladi.$rb$, cefr = null, verification = 'needs_review' where id = 255; -- night
update public.dictionary_entries set uzbek = $rb$hafta$rb$, example_uzbek = $rb$Keyingi hafta bizda imtihonlar bor.$rb$, cefr = null, verification = 'needs_review' where id = 256; -- week
update public.dictionary_entries set uzbek = $rb$oy$rb$, example_uzbek = $rb$Bu oy juda band boʻldi.$rb$, cefr = null, verification = 'needs_review' where id = 257; -- month
update public.dictionary_entries set uzbek = $rb$yil$rb$, example_uzbek = $rb$Bu yil men ingliz tilini oʻrganmoqchiman.$rb$, cefr = null, verification = 'needs_review' where id = 258; -- year
update public.dictionary_entries set uzbek = $rb$vaqt$rb$, example_uzbek = $rb$Bizda koʻp vaqt yoʻq.$rb$, cefr = null, verification = 'needs_review' where id = 259; -- time
update public.dictionary_entries set uzbek = $rb$pul$rb$, example_uzbek = $rb$Kelajak uchun pulingizni tejang.$rb$, cefr = null, verification = 'needs_review' where id = 264; -- money
update public.dictionary_entries set uzbek = $rb$narx$rb$, example_uzbek = $rb$Nonning narxi oshdi.$rb$, cefr = null, verification = 'needs_review' where id = 265; -- price
update public.dictionary_entries set uzbek = $rb$doʻkon$rb$, example_uzbek = $rb$Uyimiz yaqinida doʻkon bor.$rb$, cefr = null, verification = 'needs_review' where id = 266; -- shop
update public.dictionary_entries set uzbek = $rb$bozor$rb$, example_uzbek = $rb$Biz bozordan sabzavot sotib olamiz.$rb$, cefr = null, verification = 'needs_review' where id = 267; -- market
update public.dictionary_entries set uzbek = $rb$ziyofat$rb$, example_uzbek = $rb$Ular tugʻilgan kun ziyofatini uyushtirishdi.$rb$, cefr = null, verification = 'needs_review' where id = 277; -- party
update public.dictionary_entries set uzbek = $rb$mehmon$rb$, example_uzbek = $rb$Biz mehmonlarimizni iliq kutib oldik.$rb$, cefr = null, verification = 'needs_review' where id = 278; -- guest
update public.dictionary_entries set uzbek = $rb$tashrif buyurmoq$rb$, example_uzbek = $rb$Oʻtgan hafta biz qarindoshlarimizga tashrif buyurdik.$rb$, cefr = null, verification = 'needs_review' where id = 279; -- visit
update public.dictionary_entries set uzbek = $rb$muammo$rb$, example_uzbek = $rb$Biz muammoni birgalikda hal qildik.$rb$, cefr = null, verification = 'needs_review' where id = 280; -- problem
update public.dictionary_entries set uzbek = $rb$yechim$rb$, example_uzbek = $rb$U yaxshi yechim topdi.$rb$, cefr = null, verification = 'needs_review' where id = 281; -- solution
update public.dictionary_entries set uzbek = $rb$fikr/gʻoya$rb$, example_uzbek = $rb$Bu ajoyib fikr.$rb$, cefr = null, verification = 'needs_review' where id = 282; -- idea
update public.dictionary_entries set uzbek = $rb$odamlar$rb$, example_uzbek = $rb$Bu shaharda koʻp odamlar yashaydi.$rb$, cefr = null, verification = 'needs_review' where id = 293; -- people
update public.dictionary_entries set uzbek = $rb$erkak$rb$, example_uzbek = $rb$U erkak maktabda ishlaydi.$rb$, cefr = null, verification = 'needs_review' where id = 294; -- man
update public.dictionary_entries set uzbek = $rb$ayol$rb$, example_uzbek = $rb$Bu ayol shifokor.$rb$, cefr = null, verification = 'needs_review' where id = 295; -- woman
update public.dictionary_entries set uzbek = $rb$bola$rb$, example_uzbek = $rb$Bola bogʻda oʻynayapti.$rb$, cefr = null, verification = 'needs_review' where id = 296; -- child
update public.dictionary_entries set uzbek = $rb$chaqaloq$rb$, example_uzbek = $rb$Chaqaloq uxlayapti.$rb$, cefr = null, verification = 'needs_review' where id = 298; -- baby
update public.dictionary_entries set uzbek = $rb$oʻgʻil bola$rb$, example_uzbek = $rb$Bu oʻgʻil bola mening qoʻshnim.$rb$, cefr = null, verification = 'needs_review' where id = 299; -- boy
update public.dictionary_entries set uzbek = $rb$qiz bola$rb$, example_uzbek = $rb$Qiz bola kitob oʻqishni yaxshi koʻradi.$rb$, cefr = null, verification = 'needs_review' where id = 300; -- girl
update public.dictionary_entries set uzbek = $rb$kattalar/voyaga yetgan$rb$, example_uzbek = $rb$Bu xonaga faqat kattalar kirishi mumkin.$rb$, cefr = null, verification = 'needs_review' where id = 301; -- adult
update public.dictionary_entries set uzbek = $rb$amaki/tog'a$rb$, example_uzbek = $rb$Amakim har yozda bizga tashrif buyuradi.$rb$, cefr = null, verification = 'needs_review' where id = 303; -- uncle
update public.dictionary_entries set uzbek = $rb$xola/amma$rb$, example_uzbek = $rb$Xolam Samarqandda yashaydi.$rb$, cefr = null, verification = 'needs_review' where id = 304; -- aunt
update public.dictionary_entries set uzbek = $rb$amakivachcha/xolavachcha$rb$, example_uzbek = $rb$Amakivachcham universitetda oʻqiydi.$rb$, cefr = null, verification = 'needs_review' where id = 305; -- cousin
update public.dictionary_entries set uzbek = $rb$transport harakati$rb$, example_uzbek = $rb$Ertalab transport harakati juda zich.$rb$, cefr = null, verification = 'needs_review' where id = 312; -- traffic
update public.dictionary_entries set uzbek = $rb$bekat/stansiya$rb$, example_uzbek = $rb$Poyezd stansiyasi uyimga yaqin.$rb$, cefr = null, verification = 'needs_review' where id = 313; -- station
update public.dictionary_entries set uzbek = $rb$koʻprik$rb$, example_uzbek = $rb$Biz koʻprikdan birga oʻtdik.$rb$, cefr = null, verification = 'needs_review' where id = 314; -- bridge
update public.dictionary_entries set uzbek = $rb$mahalla/atrof$rb$, example_uzbek = $rb$Bu tinch mahalla.$rb$, cefr = null, verification = 'needs_review' where id = 319; -- neighborhood
update public.dictionary_entries set uzbek = $rb$sinfxona$rb$, example_uzbek = $rb$Bizning sinfxonamiz ikkinchi qavatda.$rb$, cefr = null, verification = 'needs_review' where id = 321; -- classroom
update public.dictionary_entries set uzbek = $rb$parta/stol$rb$, example_uzbek = $rb$Kitobingizni partaga qoʻying.$rb$, cefr = null, verification = 'needs_review' where id = 323; -- desk
update public.dictionary_entries set uzbek = $rb$daftar$rb$, example_uzbek = $rb$Yangi soʻzlarni daftaringizga yozing.$rb$, cefr = null, verification = 'needs_review' where id = 324; -- notebook
update public.dictionary_entries set uzbek = $rb$ruchka$rb$, example_uzbek = $rb$Ruchkangizni olsam boʻladimi?$rb$, cefr = null, verification = 'needs_review' where id = 325; -- pen
update public.dictionary_entries set uzbek = $rb$qalam$rb$, example_uzbek = $rb$U qalam bilan rasm chizadi.$rb$, cefr = null, verification = 'needs_review' where id = 326; -- pencil
update public.dictionary_entries set uzbek = $rb$kitob$rb$, example_uzbek = $rb$Men qiziqarli kitob oʻqiyapman.$rb$, cefr = null, verification = 'needs_review' where id = 327; -- book
update public.dictionary_entries set uzbek = $rb$sahifa$rb$, example_uzbek = $rb$Kitobning oʻninchi sahifasini oching.$rb$, cefr = null, verification = 'needs_review' where id = 328; -- page
update public.dictionary_entries set uzbek = $rb$fan/mavzu$rb$, example_uzbek = $rb$Matematika mening sevimli fanim.$rb$, cefr = null, verification = 'needs_review' where id = 329; -- subject
update public.dictionary_entries set uzbek = $rb$baho/sinf$rb$, example_uzbek = $rb$U testdan yaxshi baho oldi.$rb$, cefr = null, verification = 'needs_review' where id = 330; -- grade
update public.dictionary_entries set uzbek = $rb$test/sinov$rb$, example_uzbek = $rb$Ertaga bizda test bor.$rb$, cefr = null, verification = 'needs_review' where id = 331; -- test
update public.dictionary_entries set uzbek = $rb$kutubxona$rb$, example_uzbek = $rb$Men bu kitobni kutubxonadan oldim.$rb$, cefr = null, verification = 'needs_review' where id = 332; -- library
update public.dictionary_entries set uzbek = $rb$kiyinmoq$rb$, example_uzbek = $rb$U ertalab tez kiyinadi.$rb$, cefr = null, verification = 'needs_review' where id = 339; -- get dressed
update public.dictionary_entries set uzbek = $rb$bormoq$rb$, example_uzbek = $rb$Men har kuni maktabga boraman.$rb$, cefr = null, verification = 'needs_review' where id = 345; -- go
update public.dictionary_entries set uzbek = $rb$koʻrmoq$rb$, example_uzbek = $rb$Bu yerdan togʻlarni koʻra olaman.$rb$, cefr = null, verification = 'needs_review' where id = 346; -- see
update public.dictionary_entries set uzbek = $rb$kelmoq$rb$, example_uzbek = $rb$Iltimos, uyimga keling.$rb$, cefr = null, verification = 'needs_review' where id = 347; -- come
update public.dictionary_entries set uzbek = $rb$olib kelmoq$rb$, example_uzbek = $rb$Iltimos, ertaga daftaringizni olib keling.$rb$, cefr = null, verification = 'needs_review' where id = 349; -- bring
update public.dictionary_entries set uzbek = $rb$sindirmoq$rb$, example_uzbek = $rb$Ehtiyot boʻling, oynani sindirmang.$rb$, cefr = null, verification = 'needs_review' where id = 350; -- break
update public.dictionary_entries set uzbek = $rb$his qilmoq$rb$, example_uzbek = $rb$Bugun oʻzimni baxtli his qilyapman.$rb$, cefr = null, verification = 'needs_review' where id = 353; -- feel
update public.dictionary_entries set uzbek = $rb$uchrashmoq$rb$, example_uzbek = $rb$Kafeda uchrashaylik.$rb$, cefr = null, verification = 'needs_review' where id = 360; -- meet
update public.dictionary_entries set uzbek = $rb$qoʻymoq$rb$, example_uzbek = $rb$Poyabzalingizni shu yerga qoʻying.$rb$, cefr = null, verification = 'needs_review' where id = 361; -- put
update public.dictionary_entries set uzbek = $rb$oʻqimoq$rb$, example_uzbek = $rb$Men har kechasi kitob oʻqiyman.$rb$, cefr = null, verification = 'needs_review' where id = 362; -- read
update public.dictionary_entries set uzbek = $rb$oʻtirmoq$rb$, example_uzbek = $rb$Iltimos, oʻtiring.$rb$, cefr = null, verification = 'needs_review' where id = 367; -- sit
update public.dictionary_entries set uzbek = $rb$sarflamoq/oʻtkazmoq$rb$, example_uzbek = $rb$Biz koʻp vaqtimizni birga oʻtkazamiz.$rb$, cefr = null, verification = 'needs_review' where id = 368; -- spend
update public.dictionary_entries set uzbek = $rb$turmoq$rb$, example_uzbek = $rb$Iltimos, oʻrningizdan turing.$rb$, cefr = null, verification = 'needs_review' where id = 369; -- stand
update public.dictionary_entries set uzbek = $rb$yozmoq$rb$, example_uzbek = $rb$Ismingizni shu yerga yozing.$rb$, cefr = null, verification = 'needs_review' where id = 371; -- write
update public.dictionary_entries set uzbek = $rb$narsa$rb$, example_uzbek = $rb$Stoldagi u narsa nima?$rb$, cefr = null, verification = 'needs_review' where id = 372; -- thing
update public.dictionary_entries set uzbek = $rb$kun$rb$, example_uzbek = $rb$Bugun chiroyli kun.$rb$, cefr = null, verification = 'needs_review' where id = 374; -- day
update public.dictionary_entries set uzbek = $rb$daqiqa$rb$, example_uzbek = $rb$Iltimos, bir daqiqa kuting.$rb$, cefr = null, verification = 'needs_review' where id = 375; -- minute
update public.dictionary_entries set uzbek = $rb$soat$rb$, example_uzbek = $rb$Dars bir soat davom etadi.$rb$, cefr = null, verification = 'needs_review' where id = 376; -- hour
update public.dictionary_entries set uzbek = $rb$sabab$rb$, example_uzbek = $rb$Yoʻqligingizning sababi nima?$rb$, cefr = null, verification = 'needs_review' where id = 377; -- reason
update public.dictionary_entries set uzbek = $rb$natija$rb$, example_uzbek = $rb$Natijadan xursandman.$rb$, cefr = null, verification = 'needs_review' where id = 378; -- result
update public.dictionary_entries set uzbek = $rb$yosh$rb$, example_uzbek = $rb$U yosh oʻqituvchi.$rb$, cefr = null, verification = 'needs_review' where id = 385; -- young
update public.dictionary_entries set uzbek = $rb$baland boʻyli$rb$, example_uzbek = $rb$U juda baland boʻyli.$rb$, cefr = null, verification = 'needs_review' where id = 386; -- tall
update public.dictionary_entries set uzbek = $rb$toʻla$rb$, example_uzbek = $rb$Bugun avtobus toʻla.$rb$, cefr = null, verification = 'needs_review' where id = 393; -- full
update public.dictionary_entries set uzbek = $rb$bepul/erkin$rb$, example_uzbek = $rb$Bu tadbir talabalar uchun bepul.$rb$, cefr = null, verification = 'needs_review' where id = 395; -- free
update public.dictionary_entries set uzbek = $rb$band$rb$, example_uzbek = $rb$Bu hafta oxiri men bandman.$rb$, cefr = null, verification = 'needs_review' where id = 396; -- busy

-- New rows inserted by C3 (delete by absence of cefr is unsafe; delete by exact headword list):
-- (C3 rows carry cefr set by the import; to roll back, delete rows created by the import —
--  identified as rows NOT in this baseline snapshot but present after. See phase-2.0-verification.sql.)
commit;
