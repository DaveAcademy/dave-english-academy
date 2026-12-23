-- Phase 2.0 STAGING rollback: restores every repaired row to pre-repair values.

begin;

update public.dictionary_entries set uzbek = $rb$banan$rb$, example_uzbek = $rb$Maymunlar bananni juda yaxshi ko?radi.$rb$ where id = 402; -- banana
update public.dictionary_entries set uzbek = $rb$apelsin$rb$, example_uzbek = $rb$Ertalab apelsin sharbati ichaman.$rb$ where id = 403; -- orange
update public.dictionary_entries set uzbek = $rb$uzum$rb$, example_uzbek = $rb$Bog?imizda uzum bor.$rb$ where id = 404; -- grape
update public.dictionary_entries set uzbek = $rb$tarvuz$rb$, example_uzbek = $rb$Yozda tarvuz juda shirin bo?ladi.$rb$ where id = 405; -- watermelon
update public.dictionary_entries set uzbek = $rb$qovun$rb$, example_uzbek = $rb$Bu qovun Samarqanddan.$rb$ where id = 406; -- melon
update public.dictionary_entries set uzbek = $rb$pomidor$rb$, example_uzbek = $rb$Salatga ikkita pomidor qo?shing.$rb$ where id = 407; -- tomato
update public.dictionary_entries set uzbek = $rb$sabzi$rb$, example_uzbek = $rb$Quyonlar sabzi yeydi.$rb$ where id = 408; -- carrot
update public.dictionary_entries set uzbek = $rb$bodring$rb$, example_uzbek = $rb$Yozda bodring arzon bo?ladi.$rb$ where id = 409; -- cucumber
update public.dictionary_entries set uzbek = $rb$kartoshka$rb$, example_uzbek = $rb$Qishloqda kartoshka ekamiz.$rb$ where id = 410; -- potato
update public.dictionary_entries set uzbek = $rb$karam$rb$, example_uzbek = $rb$U karamdan sho?rva qildi.$rb$ where id = 411; -- cabbage
update public.dictionary_entries set uzbek = $rb$sarimsoq$rb$, example_uzbek = $rb$Bu taomda ko?p sarimsoq bor.$rb$ where id = 412; -- garlic
update public.dictionary_entries set uzbek = $rb$tovuq$rb$, example_uzbek = $rb$Biz har hafta tovuq yeymiz.$rb$ where id = 413; -- chicken
update public.dictionary_entries set uzbek = $rb$baliq$rb$, example_uzbek = $rb$Otam daryodan baliq oladi.$rb$ where id = 414; -- fish
update public.dictionary_entries set uzbek = $rb$salat$rb$, example_uzbek = $rb$Bu salatda pomidor va bodring bor.$rb$ where id = 415; -- salad
update public.dictionary_entries set uzbek = $rb$pishloq$rb$, example_uzbek = $rb$Men pishloq va nonni yaxshi ko?raman.$rb$ where id = 416; -- cheese
update public.dictionary_entries set uzbek = $rb$sariyog?$rb$, example_uzbek = $rb$Nonga ozgina sariyog? surting.$rb$ where id = 417; -- butter
update public.dictionary_entries set uzbek = $rb$osh / palov$rb$, example_uzbek = $rb$O?sh mashhur o?zbek taomi.$rb$ where id = 418; -- plov
update public.dictionary_entries set uzbek = $rb$lagmon$rb$, example_uzbek = $rb$Men tovuqli lagmonni yaxshi ko?raman.$rb$ where id = 419; -- noodles
update public.dictionary_entries set uzbek = $rb$yengil ovqat$rb$, example_uzbek = $rb$Olma foydali yengil ovqatdir.$rb$ where id = 420; -- snack
update public.dictionary_entries set uzbek = $rb$nonushta$rb$, example_uzbek = $rb$Nonushta tayyor!$rb$ where id = 421; -- breakfast
update public.dictionary_entries set uzbek = $rb$tushlik$rb$, example_uzbek = $rb$Biz maktabda tushlik qilamiz.$rb$ where id = 422; -- lunch
update public.dictionary_entries set uzbek = $rb$kechki ovqat$rb$, example_uzbek = $rb$Oila kechki ovqatni birga eydi.$rb$ where id = 423; -- dinner
update public.dictionary_entries set uzbek = $rb$ovqat$rb$, example_uzbek = $rb$Nonushta mening sevimli ovqatim.$rb$ where id = 424; -- meal
update public.dictionary_entries set uzbek = $rb$qaynatmoq$rb$, example_uzbek = $rb$Suvni besh daqiqa qaynatting.$rb$ where id = 425; -- boil
update public.dictionary_entries set uzbek = $rb$qovurmoq$rb$, example_uzbek = $rb$U hozir baliq qovuryapti.$rb$ where id = 426; -- fry
update public.dictionary_entries set uzbek = $rb$yopmoq (non) / pechda pishirmoq$rb$, example_uzbek = $rb$Buvim uyda non yopadi.$rb$ where id = 427; -- bake
update public.dictionary_entries set uzbek = $rb$kesmoq$rb$, example_uzbek = $rb$Iltimos - nonni kesing.$rb$ where id = 428; -- cut
update public.dictionary_entries set uzbek = $rb$tatib ko?rmoq$rb$, example_uzbek = $rb$Tuz solishdan oldin sho?rvani tatib ko?ring.$rb$ where id = 429; -- taste
update public.dictionary_entries set uzbek = $rb$retsept$rb$, example_uzbek = $rb$Bu retsept juda oson.$rb$ where id = 430; -- recipe
update public.dictionary_entries set uzbek = $rb$menyu$rb$, example_uzbek = $rb$Menyu stolda.$rb$ where id = 431; -- menu
update public.dictionary_entries set uzbek = $rb$ofitsiant$rb$, example_uzbek = $rb$Ofitsiant ovqatimizni olib keldi.$rb$ where id = 432; -- waiter
update public.dictionary_entries set uzbek = $rb$chiroyli$rb$, example_uzbek = $rb$Bahorda bogʻ chiroyli koʻrinadi.$rb$ where id = 4; -- beautiful
update public.dictionary_entries set uzbek = $rb$restoran$rb$, example_uzbek = $rb$Biz yaxshi restoranda kechki ovqatlandik.$rb$ where id = 40; -- restaurant
update public.dictionary_entries set uzbek = $rb$oʻqituvchi$rb$, example_uzbek = $rb$Bizning oʻqituvchimiz har bir darsni aniq tushuntiradi.$rb$ where id = 3; -- teacher
update public.dictionary_entries set uzbek = $rb$mashq qilmoq$rb$, example_uzbek = $rb$Siz har kuni gapirishni mashq qilishingiz kerak.$rb$ where id = 9; -- practice
update public.dictionary_entries set uzbek = $rb$tushunmoq$rb$, example_uzbek = $rb$Siz bu soʻzni tushunasizmi?$rb$ where id = 8; -- understand
update public.dictionary_entries set uzbek = $rb$buyurtma bermoq$rb$, example_uzbek = $rb$Biz choy va tort buyurtma qildik.$rb$ where id = 433; -- order
update public.dictionary_entries set uzbek = $rb$hisob$rb$, example_uzbek = $rb$Iltimos - hisobni keltiring.$rb$ where id = 434; -- bill
update public.dictionary_entries set uzbek = $rb$kafe$rb$, example_uzbek = $rb$Kafeda uchrashaylik.$rb$ where id = 435; -- cafe
update public.dictionary_entries set uzbek = $rb$kofe$rb$, example_uzbek = $rb$Otam har ertalab kofe ichadi.$rb$ where id = 436; -- coffee
update public.dictionary_entries set uzbek = $rb$sharbat$rb$, example_uzbek = $rb$Bolalar olma sharbati so?rayapti.$rb$ where id = 437; -- juice
update public.dictionary_entries set uzbek = $rb$limonad$rb$, example_uzbek = $rb$Sovuq limonad yozga juda mos.$rb$ where id = 438; -- lemonade
update public.dictionary_entries set uzbek = $rb$mineral suv$rb$, example_uzbek = $rb$Ikkita butelka mineral suv olib keling.$rb$ where id = 439; -- mineral water
update public.dictionary_entries set uzbek = $rb$toza$rb$, example_uzbek = $rb$Xonangizni toza saqlang.$rb$ where id = 55; -- clean
update public.dictionary_entries set uzbek = $rb$yurmoq$rb$, example_uzbek = $rb$Biz maktabga birga yuramiz.$rb$ where id = 73; -- walk
update public.dictionary_entries set uzbek = $rb$ofis$rb$, example_uzbek = $rb$Otam ofisda ishlaydi.$rb$ where id = 76; -- office
update public.dictionary_entries set uzbek = $rb$koʻcha$rb$, example_uzbek = $rb$Bolalar koʻchada oʻynashardi.$rb$ where id = 60; -- street
update public.dictionary_entries set uzbek = $rb$yoʻl$rb$, example_uzbek = $rb$Bu yoʻl shahar markaziga olib boradi.$rb$ where id = 59; -- road
update public.dictionary_entries set uzbek = $rb$xarita$rb$, example_uzbek = $rb$Yoʻlni topish uchun xaritaga qarang.$rb$ where id = 71; -- map
update public.dictionary_entries set uzbek = $rb$shahar$rb$, example_uzbek = $rb$Toshkent katta shahar.$rb$ where id = 57; -- city
update public.dictionary_entries set uzbek = $rb$qishloq$rb$, example_uzbek = $rb$Buvi-bobom qishloqda yashashadi.$rb$ where id = 58; -- village
update public.dictionary_entries set uzbek = $rb$internet$rb$, example_uzbek = $rb$Biz oʻqish uchun internetdan foydalanamiz.$rb$ where id = 83; -- internet
update public.dictionary_entries set uzbek = $rb$telefon$rb$, example_uzbek = $rb$Telefonimning batareyasi kam qoldi.$rb$ where id = 84; -- phone
update public.dictionary_entries set uzbek = $rb$ish$rb$, example_uzbek = $rb$U yaxshi ish topdi.$rb$ where id = 74; -- job
update public.dictionary_entries set uzbek = $rb$gazlangan ichimlik$rb$, example_uzbek = $rb$Men gazlangan ichimliklar ichmayman.$rb$ where id = 440; -- soft drink
update public.dictionary_entries set uzbek = $rb$pivo$rb$, example_uzbek = $rb$U pivoni faqat ziyofatlarda ichadi.$rb$ where id = 441; -- beer
update public.dictionary_entries set uzbek = $rb$vino$rb$, example_uzbek = $rb$Ular o?sha hududda vino ishlab chiqaradi.$rb$ where id = 442; -- wine
update public.dictionary_entries set uzbek = $rb$stakan$rb$, example_uzbek = $rb$Stakanda suv bor.$rb$ where id = 443; -- glass
update public.dictionary_entries set uzbek = $rb$piyola / chashka$rb$, example_uzbek = $rb$Bir piyola choy xohlaysizmi?$rb$ where id = 444; -- cup
update public.dictionary_entries set uzbek = $rb$butelka$rb$, example_uzbek = $rb$Bir butelka suv oling.$rb$ where id = 445; -- bottle
update public.dictionary_entries set uzbek = $rb$muz$rb$, example_uzbek = $rb$Sharbatimga ozgina muz soling.$rb$ where id = 446; -- ice
update public.dictionary_entries set uzbek = $rb$o?rnidan turmoq$rb$, example_uzbek = $rb$Men soat yettida turaman.$rb$ where id = 447; -- get up
update public.dictionary_entries set uzbek = $rb$chotkalamoq$rb$, example_uzbek = $rb$Tishingizni kuniga ikki marta yuving.$rb$ where id = 448; -- brush
update public.dictionary_entries set uzbek = $rb$dush$rb$, example_uzbek = $rb$U ishga qadar dush qabul qiladi.$rb$ where id = 449; -- shower
update public.dictionary_entries set uzbek = $rb$dam olmoq$rb$, example_uzbek = $rb$Ishdan keyin dam olishingiz kerak.$rb$ where id = 132; -- rest
update public.dictionary_entries set uzbek = $rb$faxrlangan$rb$, example_uzbek = $rb$Ota-onasi undan faxrlanishdi.$rb$ where id = 116; -- proud
update public.dictionary_entries set uzbek = $rb$kitob oʻqish$rb$, example_uzbek = $rb$Kitob oʻqish soʻz boyligingizni oshiradi.$rb$ where id = 137; -- reading
update public.dictionary_entries set uzbek = $rb$kasalxona$rb$, example_uzbek = $rb$U shahar kasalxonasida ishlaydi.$rb$ where id = 126; -- hospital
update public.dictionary_entries set uzbek = $rb$xursand$rb$, example_uzbek = $rb$U yangilikdan xursand boʻldi.$rb$ where id = 110; -- happy
update public.dictionary_entries set uzbek = $rb$xafa$rb$, example_uzbek = $rb$Yutqizgandan keyin u xafa koʻrindi.$rb$ where id = 111; -- sad
update public.dictionary_entries set uzbek = $rb$jahli chiqqan$rb$, example_uzbek = $rb$U kechikish uchun jahli chiqqan edi.$rb$ where id = 112; -- angry
update public.dictionary_entries set uzbek = $rb$qoʻrqqan$rb$, example_uzbek = $rb$Bola qorongʻulikdan qoʻrqqan edi.$rb$ where id = 113; -- afraid
update public.dictionary_entries set uzbek = $rb$xavotirlangan$rb$, example_uzbek = $rb$U imtihon natijalari haqida xavotirlangan edi.$rb$ where id = 119; -- worried
update public.dictionary_entries set uzbek = $rb$hayron qolgan$rb$, example_uzbek = $rb$Biz sovgʻadan hayron qolganmiz.$rb$ where id = 118; -- surprised
update public.dictionary_entries set uzbek = $rb$hayajonlangan$rb$, example_uzbek = $rb$Biz sayohatdan hayajonlanganmiz.$rb$ where id = 114; -- excited
update public.dictionary_entries set uzbek = $rb$tinch$rb$, example_uzbek = $rb$Test paytida tinch boʻling.$rb$ where id = 120; -- calm
update public.dictionary_entries set uzbek = $rb$asabiylashgan$rb$, example_uzbek = $rb$U imtihondan oldin asabiylashgan edi.$rb$ where id = 115; -- nervous
update public.dictionary_entries set uzbek = $rb$umid qilmoq$rb$, example_uzbek = $rb$Sizni tez orada koʻrishni umid qilamiz.$rb$ where id = 122; -- hope
update public.dictionary_entries set uzbek = $rb$uxlashga yotmoq$rb$, example_uzbek = $rb$Bolalar soat to?qqizda uxlashga yotadi.$rb$ where id = 450; -- go to bed
update public.dictionary_entries set uzbek = $rb$tush ko?rmoq$rb$, example_uzbek = $rb$Kechqurun qishlog?im haqida tush ko?rdim.$rb$ where id = 451; -- dream
update public.dictionary_entries set uzbek = $rb$ism$rb$, example_uzbek = $rb$Ismingiz nima?$rb$ where id = 499; -- name
update public.dictionary_entries set uzbek = $rb$soat (devor soati)$rb$, example_uzbek = $rb$Devor soati devorda.$rb$ where id = 500; -- clock
update public.dictionary_entries set uzbek = $rb$yarim tun$rb$, example_uzbek = $rb$Poyezd yarim tunda keladi.$rb$ where id = 501; -- midnight
update public.dictionary_entries set uzbek = $rb$tez orada$rb$, example_uzbek = $rb$Kechki ovqat tez orada tayyor bo?ladi.$rb$ where id = 502; -- soon
update public.dictionary_entries set uzbek = $rb$dushanba$rb$, example_uzbek = $rb$Dushanba birinchi ish kuni.$rb$ where id = 503; -- Monday
update public.dictionary_entries set uzbek = $rb$seshanba$rb$, example_uzbek = $rb$Biz seshanba kuni futbol o?ynaymiz.$rb$ where id = 504; -- Tuesday
update public.dictionary_entries set uzbek = $rb$chorshanba$rb$, example_uzbek = $rb$Uchrashuv chorshanba kuni.$rb$ where id = 505; -- Wednesday
update public.dictionary_entries set uzbek = $rb$payshanba$rb$, example_uzbek = $rb$Payshanba jumaga yaqin.$rb$ where id = 506; -- Thursday
update public.dictionary_entries set uzbek = $rb$juma$rb$, example_uzbek = $rb$Biz shanba va juma kechqurun dam olamiz.$rb$ where id = 507; -- Friday
update public.dictionary_entries set uzbek = $rb$shanba$rb$, example_uzbek = $rb$Shanba bozor kuni.$rb$ where id = 508; -- Saturday
update public.dictionary_entries set uzbek = $rb$uygʻonmoq$rb$, example_uzbek = $rb$Men har kuni soat oltida uygʻonaman.$rb$ where id = 177; -- wake up
update public.dictionary_entries set uzbek = $rb$yuvmoq$rb$, example_uzbek = $rb$Ovqatlanishdan oldin qoʻlingizni yuving.$rb$ where id = 178; -- wash
update public.dictionary_entries set uzbek = $rb$yopmoq$rb$, example_uzbek = $rb$Derazani yoping, sovuq boʻlyapti.$rb$ where id = 188; -- close
update public.dictionary_entries set uzbek = $rb$toʻlamoq$rb$, example_uzbek = $rb$Iltimos, ketishdan oldin toʻlang.$rb$ where id = 182; -- pay
update public.dictionary_entries set uzbek = $rb$sotib olmoq$rb$, example_uzbek = $rb$U kecha yangi poyabzal sotib oldi.$rb$ where id = 180; -- buy
update public.dictionary_entries set uzbek = $rb$sotmoq$rb$, example_uzbek = $rb$Ular bozorda yangi sabzavot sotishadi.$rb$ where id = 181; -- sell
update public.dictionary_entries set uzbek = $rb$maktab$rb$, example_uzbek = $rb$Farzandlarim yaxshi maktabga borishadi.$rb$ where id = 143; -- school
update public.dictionary_entries set uzbek = $rb$dars$rb$, example_uzbek = $rb$Bugungi dars grammatika haqida edi.$rb$ where id = 146; -- lesson
update public.dictionary_entries set uzbek = $rb$uy vazifasi$rb$, example_uzbek = $rb$Kechki ovqatdan oldin uy vazifangizni tugating.$rb$ where id = 147; -- homework
update public.dictionary_entries set uzbek = $rb$talaba/oʻquvchi$rb$, example_uzbek = $rb$Har bir oʻquvchi uyga vazifani bajarishi kerak.$rb$ where id = 144; -- student
update public.dictionary_entries set uzbek = $rb$oʻqimoq$rb$, example_uzbek = $rb$U har kuni kechqurun oʻqiydi.$rb$ where id = 154; -- study
update public.dictionary_entries set uzbek = $rb$oʻrganmoq$rb$, example_uzbek = $rb$Talabalar har kuni yangi soʻzlarni oʻrganishadi.$rb$ where id = 152; -- learn
update public.dictionary_entries set uzbek = $rb$oʻqitmoq$rb$, example_uzbek = $rb$U akademiyada ingliz tilini oʻqitadi.$rb$ where id = 153; -- teach
update public.dictionary_entries set uzbek = $rb$savol$rb$, example_uzbek = $rb$U qiyin savol berdi.$rb$ where id = 150; -- question
update public.dictionary_entries set uzbek = $rb$yasamoq$rb$, example_uzbek = $rb$U ziyofat uchun tort yasadi.$rb$ where id = 185; -- make
update public.dictionary_entries set uzbek = $rb$ochmoq$rb$, example_uzbek = $rb$Iltimos, eshikni oching.$rb$ where id = 187; -- open
update public.dictionary_entries set uzbek = $rb$aytmoq$rb$, example_uzbek = $rb$U muhim narsani aytdi.$rb$ where id = 161; -- say
update public.dictionary_entries set uzbek = $rb$aytib bermoq$rb$, example_uzbek = $rb$U bizga qiziqarli hikoya aytib berdi.$rb$ where id = 163; -- tell
update public.dictionary_entries set uzbek = $rb$soʻramoq$rb$, example_uzbek = $rb$Bemalol savol berishingiz mumkin.$rb$ where id = 164; -- ask
update public.dictionary_entries set uzbek = $rb$yemoq$rb$, example_uzbek = $rb$Biz soat yettida kechki ovqat yeymiz.$rb$ where id = 174; -- eat
update public.dictionary_entries set uzbek = $rb$yugurmoq$rb$, example_uzbek = $rb$U har ertalab yuguradi.$rb$ where id = 171; -- run
update public.dictionary_entries set uzbek = $rb$shoshilmoq$rb$, example_uzbek = $rb$Biz kechikyapmiz - shoshiling!$rb$ where id = 452; -- hurry
update public.dictionary_entries set uzbek = $rb$uy ishlari$rb$, example_uzbek = $rb$Onamga uy ishlarida yordam beraman.$rb$ where id = 453; -- chores
update public.dictionary_entries set uzbek = $rb$tartibga keltirmoq$rb$, example_uzbek = $rb$Iltimos - xoningizni tartibga keltiring.$rb$ where id = 454; -- tidy up
update public.dictionary_entries set uzbek = $rb$krovatni yig?ish$rb$, example_uzbek = $rb$Men har ertalab krovatni yig?aman.$rb$ where id = 455; -- make the bed
update public.dictionary_entries set uzbek = $rb$idish yuvmoq$rb$, example_uzbek = $rb$Men kechki ovqatdan keyin idish yuvaman.$rb$ where id = 456; -- wash the dishes
update public.dictionary_entries set uzbek = $rb$kir yuvish$rb$, example_uzbek = $rb$U shanba kuni kir yuvadi.$rb$ where id = 457; -- laundry
update public.dictionary_entries set uzbek = $rb$dazmolmoq$rb$, example_uzbek = $rb$Onam yakshanbalari ko?ylak dazmollaydi.$rb$ where id = 458; -- iron
update public.dictionary_entries set uzbek = $rb$supurmoq$rb$, example_uzbek = $rb$Iltimos - polni supuring.$rb$ where id = 459; -- sweep
update public.dictionary_entries set uzbek = $rb$axlat$rb$, example_uzbek = $rb$Iltimos - axlatni chiqarib yuboring.$rb$ where id = 460; -- rubbish
update public.dictionary_entries set uzbek = $rb$axlatni chiqarmoq$rb$, example_uzbek = $rb$Men har kechqurun axlatni chiqaraman.$rb$ where id = 461; -- take out the rubbish
update public.dictionary_entries set uzbek = $rb$gullarni sug?ormoq$rb$, example_uzbek = $rb$Gullarni haftada ikki marta sug?oring.$rb$ where id = 462; -- water the plants
update public.dictionary_entries set uzbek = $rb$boqmoq$rb$, example_uzbek = $rb$Itga ovqat berishni unutmang.$rb$ where id = 463; -- feed
update public.dictionary_entries set uzbek = $rb$oʻzgartirmoq$rb$, example_uzbek = $rb$Biz rejamizni oʻzgartirishimiz kerak.$rb$ where id = 199; -- change
update public.dictionary_entries set uzbek = $rb$yoqtirmoq$rb$, example_uzbek = $rb$Men bu qoʻshiqni juda yoqtiraman.$rb$ where id = 205; -- like
update public.dictionary_entries set uzbek = $rb$arzon$rb$, example_uzbek = $rb$Bu poyabzallar arzon.$rb$ where id = 222; -- cheap
update public.dictionary_entries set uzbek = $rb$qimmat$rb$, example_uzbek = $rb$Bu mashina juda qimmat.$rb$ where id = 221; -- expensive
update public.dictionary_entries set uzbek = $rb$sovuq$rb$, example_uzbek = $rb$Bugun tashqarida sovuq.$rb$ where id = 224; -- cold
update public.dictionary_entries set uzbek = $rb$oʻylamoq$rb$, example_uzbek = $rb$Bu fikr haqida nima deb oʻylaysiz?$rb$ where id = 201; -- think
update public.dictionary_entries set uzbek = $rb$bilmoq$rb$, example_uzbek = $rb$Men bu savolning javobini bilaman.$rb$ where id = 202; -- know
update public.dictionary_entries set uzbek = $rb$aqlli$rb$, example_uzbek = $rb$U aqlli qiz.$rb$ where id = 226; -- clever
update public.dictionary_entries set uzbek = $rb$qaror qilmoq$rb$, example_uzbek = $rb$U tibbiyotni oʻrganishga qaror qildi.$rb$ where id = 198; -- decide
update public.dictionary_entries set uzbek = $rb$tanlamoq$rb$, example_uzbek = $rb$Eng yaxshi javobni tanlang.$rb$ where id = 197; -- choose
update public.dictionary_entries set uzbek = $rb$harakat qilmoq$rb$, example_uzbek = $rb$Har doim eng yaxshisini qilishga harakat qiling.$rb$ where id = 196; -- try
update public.dictionary_entries set uzbek = $rb$bo?sh vaqt$rb$, example_uzbek = $rb$Bo?sh vaqtimda kitob o?qiyman.$rb$ where id = 464; -- free time
update public.dictionary_entries set uzbek = $rb$hordiq chiqarmoq$rb$, example_uzbek = $rb$Ishdan keyin musiqa bilan hordiq chiqaraman.$rb$ where id = 465; -- relax
update public.dictionary_entries set uzbek = $rb$ko?rmoq$rb$, example_uzbek = $rb$Biz televizorda futbol ko?ramiz.$rb$ where id = 466; -- watch
update public.dictionary_entries set uzbek = $rb$o?ynamoq$rb$, example_uzbek = $rb$Bolalar hovlida o?ynaydi.$rb$ where id = 467; -- play
update public.dictionary_entries set uzbek = $rb$taklif qilmoq$rb$, example_uzbek = $rb$U bizni tug?ilgan kuniga taklif qildi.$rb$ where id = 468; -- invite
update public.dictionary_entries set uzbek = $rb$ko?chaga chiqmoq$rb$, example_uzbek = $rb$Ular har juma ko?chaga chiqadi.$rb$ where id = 469; -- go out
update public.dictionary_entries set uzbek = $rb$bahramand bo?lmoq$rb$, example_uzbek = $rb$Men ziyofatdan juda bahramand bo?ldim.$rb$ where id = 470; -- enjoy
update public.dictionary_entries set uzbek = $rb$kamdan-kam$rb$, example_uzbek = $rb$U ertalab kamdan-kam televizor ko?radi.$rb$ where id = 471; -- rarely
update public.dictionary_entries set uzbek = $rb$oʻlcham$rb$, example_uzbek = $rb$Sizga qanday oʻlcham kerak?$rb$ where id = 273; -- size
update public.dictionary_entries set uzbek = $rb$hafta$rb$, example_uzbek = $rb$Keyingi hafta bizda imtihonlar bor.$rb$ where id = 256; -- week
update public.dictionary_entries set uzbek = $rb$oy$rb$, example_uzbek = $rb$Bu oy juda band boʻldi.$rb$ where id = 257; -- month
update public.dictionary_entries set uzbek = $rb$yil$rb$, example_uzbek = $rb$Bu yil men ingliz tilini oʻrganmoqchiman.$rb$ where id = 258; -- year
update public.dictionary_entries set uzbek = $rb$ziyofat$rb$, example_uzbek = $rb$Ular tugʻilgan kun ziyofatini uyushtirishdi.$rb$ where id = 277; -- party
update public.dictionary_entries set uzbek = $rb$bozor$rb$, example_uzbek = $rb$Biz bozordan sabzavot sotib olamiz.$rb$ where id = 267; -- market
update public.dictionary_entries set uzbek = $rb$pul$rb$, example_uzbek = $rb$Kelajak uchun pulingizni tejang.$rb$ where id = 264; -- money
update public.dictionary_entries set uzbek = $rb$narx$rb$, example_uzbek = $rb$Nonning narxi oshdi.$rb$ where id = 265; -- price
update public.dictionary_entries set uzbek = $rb$doʻkon$rb$, example_uzbek = $rb$Uyimiz yaqinida doʻkon bor.$rb$ where id = 266; -- shop
update public.dictionary_entries set uzbek = $rb$mehmon$rb$, example_uzbek = $rb$Biz mehmonlarimizni iliq kutib oldik.$rb$ where id = 278; -- guest
update public.dictionary_entries set uzbek = $rb$fikr/gʻoya$rb$, example_uzbek = $rb$Bu ajoyib fikr.$rb$ where id = 282; -- idea
update public.dictionary_entries set uzbek = $rb$muammo$rb$, example_uzbek = $rb$Biz muammoni birgalikda hal qildik.$rb$ where id = 280; -- problem
update public.dictionary_entries set uzbek = $rb$yechim$rb$, example_uzbek = $rb$U yaxshi yechim topdi.$rb$ where id = 281; -- solution
update public.dictionary_entries set uzbek = $rb$kun tartibi$rb$, example_uzbek = $rb$Ertalabki kun tartibim oddiy.$rb$ where id = 472; -- routine
update public.dictionary_entries set uzbek = $rb$erta$rb$, example_uzbek = $rb$U har kuni erta turadi.$rb$ where id = 473; -- early
update public.dictionary_entries set uzbek = $rb$kech$rb$, example_uzbek = $rb$Darsga kechikmang.$rb$ where id = 474; -- late
update public.dictionary_entries set uzbek = $rb$vaqtida$rb$, example_uzbek = $rb$Avtobus vaqtida keldi.$rb$ where id = 475; -- on time
update public.dictionary_entries set uzbek = $rb$bosh$rb$, example_uzbek = $rb$Boshim og?riyapti.$rb$ where id = 476; -- head
update public.dictionary_entries set uzbek = $rb$soch$rb$, example_uzbek = $rb$Uning sochi uzun.$rb$ where id = 477; -- hair
update public.dictionary_entries set uzbek = $rb$yuz$rb$, example_uzbek = $rb$Uning yuzi xursand.$rb$ where id = 478; -- face
update public.dictionary_entries set uzbek = $rb$ko?z$rb$, example_uzbek = $rb$Uning ko?zlari chiroyli.$rb$ where id = 479; -- eye
update public.dictionary_entries set uzbek = $rb$quloq$rb$, example_uzbek = $rb$Musiqa quloq orqali kiradi.$rb$ where id = 480; -- ear
update public.dictionary_entries set uzbek = $rb$burun$rb$, example_uzbek = $rb$Itning buruni qora.$rb$ where id = 481; -- nose
update public.dictionary_entries set uzbek = $rb$ruchka$rb$, example_uzbek = $rb$Ruchkangizni olsam boʻladimi?$rb$ where id = 320; -- pen
update public.dictionary_entries set uzbek = $rb$oʻgʻil bola$rb$, example_uzbek = $rb$Bu oʻgʻil bola mening qoʻshnim.$rb$ where id = 294; -- boy
update public.dictionary_entries set uzbek = $rb$qiz bola$rb$, example_uzbek = $rb$Qiz bola kitob oʻqishni yaxshi koʻradi.$rb$ where id = 295; -- girl
update public.dictionary_entries set uzbek = $rb$daftar$rb$, example_uzbek = $rb$Yangi soʻzlarni daftaringizga yozing.$rb$ where id = 319; -- notebook
update public.dictionary_entries set uzbek = $rb$abzats$rb$, example_uzbek = $rb$Kuningiz haqida qisqa abzats yozing.$rb$ where id = 329; -- paragraph
update public.dictionary_entries set uzbek = $rb$tish yuvmoq$rb$, example_uzbek = $rb$Men har ertalab tishimni yuvaman.$rb$ where id = 332; -- brush teeth
update public.dictionary_entries set uzbek = $rb$shahar markazi$rb$, example_uzbek = $rb$Biz shahar markazida uchrashamiz.$rb$ where id = 313; -- downtown
update public.dictionary_entries set uzbek = $rb$mahalla/atrof$rb$, example_uzbek = $rb$Bu tinch mahalla.$rb$ where id = 314; -- neighborhood
update public.dictionary_entries set uzbek = $rb$qalam$rb$, example_uzbek = $rb$U qalam bilan rasm chizadi.$rb$ where id = 321; -- pencil
update public.dictionary_entries set uzbek = $rb$test/sinov$rb$, example_uzbek = $rb$Ertaga bizda test bor.$rb$ where id = 326; -- test
update public.dictionary_entries set uzbek = $rb$baho/sinf$rb$, example_uzbek = $rb$U testdan yaxshi baho oldi.$rb$ where id = 325; -- grade
update public.dictionary_entries set uzbek = $rb$kutubxona$rb$, example_uzbek = $rb$Men bu kitobni kutubxonadan oldim.$rb$ where id = 327; -- library
update public.dictionary_entries set uzbek = $rb$fan/mavzu$rb$, example_uzbek = $rb$Matematika mening sevimli fanim.$rb$ where id = 324; -- subject
update public.dictionary_entries set uzbek = $rb$lugʻat$rb$, example_uzbek = $rb$Yangi soʻzlarni tekshirish uchun lugʻatdan foydalaning.$rb$ where id = 328; -- dictionary
update public.dictionary_entries set uzbek = $rb$imlo$rb$, example_uzbek = $rb$Topshirishdan oldin imlongizni tekshiring.$rb$ where id = 331; -- spelling
update public.dictionary_entries set uzbek = $rb$grammatika$rb$, example_uzbek = $rb$Ingliz tili grammatikasi qiyin boʻlishi mumkin.$rb$ where id = 330; -- grammar
update public.dictionary_entries set uzbek = $rb$og?iz$rb$, example_uzbek = $rb$Og?izingizni oching.$rb$ where id = 482; -- mouth
update public.dictionary_entries set uzbek = $rb$tish$rb$, example_uzbek = $rb$Tishim og?riyapti.$rb$ where id = 483; -- tooth
update public.dictionary_entries set uzbek = $rb$qo?l (kaft)$rb$, example_uzbek = $rb$Qo?lingizni yuving.$rb$ where id = 484; -- hand
update public.dictionary_entries set uzbek = $rb$qo?l (bilak)$rb$, example_uzbek = $rb$Qo?lim kuchli.$rb$ where id = 485; -- arm
update public.dictionary_entries set uzbek = $rb$oyoq (son)$rb$, example_uzbek = $rb$Bolaning oyoqlari uzun.$rb$ where id = 486; -- leg
update public.dictionary_entries set uzbek = $rb$oyoq (panja)$rb$, example_uzbek = $rb$Oyoqlarim sovuq.$rb$ where id = 487; -- foot
update public.dictionary_entries set uzbek = $rb$barmoq$rb$, example_uzbek = $rb$U barmog?iga uzuk taqadi.$rb$ where id = 488; -- finger
update public.dictionary_entries set uzbek = $rb$quti$rb$, example_uzbek = $rb$Quti og?ir.$rb$ where id = 726; -- box
update public.dictionary_entries set uzbek = $rb$idish yuvmoq$rb$, example_uzbek = $rb$Kechki ovqatdan keyin idish yuvaman.$rb$ where id = 339; -- wash dishes
update public.dictionary_entries set uzbek = $rb$misol$rb$, example_uzbek = $rb$Menga misol keltira olasizmi?$rb$ where id = 374; -- example
update public.dictionary_entries set uzbek = $rb$yoʻl/usul$rb$, example_uzbek = $rb$Bu ingliz tilini oʻrganishning eng yaxshi usuli.$rb$ where id = 368; -- way
update public.dictionary_entries set uzbek = $rb$oʻsmoq$rb$, example_uzbek = $rb$Bahorda oʻsimliklar tez oʻsadi.$rb$ where id = 350; -- grow
update public.dictionary_entries set uzbek = $rb$soat$rb$, example_uzbek = $rb$Dars bir soat davom etadi.$rb$ where id = 371; -- hour
update public.dictionary_entries set uzbek = $rb$qism$rb$, example_uzbek = $rb$Bu darsning eng qiyin qismi.$rb$ where id = 378; -- part
update public.dictionary_entries set uzbek = $rb$saqlamoq$rb$, example_uzbek = $rb$Bu kitobni oʻzingizda saqlashingiz mumkin.$rb$ where id = 353; -- keep
update public.dictionary_entries set uzbek = $rb$hudud/soha$rb$, example_uzbek = $rb$Bu tinch hudud.$rb$ where id = 377; -- area
update public.dictionary_entries set uzbek = $rb$qoʻshiq aytmoq$rb$, example_uzbek = $rb$Bolalar qoʻshiq aytishni yaxshi koʻradi.$rb$ where id = 361; -- sing
update public.dictionary_entries set uzbek = $rb$narsa$rb$, example_uzbek = $rb$Stoldagi u narsa nima?$rb$ where id = 367; -- thing
update public.dictionary_entries set uzbek = $rb$kun$rb$, example_uzbek = $rb$Bugun chiroyli kun.$rb$ where id = 369; -- day
update public.dictionary_entries set uzbek = $rb$uchmoq$rb$, example_uzbek = $rb$Qushlar osmonda uchadi.$rb$ where id = 349; -- fly
update public.dictionary_entries set uzbek = $rb$haydamoq$rb$, example_uzbek = $rb$Otam ishga haydab boradi.$rb$ where id = 346; -- drive
update public.dictionary_entries set uzbek = $rb$sabab$rb$, example_uzbek = $rb$Yoʻqligingizning sababi nima?$rb$ where id = 372; -- reason
update public.dictionary_entries set uzbek = $rb$tayyor$rb$, example_uzbek = $rb$Imtihonga tayyormisiz?$rb$ where id = 392; -- ready
update public.dictionary_entries set uzbek = $rb$tizza$rb$, example_uzbek = $rb$Yugurgandan keyin tizzalarim og?riyapti.$rb$ where id = 489; -- knee
update public.dictionary_entries set uzbek = $rb$kelishgan$rb$, example_uzbek = $rb$Uning eri kelishgan.$rb$ where id = 490; -- handsome
update public.dictionary_entries set uzbek = $rb$oila$rb$, example_uzbek = $rb$Mening oilam Toshkentda yashaydi.$rb$ where id = 2; -- family
update public.dictionary_entries set uzbek = $rb$ona$rb$, example_uzbek = $rb$Onam har kuni kechqurun ovqat pishiradi.$rb$ where id = 13; -- mother
update public.dictionary_entries set uzbek = $rb$ota$rb$, example_uzbek = $rb$Mening otam kasalxonada ishlaydi.$rb$ where id = 12; -- father
update public.dictionary_entries set uzbek = $rb$ota-ona$rb$, example_uzbek = $rb$Ota-onam mening taʼlimimni qoʻllab-quvvatlaydi.$rb$ where id = 16; -- parents
update public.dictionary_entries set uzbek = $rb$aka/uka$rb$, example_uzbek = $rb$Akam mendan katta.$rb$ where id = 14; -- brother
update public.dictionary_entries set uzbek = $rb$opa/singil$rb$, example_uzbek = $rb$Opam Samarqandda yashaydi.$rb$ where id = 15; -- sister
update public.dictionary_entries set uzbek = $rb$buvi$rb$, example_uzbek = $rb$Buvim ajoyib hikoyalar aytib beradi.$rb$ where id = 19; -- grandmother
update public.dictionary_entries set uzbek = $rb$bobo$rb$, example_uzbek = $rb$Bobom bu daraxtni ekkan.$rb$ where id = 20; -- grandfather
update public.dictionary_entries set uzbek = $rb$oʻgʻil$rb$, example_uzbek = $rb$Ularning oʻgʻli akademiyada oʻqiydi.$rb$ where id = 17; -- son
update public.dictionary_entries set uzbek = $rb$qiz$rb$, example_uzbek = $rb$Uning qizi juda isteʼdodli.$rb$ where id = 18; -- daughter
update public.dictionary_entries set uzbek = $rb$kattalar/voyaga yetgan$rb$, example_uzbek = $rb$Bu xonaga faqat kattalar kirishi mumkin.$rb$ where id = 296; -- adult
update public.dictionary_entries set uzbek = $rb$amaki/tog'a$rb$, example_uzbek = $rb$Amakim har yozda bizga tashrif buyuradi.$rb$ where id = 298; -- uncle
update public.dictionary_entries set uzbek = $rb$xotin$rb$, example_uzbek = $rb$Uning xotini bankda ishlaydi.$rb$ where id = 22; -- wife
update public.dictionary_entries set uzbek = $rb$er$rb$, example_uzbek = $rb$Uning eri oʻqituvchi.$rb$ where id = 21; -- husband
update public.dictionary_entries set uzbek = $rb$metro$rb$, example_uzbek = $rb$Men ishga metroda boraman.$rb$ where id = 304; -- subway
update public.dictionary_entries set uzbek = $rb$taksi$rb$, example_uzbek = $rb$Biz aeroportga taksida bordik.$rb$ where id = 303; -- taxi
update public.dictionary_entries set uzbek = $rb$mototsikl$rb$, example_uzbek = $rb$U maktabga mototsiklda boradi.$rb$ where id = 305; -- motorcycle
update public.dictionary_entries set uzbek = $rb$qarindosh$rb$, example_uzbek = $rb$Toʻyga koʻplab qarindoshlar keldi.$rb$ where id = 25; -- relative
update public.dictionary_entries set uzbek = $rb$turmush qurish$rb$, example_uzbek = $rb$Ularning turmush qurishi yozda nishonlandi.$rb$ where id = 26; -- marriage
update public.dictionary_entries set uzbek = $rb$sevmoq$rb$, example_uzbek = $rb$U oilasini juda yaxshi koʻradi.$rb$ where id = 121; -- love
update public.dictionary_entries set uzbek = $rb$doʻst$rb$, example_uzbek = $rb$U mening eng yaqin doʻstim.$rb$ where id = 23; -- friend
update public.dictionary_entries set uzbek = $rb$koʻrsatmoq$rb$, example_uzbek = $rb$Menga yoʻlni koʻrsata olasizmi?$rb$ where id = 360; -- show
update public.dictionary_entries set uzbek = $rb$transport$rb$, example_uzbek = $rb$Bu shaharda jamoat transporti juda yaxshi.$rb$ where id = 301; -- transportation
update public.dictionary_entries set uzbek = $rb$xona$rb$, example_uzbek = $rb$Mening xonam kichik, lekin qulay.$rb$ where id = 46; -- room
update public.dictionary_entries set uzbek = $rb$oshxona$rb$, example_uzbek = $rb$Onam oshxonada ovqat pishirmoqda.$rb$ where id = 41; -- kitchen
update public.dictionary_entries set uzbek = $rb$bogʻ$rb$, example_uzbek = $rb$Bogʻda koʻp gullar bor.$rb$ where id = 53; -- garden
update public.dictionary_entries set uzbek = $rb$tom$rb$, example_uzbek = $rb$Qor tomni qoplab oldi.$rb$ where id = 54; -- roof
update public.dictionary_entries set uzbek = $rb$eshik$rb$, example_uzbek = $rb$Iltimos, eshikni yoping.$rb$ where id = 47; -- door
update public.dictionary_entries set uzbek = $rb$deraza$rb$, example_uzbek = $rb$Toza havo uchun derazani oching.$rb$ where id = 48; -- window
update public.dictionary_entries set uzbek = $rb$mashhur$rb$, example_uzbek = $rb$Bu qoʻshiq juda mashhur.$rb$ where id = 396; -- popular
update public.dictionary_entries set uzbek = $rb$stol$rb$, example_uzbek = $rb$Kitoblarni stol ustiga qoʻying.$rb$ where id = 49; -- table
update public.dictionary_entries set uzbek = $rb$stul$rb$, example_uzbek = $rb$Iltimos, shu stulga oʻtiring.$rb$ where id = 50; -- chair
update public.dictionary_entries set uzbek = $rb$krovat$rb$, example_uzbek = $rb$Bola krovatda uxlamoqda.$rb$ where id = 51; -- bed
update public.dictionary_entries set uzbek = $rb$uy$rb$, example_uzbek = $rb$Ular yangi uy sotib olishdi.$rb$ where id = 45; -- house
update public.dictionary_entries set uzbek = $rb$olma$rb$, example_uzbek = $rb$U qizil olma yedi.$rb$ where id = 34; -- apple
update public.dictionary_entries set uzbek = $rb$non$rb$, example_uzbek = $rb$Yangi non ajoyib hid beradi.$rb$ where id = 27; -- bread
update public.dictionary_entries set uzbek = $rb$guruch$rb$, example_uzbek = $rb$Guruch Oʻzbekistonda keng tarqalgan ovqat.$rb$ where id = 30; -- rice
update public.dictionary_entries set uzbek = $rb$goʻsht$rb$, example_uzbek = $rb$Bozordan yangi goʻsht sotib oldik.$rb$ where id = 31; -- meat
update public.dictionary_entries set uzbek = $rb$tuxum$rb$, example_uzbek = $rb$U nonushta uchun ikkita tuxum qovurdi.$rb$ where id = 38; -- egg
update public.dictionary_entries set uzbek = $rb$shoʻrva$rb$, example_uzbek = $rb$Issiq shoʻrva qish uchun juda mos.$rb$ where id = 39; -- soup
update public.dictionary_entries set uzbek = $rb$shakar$rb$, example_uzbek = $rb$Juda koʻp shakar solmang.$rb$ where id = 36; -- sugar
update public.dictionary_entries set uzbek = $rb$tuz$rb$, example_uzbek = $rb$Bu shoʻrvaga koʻproq tuz kerak.$rb$ where id = 37; -- salt
update public.dictionary_entries set uzbek = $rb$pishirmoq$rb$, example_uzbek = $rb$Onam mazali ovqat pishiradi.$rb$ where id = 179; -- cook
update public.dictionary_entries set uzbek = $rb$mazali$rb$, example_uzbek = $rb$Bu tort mazali.$rb$ where id = 42; -- delicious
update public.dictionary_entries set uzbek = $rb$och$rb$, example_uzbek = $rb$Men hozir juda ochman.$rb$ where id = 43; -- hungry
update public.dictionary_entries set uzbek = $rb$chanqagan$rb$, example_uzbek = $rb$U yugurgandan keyin chanqagan edi.$rb$ where id = 44; -- thirsty
update public.dictionary_entries set uzbek = $rb$xavfsiz$rb$, example_uzbek = $rb$Bu hudud juda xavfsiz.$rb$ where id = 393; -- safe
update public.dictionary_entries set uzbek = $rb$suv$rb$, example_uzbek = $rb$Har kuni koʻproq suv iching.$rb$ where id = 28; -- water
update public.dictionary_entries set uzbek = $rb$choy$rb$, example_uzbek = $rb$Har ovqatdan keyin choy ichamiz.$rb$ where id = 35; -- tea
update public.dictionary_entries set uzbek = $rb$sut$rb$, example_uzbek = $rb$Bolalar har kuni sut ichishlari kerak.$rb$ where id = 29; -- milk
update public.dictionary_entries set uzbek = $rb$ichmoq$rb$, example_uzbek = $rb$Mashq qilishdan oldin suv iching.$rb$ where id = 175; -- drink
update public.dictionary_entries set uzbek = $rb$uxlamoq$rb$, example_uzbek = $rb$Bolalarga yetarli uyqu kerak.$rb$ where id = 176; -- sleep
update public.dictionary_entries set uzbek = $rb$unutmoq$rb$, example_uzbek = $rb$Uy vazifangizni unutmang.$rb$ where id = 158; -- forget
update public.dictionary_entries set uzbek = $rb$eslamoq$rb$, example_uzbek = $rb$Men doim uning tugʻilgan kunini eslayman.$rb$ where id = 157; -- remember
update public.dictionary_entries set uzbek = $rb$boshlamoq$rb$, example_uzbek = $rb$Dars soat toʻqqizda boshlanadi.$rb$ where id = 189; -- start
update public.dictionary_entries set uzbek = $rb$tugatmoq$rb$, example_uzbek = $rb$Kechki ovqatdan oldin ishingizni tugating.$rb$ where id = 190; -- finish
update public.dictionary_entries set uzbek = $rb$yordam bermoq$rb$, example_uzbek = $rb$Bu vazifada menga yordam bera olasizmi?$rb$ where id = 191; -- help
update public.dictionary_entries set uzbek = $rb$kutmoq$rb$, example_uzbek = $rb$Iltimos, bir necha daqiqa kuting.$rb$ where id = 192; -- wait
update public.dictionary_entries set uzbek = $rb$tinglamoq$rb$, example_uzbek = $rb$Oʻqituvchini diqqat bilan tingla.$rb$ where id = 160; -- listen
update public.dictionary_entries set uzbek = $rb$oʻtirmoq$rb$, example_uzbek = $rb$Iltimos, oʻtiring.$rb$ where id = 362; -- sit
update public.dictionary_entries set uzbek = $rb$tashrif buyurmoq$rb$, example_uzbek = $rb$Oʻtgan hafta biz qarindoshlarimizga tashrif buyurdik.$rb$ where id = 279; -- visit
update public.dictionary_entries set uzbek = $rb$hobbi$rb$, example_uzbek = $rb$Ovqat pishirish ajoyib hobbi.$rb$ where id = 142; -- hobby
update public.dictionary_entries set uzbek = $rb$odatda$rb$, example_uzbek = $rb$Men odatda erta uygʻonaman.$rb$ where id = 240; -- usually
update public.dictionary_entries set uzbek = $rb$doim$rb$, example_uzbek = $rb$U doim vaqtida keladi.$rb$ where id = 236; -- always
update public.dictionary_entries set uzbek = $rb$tez-tez$rb$, example_uzbek = $rb$Biz dam olish kunlari tez-tez uchrashamiz.$rb$ where id = 238; -- often
update public.dictionary_entries set uzbek = $rb$baʼzan$rb$, example_uzbek = $rb$Baʼzan men kech tunda oʻqiyman.$rb$ where id = 239; -- sometimes
update public.dictionary_entries set uzbek = $rb$hech qachon$rb$, example_uzbek = $rb$U hech qachon taslim boʻlmaydi.$rb$ where id = 237; -- never
update public.dictionary_entries set uzbek = $rb$charchagan$rb$, example_uzbek = $rb$Uzoq kundan keyin men charchaganman.$rb$ where id = 117; -- tired
update public.dictionary_entries set uzbek = $rb$qorongʻi$rb$, example_uzbek = $rb$Qishda erta qorongʻi tushadi.$rb$ where id = 386; -- dark
update public.dictionary_entries set uzbek = $rb$qisqa$rb$, example_uzbek = $rb$Uning sochi qisqa.$rb$ where id = 209; -- short
update public.dictionary_entries set uzbek = $rb$chuqur$rb$, example_uzbek = $rb$Daryo bu yerda juda chuqur.$rb$ where id = 385; -- deep
update public.dictionary_entries set uzbek = $rb$eski/keksa$rb$, example_uzbek = $rb$Bu eski bino.$rb$ where id = 213; -- old
update public.dictionary_entries set uzbek = $rb$kuchli$rb$, example_uzbek = $rb$U kuchli va sogʻlom.$rb$ where id = 133; -- strong
update public.dictionary_entries set uzbek = $rb$zaif$rb$, example_uzbek = $rb$Kasallikdan keyin u zaif his qildi.$rb$ where id = 134; -- weak
update public.dictionary_entries set uzbek = $rb$mehribon$rb$, example_uzbek = $rb$U hamma bilan doim mehribon.$rb$ where id = 227; -- kind
update public.dictionary_entries set uzbek = $rb$kulgili$rb$, example_uzbek = $rb$U juda kulgili latifa aytdi.$rb$ where id = 231; -- funny
update public.dictionary_entries set uzbek = $rb$jim/osoyishta$rb$, example_uzbek = $rb$Kutubxonada iltimos jim boʻling.$rb$ where id = 234; -- quiet
update public.dictionary_entries set uzbek = $rb$halol$rb$, example_uzbek = $rb$Halol odam doim haqiqatni aytadi.$rb$ where id = 228; -- honest
update public.dictionary_entries set uzbek = $rb$xushmuomala$rb$, example_uzbek = $rb$Mehmonlaringiz bilan doim xushmuomala boʻling.$rb$ where id = 230; -- polite
update public.dictionary_entries set uzbek = $rb$botir$rb$, example_uzbek = $rb$Oʻt oʻchiruvchi juda botir edi.$rb$ where id = 229; -- brave
update public.dictionary_entries set uzbek = $rb$vaqt$rb$, example_uzbek = $rb$Bizda koʻp vaqt yoʻq.$rb$ where id = 259; -- time
update public.dictionary_entries set uzbek = $rb$jamoa$rb$, example_uzbek = $rb$Bizning jamoamiz oʻyinda gʻalaba qozondi.$rb$ where id = 376; -- team
update public.dictionary_entries set uzbek = $rb$guruh$rb$, example_uzbek = $rb$Guruhingiz bilan ishlang.$rb$ where id = 375; -- group
update public.dictionary_entries set uzbek = $rb$bugun$rb$, example_uzbek = $rb$Bugun bizda imtihon bor.$rb$ where id = 244; -- today
update public.dictionary_entries set uzbek = $rb$ertaga$rb$, example_uzbek = $rb$Ertaga maktabda koʻrishguncha.$rb$ where id = 245; -- tomorrow
update public.dictionary_entries set uzbek = $rb$kecha$rb$, example_uzbek = $rb$Kecha biz film koʻrdik.$rb$ where id = 246; -- yesterday
update public.dictionary_entries set uzbek = $rb$hozir$rb$, example_uzbek = $rb$Men hozir bandman.$rb$ where id = 247; -- now
update public.dictionary_entries set uzbek = $rb$ertalab$rb$, example_uzbek = $rb$Men har ertalab mashq qilaman.$rb$ where id = 252; -- morning
update public.dictionary_entries set uzbek = $rb$tushdan keyin$rb$, example_uzbek = $rb$Bugun tushdan keyin bizda yigʻilish bor.$rb$ where id = 253; -- afternoon
update public.dictionary_entries set uzbek = $rb$kechqurun$rb$, example_uzbek = $rb$U har kuni kechqurun kitob oʻqiydi.$rb$ where id = 254; -- evening
update public.dictionary_entries set uzbek = $rb$tun$rb$, example_uzbek = $rb$Tunda yulduzlar yorqin boʻladi.$rb$ where id = 255; -- night
update public.dictionary_entries set uzbek = $rb$qulay$rb$, example_uzbek = $rb$Bu stul juda qulay.$rb$ where id = 395; -- comfortable
update public.dictionary_entries set uzbek = $rb$poytaxt$rb$, example_uzbek = $rb$Toshkent Oʻzbekistonning poytaxti.$rb$ where id = 312; -- capital
update public.dictionary_entries set uzbek = $rb$veb-sayt$rb$, example_uzbek = $rb$Koʻproq maʼlumot uchun veb-saytimizga tashrif buyuring.$rb$ where id = 89; -- website
update public.dictionary_entries set uzbek = $rb$xola/amma$rb$, example_uzbek = $rb$Xolam Samarqandda yashaydi.$rb$ where id = 299; -- aunt
update public.dictionary_entries set uzbek = $rb$amakivachcha/xolavachcha$rb$, example_uzbek = $rb$Amakivachcham universitetda oʻqiydi.$rb$ where id = 300; -- cousin
update public.dictionary_entries set uzbek = $rb$chaqaloq$rb$, example_uzbek = $rb$Chaqaloq uxlayapti.$rb$ where id = 293; -- baby
update public.dictionary_entries set uzbek = $rb$salomatlik$rb$, example_uzbek = $rb$Salomatlik puldan muhimroq.$rb$ where id = 123; -- health
update public.dictionary_entries set uzbek = $rb$isitma$rb$, example_uzbek = $rb$Bolada yuqori isitma bor.$rb$ where id = 129; -- fever
update public.dictionary_entries set uzbek = $rb$bosh ogʻrigʻi$rb$, example_uzbek = $rb$Bugun mening bosh ogʻrigʻim bor.$rb$ where id = 130; -- headache
update public.dictionary_entries set uzbek = $rb$ogʻriq$rb$, example_uzbek = $rb$Uning oyogʻida ogʻriq bor edi.$rb$ where id = 128; -- pain
update public.dictionary_entries set uzbek = $rb$dori$rb$, example_uzbek = $rb$Bu dorini ovqatdan keyin iching.$rb$ where id = 127; -- medicine
update public.dictionary_entries set uzbek = $rb$shifokor$rb$, example_uzbek = $rb$Shifokor bemorni koʻrikdan oʻtkazdi.$rb$ where id = 124; -- doctor
update public.dictionary_entries set uzbek = $rb$hamshira$rb$, example_uzbek = $rb$Hamshira uning qon bosimini tekshirdi.$rb$ where id = 125; -- nurse
update public.dictionary_entries set uzbek = $rb$mashq qilmoq$rb$, example_uzbek = $rb$Sogʻlom boʻlish uchun har ertalab mashq qiling.$rb$ where id = 131; -- exercise
update public.dictionary_entries set uzbek = $rb$javob$rb$, example_uzbek = $rb$Uning javobi toʻgʻri edi.$rb$ where id = 151; -- answer
update public.dictionary_entries set uzbek = $rb$bilim$rb$, example_uzbek = $rb$Kitob oʻqish bilimingizni oshiradi.$rb$ where id = 149; -- knowledge
update public.dictionary_entries set uzbek = $rb$imtihon$rb$, example_uzbek = $rb$Imtihon keyingi hafta boʻladi.$rb$ where id = 148; -- exam
update public.dictionary_entries set uzbek = $rb$sindirmoq$rb$, example_uzbek = $rb$Ehtiyot boʻling, oynani sindirmang.$rb$ where id = 345; -- break
update public.dictionary_entries set uzbek = $rb$yiqilmoq$rb$, example_uzbek = $rb$Muzda yiqilib tushmaslikka ehtiyot boʻling.$rb$ where id = 347; -- fall
update public.dictionary_entries set uzbek = $rb$olmoq$rb$, example_uzbek = $rb$Bu kitobni oʻzingiz bilan oling.$rb$ where id = 184; -- take
update public.dictionary_entries set uzbek = $rb$bermoq$rb$, example_uzbek = $rb$U unga chiroyli sovgʻa berdi.$rb$ where id = 183; -- give
update public.dictionary_entries set uzbek = $rb$ko?zoynak$rb$, example_uzbek = $rb$U ko?zoynak taqadi.$rb$ where id = 491; -- glasses
update public.dictionary_entries set uzbek = $rb$soqol$rb$, example_uzbek = $rb$Amakimning soqoli bor.$rb$ where id = 492; -- beard
update public.dictionary_entries set uzbek = $rb$tabassum$rb$, example_uzbek = $rb$Uning tabassumi iliq.$rb$ where id = 493; -- smile
update public.dictionary_entries set uzbek = $rb$aqlli$rb$, example_uzbek = $rb$Opam juda aqlli.$rb$ where id = 494; -- smart
update public.dictionary_entries set uzbek = $rb$jiddiy$rb$, example_uzbek = $rb$U jiddiy talaba.$rb$ where id = 495; -- serious
update public.dictionary_entries set uzbek = $rb$uyatchan$rb$, example_uzbek = $rb$Uyalmang - ovoz chiqarib gapiring.$rb$ where id = 496; -- shy
update public.dictionary_entries set uzbek = $rb$dangasa$rb$, example_uzbek = $rb$Mushugim dangasa.$rb$ where id = 497; -- lazy
update public.dictionary_entries set uzbek = $rb$saxiy$rb$, example_uzbek = $rb$Xolam juda saxiy.$rb$ where id = 498; -- generous
update public.dictionary_entries set uzbek = $rb$yakshanba$rb$, example_uzbek = $rb$Oila yakshanba kuni yig?iladi.$rb$ where id = 509; -- Sunday
update public.dictionary_entries set uzbek = $rb$dam olish kunlari$rb$, example_uzbek = $rb$Biz dam olish kunlari tez-tez uchrashamiz.$rb$ where id = 510; -- weekend
update public.dictionary_entries set uzbek = $rb$tug?ilgan kun$rb$, example_uzbek = $rb$Tug?ilgan kunim martda.$rb$ where id = 511; -- birthday
update public.dictionary_entries set uzbek = $rb$kalendar$rb$, example_uzbek = $rb$Iltimos - kalendarni tekshiring.$rb$ where id = 512; -- calendar
update public.dictionary_entries set uzbek = $rb$sana$rb$, example_uzbek = $rb$Bugun sana necha?$rb$ where id = 513; -- date
update public.dictionary_entries set uzbek = $rb$pech (kabina)$rb$, example_uzbek = $rb$Non pechda.$rb$ where id = 514; -- oven
update public.dictionary_entries set uzbek = $rb$mikrotolqinli pech$rb$, example_uzbek = $rb$Sho?rvani mikrotolqinli pechda isiting.$rb$ where id = 515; -- microwave
update public.dictionary_entries set uzbek = $rb$chang yutgich$rb$, example_uzbek = $rb$Chang yutgich shovqinli.$rb$ where id = 516; -- vacuum cleaner
update public.dictionary_entries set uzbek = $rb$konditsioner$rb$, example_uzbek = $rb$Konditsioner buzilgan.$rb$ where id = 517; -- air conditioner
update public.dictionary_entries set uzbek = $rb$ventilyator$rb$, example_uzbek = $rb$Iltimos - ventilyatorni yoqing.$rb$ where id = 518; -- fan
update public.dictionary_entries set uzbek = $rb$isitgich$rb$, example_uzbek = $rb$Isitgich xonani iliq ushlab turadi.$rb$ where id = 519; -- heater
update public.dictionary_entries set uzbek = $rb$idish yuvish mashinasi$rb$, example_uzbek = $rb$Biz idish yuvish mashinasi sotib oldik.$rb$ where id = 520; -- dishwasher
update public.dictionary_entries set uzbek = $rb$sovun$rb$, example_uzbek = $rb$Qo?lingizni sovun bilan yuving.$rb$ where id = 521; -- soap
update public.dictionary_entries set uzbek = $rb$taroq$rb$, example_uzbek = $rb$Taroq qayerda?$rb$ where id = 522; -- comb
update public.dictionary_entries set uzbek = $rb$tish cho?tkasi$rb$, example_uzbek = $rb$Tish cho?tkangizni har uch oyda almashtiring.$rb$ where id = 523; -- toothbrush
update public.dictionary_entries set uzbek = $rb$tarelka$rb$, example_uzbek = $rb$Ovqatni tarelkaga soling.$rb$ where id = 524; -- plate
update public.dictionary_entries set uzbek = $rb$kosa$rb$, example_uzbek = $rb$U bir kosa sho?rva ichdi.$rb$ where id = 525; -- bowl
update public.dictionary_entries set uzbek = $rb$qoshiq$rb$, example_uzbek = $rb$Chaqaloqqa qoshiq kerak.$rb$ where id = 526; -- spoon
update public.dictionary_entries set uzbek = $rb$vilka$rb$, example_uzbek = $rb$Salat uchun vilka ishlating.$rb$ where id = 527; -- fork
update public.dictionary_entries set uzbek = $rb$pichoq$rb$, example_uzbek = $rb$Pichoqdan ehtiyot bo?ling.$rb$ where id = 528; -- knife
update public.dictionary_entries set uzbek = $rb$ijarachi$rb$, example_uzbek = $rb$Ijarachi har oy ijara pulini to?laydi.$rb$ where id = 529; -- tenant
update public.dictionary_entries set uzbek = $rb$garov puli$rb$, example_uzbek = $rb$Bir oylik garov puli to?laysiz.$rb$ where id = 530; -- deposit
update public.dictionary_entries set uzbek = $rb$mebellangan$rb$, example_uzbek = $rb$Kvartira mebellangan holda topshiriladi.$rb$ where id = 531; -- furnished
update public.dictionary_entries set uzbek = $rb$ko?chib kelmoq$rb$, example_uzbek = $rb$Biz o?tgan oy ko?chib kelganmiz.$rb$ where id = 532; -- move in
update public.dictionary_entries set uzbek = $rb$kommunal to?lovlar$rb$, example_uzbek = $rb$Kommunal to?lovlar ijara ichida.$rb$ where id = 533; -- utilities
update public.dictionary_entries set uzbek = $rb$xonadosh$rb$, example_uzbek = $rb$Xonadoshim talaba.$rb$ where id = 534; -- flatmate
update public.dictionary_entries set uzbek = $rb$yashamoq$rb$, example_uzbek = $rb$Bobom va buvim qishloqda yashaydi.$rb$ where id = 535; -- live
update public.dictionary_entries set uzbek = $rb$quymoq$rb$, example_uzbek = $rb$Choy piyolaga quying.$rb$ where id = 536; -- pour
update public.dictionary_entries set uzbek = $rb$aralashtirmoq$rb$, example_uzbek = $rb$Tuxum va sutni aralashtiring.$rb$ where id = 537; -- mix
update public.dictionary_entries set uzbek = $rb$qo?shmoq$rb$, example_uzbek = $rb$Sho?rvaga ozgina tuz qo?shing.$rb$ where id = 538; -- add
update public.dictionary_entries set uzbek = $rb$isitmoq$rb$, example_uzbek = $rb$Sutni chaqaloq uchun isiting.$rb$ where id = 539; -- heat
update public.dictionary_entries set uzbek = $rb$masalliqlar$rb$, example_uzbek = $rb$Pishirishdan oldin masalliqlarni o?qing.$rb$ where id = 540; -- ingredient
update public.dictionary_entries set uzbek = $rb$choychaqa$rb$, example_uzbek = $rb$U ofitsiantga choychaqa qoldirdi.$rb$ where id = 541; -- tip
update public.dictionary_entries set uzbek = $rb$band qilmoq$rb$, example_uzbek = $rb$Ikki kishiga stol band qildim.$rb$ where id = 542; -- reserve
update public.dictionary_entries set uzbek = $rb$mijoz$rb$, example_uzbek = $rb$Mijoz doim haq.$rb$ where id = 543; -- customer
update public.dictionary_entries set uzbek = $rb$shirinlik$rb$, example_uzbek = $rb$Shirinlik nima bo?ladi?$rb$ where id = 544; -- dessert
update public.dictionary_entries set uzbek = $rb$salvetka$rb$, example_uzbek = $rb$Iltimos - salvetkalar olib keling.$rb$ where id = 545; -- napkin
update public.dictionary_entries set uzbek = $rb$bank$rb$, example_uzbek = $rb$Bank soat to?qqizda ochiladi.$rb$ where id = 546; -- bank
update public.dictionary_entries set uzbek = $rb$mehmonxona (hotel)$rb$, example_uzbek = $rb$Mehmonxona bekat yaqinida.$rb$ where id = 547; -- hotel
update public.dictionary_entries set uzbek = $rb$masjid$rb$, example_uzbek = $rb$Masjid chiroyli.$rb$ where id = 548; -- mosque
update public.dictionary_entries set uzbek = $rb$kinoteatr$rb$, example_uzbek = $rb$Biz juma kunlari kinoteatrga boramiz.$rb$ where id = 549; -- cinema
update public.dictionary_entries set uzbek = $rb$bino$rb$, example_uzbek = $rb$O?sha bino juda eski.$rb$ where id = 550; -- building
update public.dictionary_entries set uzbek = $rb$zavod$rb$, example_uzbek = $rb$Dodam zavodda ishlaydi.$rb$ where id = 551; -- factory
update public.dictionary_entries set uzbek = $rb$bog? (shahar)$rb$, example_uzbek = $rb$Bolalar bog?da o?ynaydi.$rb$ where id = 552; -- park
update public.dictionary_entries set uzbek = $rb$o?yin maydonchasi$rb$, example_uzbek = $rb$Bolalar o?yin maydonchasidas.$rb$ where id = 553; -- playground
update public.dictionary_entries set uzbek = $rb$burchak$rb$, example_uzbek = $rb$Do?kon burchakda.$rb$ where id = 554; -- corner
update public.dictionary_entries set uzbek = $rb$orasida$rb$, example_uzbek = $rb$Bank maktab va bog? orasida.$rb$ where id = 555; -- between
update public.dictionary_entries set uzbek = $rb$qarama-qarshi$rb$, example_uzbek = $rb$Dorixona bozorning qarama-qarshisida.$rb$ where id = 556; -- opposite
update public.dictionary_entries set uzbek = $rb$yaqin$rb$, example_uzbek = $rb$Biz maktabga yaqin yashaymiz.$rb$ where id = 557; -- near
update public.dictionary_entries set uzbek = $rb$chap$rb$, example_uzbek = $rb$Burchakda chapga buriling.$rb$ where id = 558; -- left
update public.dictionary_entries set uzbek = $rb$o?ng$rb$, example_uzbek = $rb$Bank o?ngda.$rb$ where id = 559; -- right
update public.dictionary_entries set uzbek = $rb$to?g?ri$rb$, example_uzbek = $rb$Ikki daqiqa to?g?ri yuring.$rb$ where id = 560; -- straight
update public.dictionary_entries set uzbek = $rb$shaharcha$rb$, example_uzbek = $rb$Bobom va buvim kichik shaharchada yashaydi.$rb$ where id = 561; -- town
update public.dictionary_entries set uzbek = $rb$maydon$rb$, example_uzbek = $rb$Maydon odamlarga to?la.$rb$ where id = 562; -- square
update public.dictionary_entries set uzbek = $rb$avtobus bekati$rb$, example_uzbek = $rb$Avtobus bekatida kuting.$rb$ where id = 563; -- bus stop
update public.dictionary_entries set uzbek = $rb$avtostoyanka$rb$, example_uzbek = $rb$Mehmonxona ortida bepul avtostoyanka.$rb$ where id = 564; -- parking
update public.dictionary_entries set uzbek = $rb$shovqin$rb$, example_uzbek = $rb$Transport shovqini baland.$rb$ where id = 565; -- noise
update public.dictionary_entries set uzbek = $rb$olomon$rb$, example_uzbek = $rb$Katta olomon o?yinni tomosha qildi.$rb$ where id = 566; -- crowd
update public.dictionary_entries set uzbek = $rb$markaz$rb$, example_uzbek = $rb$Shahar markazi band.$rb$ where id = 567; -- center
update public.dictionary_entries set uzbek = $rb$naqd pul$rb$, example_uzbek = $rb$Naqd pulmi yoki kartami to?laysiz?$rb$ where id = 568; -- cash
update public.dictionary_entries set uzbek = $rb$karta$rb$, example_uzbek = $rb$Karta bilan to?lasam bo?ladimi?$rb$ where id = 569; -- card
update public.dictionary_entries set uzbek = $rb$hisob (bank)$rb$, example_uzbek = $rb$Bank hisobini oching.$rb$ where id = 570; -- account
update public.dictionary_entries set uzbek = $rb$chek$rb$, example_uzbek = $rb$Iltimos - chekni saqlang.$rb$ where id = 571; -- receipt
update public.dictionary_entries set uzbek = $rb$chegirma$rb$, example_uzbek = $rb$Talabalarga chegirma qilinadi.$rb$ where id = 572; -- discount
update public.dictionary_entries set uzbek = $rb$savdo / chegirma$rb$, example_uzbek = $rb$Do?konda katta savdo bo?lmoqda.$rb$ where id = 573; -- sale
update public.dictionary_entries set uzbek = $rb$turmoq (narxi)$rb$, example_uzbek = $rb$Bu qancha turadi?$rb$ where id = 574; -- cost
update public.dictionary_entries set uzbek = $rb$boy$rb$, example_uzbek = $rb$U boy odam.$rb$ where id = 575; -- rich
update public.dictionary_entries set uzbek = $rb$kambag?al$rb$, example_uzbek = $rb$Oila juda kambag?al edi.$rb$ where id = 576; -- poor
update public.dictionary_entries set uzbek = $rb$do?kon$rb$, example_uzbek = $rb$Do?kon soat sakkizda yopiladi.$rb$ where id = 577; -- store
update public.dictionary_entries set uzbek = $rb$supermarket$rb$, example_uzbek = $rb$Biz supermarketdan ovqat sotib olamiz.$rb$ where id = 578; -- supermarket
update public.dictionary_entries set uzbek = $rb$savdo markazi$rb$, example_uzbek = $rb$Yangi savdo markazi juda katta.$rb$ where id = 579; -- mall
update public.dictionary_entries set uzbek = $rb$nonvoyxona$rb$, example_uzbek = $rb$Nonvoyxona erta ochiladi.$rb$ where id = 580; -- bakery
update public.dictionary_entries set uzbek = $rb$dorixona$rb$, example_uzbek = $rb$Dorixona 24 soat ochiq.$rb$ where id = 581; -- pharmacy
update public.dictionary_entries set uzbek = $rb$xarid qilish$rb$, example_uzbek = $rb$Men shanba kunlari xarid qilishni yaxshi ko?raman.$rb$ where id = 582; -- shopping
update public.dictionary_entries set uzbek = $rb$paket / sumka$rb$, example_uzbek = $rb$Iltimos - paket bera olasizmi?$rb$ where id = 583; -- bag
update public.dictionary_entries set uzbek = $rb$savatcha$rb$, example_uzbek = $rb$Olmalarni savatchaga soling.$rb$ where id = 584; -- basket
update public.dictionary_entries set uzbek = $rb$onlayn$rb$, example_uzbek = $rb$Men ko?pincha onlayn xarid qilaman.$rb$ where id = 585; -- online
update public.dictionary_entries set uzbek = $rb$yetkazib berish$rb$, example_uzbek = $rb$Katta buyurtmalarga bepul yetkazib berish.$rb$ where id = 586; -- delivery
update public.dictionary_entries set uzbek = $rb$yupqa / ingichka$rb$, example_uzbek = $rb$Kitob yupqa.$rb$ where id = 587; -- thin
update public.dictionary_entries set uzbek = $rb$mehnatkash$rb$, example_uzbek = $rb$O?zbek xalqi mehnatkash.$rb$ where id = 588; -- hardworking
update public.dictionary_entries set uzbek = $rb$bola (informal)$rb$, example_uzbek = $rb$Bolalar hovlida.$rb$ where id = 589; -- kid
update public.dictionary_entries set uzbek = $rb$inson$rb$, example_uzbek = $rb$Insonlarga suv kerak.$rb$ where id = 590; -- human
update public.dictionary_entries set uzbek = $rb$juftlik$rb$, example_uzbek = $rb$Ular yosh juftlik.$rb$ where id = 591; -- couple
update public.dictionary_entries set uzbek = $rb$begona odam$rb$, example_uzbek = $rb$Begona odamlar bilan gaplashmang.$rb$ where id = 592; -- stranger
update public.dictionary_entries set uzbek = $rb$avlod$rb$, example_uzbek = $rb$Yosh avlod tez o?rganadi.$rb$ where id = 593; -- generation
update public.dictionary_entries set uzbek = $rb$kasal$rb$, example_uzbek = $rb$Ukam bugun kasal.$rb$ where id = 594; -- sick
update public.dictionary_entries set uzbek = $rb$sog?lom$rb$, example_uzbek = $rb$Sog?lom ovqat yeng.$rb$ where id = 595; -- healthy
update public.dictionary_entries set uzbek = $rb$yo?tal$rb$, example_uzbek = $rb$Uning yo?tali kuchli.$rb$ where id = 596; -- cough
update public.dictionary_entries set uzbek = $rb$og?rimoq$rb$, example_uzbek = $rb$Tishim og?riyapti.$rb$ where id = 597; -- hurt
update public.dictionary_entries set uzbek = $rb$kasallik$rb$, example_uzbek = $rb$Kasallik har doim jiddiy bo?lmaydi.$rb$ where id = 598; -- illness
update public.dictionary_entries set uzbek = $rb$allergiya$rb$, example_uzbek = $rb$Menda changga allergiya bor.$rb$ where id = 599; -- allergy
update public.dictionary_entries set uzbek = $rb$kasallik (xastalik)$rb$, example_uzbek = $rb$Bu kasallik tez tarqaladi.$rb$ where id = 600; -- disease
update public.dictionary_entries set uzbek = $rb$dori tabletkasi$rb$, example_uzbek = $rb$U kuniga uch tabletka ichadi.$rb$ where id = 601; -- pill
update public.dictionary_entries set uzbek = $rb$egizak$rb$, example_uzbek = $rb$Uning opa-singillari egizak.$rb$ where id = 602; -- twins
update public.dictionary_entries set uzbek = $rb$to?y$rb$, example_uzbek = $rb$Ularning to?yi mayda bo?ladi.$rb$ where id = 603; -- wedding
update public.dictionary_entries set uzbek = $rb$kelin$rb$, example_uzbek = $rb$Kelin oq ko?ylak kiygan edi.$rb$ where id = 604; -- bride
update public.dictionary_entries set uzbek = $rb$kuyov$rb$, example_uzbek = $rb$Kuyov xursand ko?rinyapti.$rb$ where id = 605; -- groom
update public.dictionary_entries set uzbek = $rb$turmush qurgan$rb$, example_uzbek = $rb$Ularda ikkita farzand bor; ular turmush qurgan.$rb$ where id = 606; -- married
update public.dictionary_entries set uzbek = $rb$turmush qurmoq$rb$, example_uzbek = $rb$Ular o?tgan yili turmush qurgan.$rb$ where id = 607; -- get married
update public.dictionary_entries set uzbek = $rb$ajrashmoq$rb$, example_uzbek = $rb$Uning ota-onasi ikki yil oldin ajrashgan.$rb$ where id = 608; -- divorce
update public.dictionary_entries set uzbek = $rb$fotixa to?y$rb$, example_uzbek = $rb$Ularning fotixa to?yini uyda nishonladik.$rb$ where id = 609; -- engagement
update public.dictionary_entries set uzbek = $rb$bo?ydoq / turmush qurmagan$rb$, example_uzbek = $rb$Amakim turmush qurmagan.$rb$ where id = 610; -- single
update public.dictionary_entries set uzbek = $rb$qaynona$rb$, example_uzbek = $rb$Qaynonam zo?r osh qiladi.$rb$ where id = 611; -- mother-in-law
update public.dictionary_entries set uzbek = $rb$qaynota$rb$, example_uzbek = $rb$Qaynotasi haydovchi.$rb$ where id = 612; -- father-in-law
update public.dictionary_entries set uzbek = $rb$eng yaqin do?st$rb$, example_uzbek = $rb$U mening eng yaqin do?stim.$rb$ where id = 613; -- best friend
update public.dictionary_entries set uzbek = $rb$sinfdosh$rb$, example_uzbek = $rb$Sinfdoshim ingliz tilida menga yordam berdi.$rb$ where id = 614; -- classmate
update public.dictionary_entries set uzbek = $rb$qo?shni$rb$, example_uzbek = $rb$Qo?shnimizning katta iti bor.$rb$ where id = 615; -- neighbour
update public.dictionary_entries set uzbek = $rb$do?stona / samimiy$rb$, example_uzbek = $rb$Bu yerdagi talabalar juda do?stona.$rb$ where id = 616; -- friendly
update public.dictionary_entries set uzbek = $rb$tug?ilish$rb$, example_uzbek = $rb$Ularning o?g?li bahorda tug?ilgan.$rb$ where id = 617; -- birth
update public.dictionary_entries set uzbek = $rb$bolalik$rb$, example_uzbek = $rb$Bolaligimni qishloqda o?tkazdim.$rb$ where id = 618; -- childhood
update public.dictionary_entries set uzbek = $rb$kattalashmoq$rb$, example_uzbek = $rb$Men Toshkentda kattalashganman.$rb$ where id = 619; -- grow up
update public.dictionary_entries set uzbek = $rb$o?smir$rb$, example_uzbek = $rb$Amakivachcham o?smir.$rb$ where id = 620; -- teenager
update public.dictionary_entries set uzbek = $rb$keksa$rb$, example_uzbek = $rb$Keksa bir kishi bizga yordam berdi.$rb$ where id = 621; -- elderly
update public.dictionary_entries set uzbek = $rb$yotoqxona$rb$, example_uzbek = $rb$Yotoqxonada ikkita krovat bor.$rb$ where id = 622; -- bedroom
update public.dictionary_entries set uzbek = $rb$hammom / vannaxona$rb$, example_uzbek = $rb$Hammom oshxona yonida.$rb$ where id = 623; -- bathroom
update public.dictionary_entries set uzbek = $rb$mehmonxona$rb$, example_uzbek = $rb$Biz mehmonxonada televizor ko?ramiz.$rb$ where id = 624; -- living room
update public.dictionary_entries set uzbek = $rb$dahliz$rb$, example_uzbek = $rb$Hammom dahliz oxirida.$rb$ where id = 625; -- hallway
update public.dictionary_entries set uzbek = $rb$balkon$rb$, example_uzbek = $rb$Biz balkonda choy ichamiz.$rb$ where id = 626; -- balcony
update public.dictionary_entries set uzbek = $rb$hovli$rb$, example_uzbek = $rb$Hovlimizda ko?p daraxtlar bor.$rb$ where id = 627; -- yard
update public.dictionary_entries set uzbek = $rb$zinapoya$rb$, example_uzbek = $rb$Zinapoyada yugurmang.$rb$ where id = 628; -- stairs
update public.dictionary_entries set uzbek = $rb$pol / qavat$rb$, example_uzbek = $rb$Pol toza.$rb$ where id = 629; -- floor
update public.dictionary_entries set uzbek = $rb$devor$rb$, example_uzbek = $rb$Devorda rasm bor.$rb$ where id = 630; -- wall
update public.dictionary_entries set uzbek = $rb$mebel$rb$, example_uzbek = $rb$Yangi mebel sotib oldik.$rb$ where id = 631; -- furniture
update public.dictionary_entries set uzbek = $rb$divan$rb$, example_uzbek = $rb$Mushuk divanda uxlab yotibdi.$rb$ where id = 632; -- sofa
update public.dictionary_entries set uzbek = $rb$garderoob$rb$, example_uzbek = $rb$Kiyimlaringiz garderoobda.$rb$ where id = 633; -- wardrobe
update public.dictionary_entries set uzbek = $rb$javon$rb$, example_uzbek = $rb$Kitoblarni javonga qo?ying.$rb$ where id = 634; -- shelf
update public.dictionary_entries set uzbek = $rb$oyna$rb$, example_uzbek = $rb$U oynaga qaraydi.$rb$ where id = 635; -- mirror
update public.dictionary_entries set uzbek = $rb$gilam$rb$, example_uzbek = $rb$Polda qizil gilam bor.$rb$ where id = 636; -- carpet
update public.dictionary_entries set uzbek = $rb$parda$rb$, example_uzbek = $rb$Iltimos - pardalarni yoping.$rb$ where id = 637; -- curtain
update public.dictionary_entries set uzbek = $rb$chiroq / lampa$rb$, example_uzbek = $rb$Chiroq parta ustida.$rb$ where id = 638; -- lamp
update public.dictionary_entries set uzbek = $rb$muzlatgich$rb$, example_uzbek = $rb$Sut muzlatgichda.$rb$ where id = 639; -- fridge
update public.dictionary_entries set uzbek = $rb$gaz pechi$rb$, example_uzbek = $rb$Gaz pechi ishlamayapti.$rb$ where id = 640; -- stove
update public.dictionary_entries set uzbek = $rb$kir yuvish mashinasi$rb$, example_uzbek = $rb$Kir yuvish mashinasi hammomda.$rb$ where id = 641; -- washing machine
update public.dictionary_entries set uzbek = $rb$televizor$rb$, example_uzbek = $rb$Televizor yangi.$rb$ where id = 642; -- television
update public.dictionary_entries set uzbek = $rb$choynak$rb$, example_uzbek = $rb$Choynak qaynayapti.$rb$ where id = 643; -- kettle
update public.dictionary_entries set uzbek = $rb$sochiq$rb$, example_uzbek = $rb$Iltimos - toza sochiq olib keling.$rb$ where id = 644; -- towel
update public.dictionary_entries set uzbek = $rb$ko?rpa$rb$, example_uzbek = $rb$Krovatda ko?rpa bor.$rb$ where id = 645; -- blanket
update public.dictionary_entries set uzbek = $rb$yostiq$rb$, example_uzbek = $rb$Bu yostiq juda yumshoq.$rb$ where id = 646; -- pillow
update public.dictionary_entries set uzbek = $rb$kalit$rb$, example_uzbek = $rb$Kalitlarimni yo?qotdim.$rb$ where id = 647; -- key
update public.dictionary_entries set uzbek = $rb$kvartira$rb$, example_uzbek = $rb$Ular kichik kvartirada yashaydi.$rb$ where id = 648; -- apartment
update public.dictionary_entries set uzbek = $rb$ijara (pul)$rb$, example_uzbek = $rb$Shaharda ijara puli qimmat.$rb$ where id = 649; -- rent
update public.dictionary_entries set uzbek = $rb$tish shifokori$rb$, example_uzbek = $rb$Yiliga ikki marta tish shifokoriga boring.$rb$ where id = 650; -- dentist
update public.dictionary_entries set uzbek = $rb$tez yordam$rb$, example_uzbek = $rb$Tez yordam chaqiring - tez!$rb$ where id = 651; -- ambulance
update public.dictionary_entries set uzbek = $rb$favqulodda holat$rb$, example_uzbek = $rb$Favqulodda holatda 105 ga qo?ng?iroq qiling.$rb$ where id = 652; -- emergency
update public.dictionary_entries set uzbek = $rb$uy egasi$rb$, example_uzbek = $rb$$rb$ where id = 752; -- landlord
update public.dictionary_entries set uzbek = $rb$operatsiya$rb$, example_uzbek = $rb$Operatsiya ikki soat davom etdi.$rb$ where id = 653; -- operation
update public.dictionary_entries set uzbek = $rb$tekshiruv$rb$, example_uzbek = $rb$Menda yillik tekshiruv bor.$rb$ where id = 654; -- checkup
update public.dictionary_entries set uzbek = $rb$davolash$rb$, example_uzbek = $rb$Davolash bir oy davom etadi.$rb$ where id = 655; -- treatment
update public.dictionary_entries set uzbek = $rb$bemor$rb$, example_uzbek = $rb$Bemorga dam olish kerak.$rb$ where id = 656; -- patient
update public.dictionary_entries set uzbek = $rb$poliklinika$rb$, example_uzbek = $rb$Poliklinika soat sakkizda ochiladi.$rb$ where id = 657; -- clinic
update public.dictionary_entries set uzbek = $rb$qon$rb$, example_uzbek = $rb$Hamshira qon testi oldi.$rb$ where id = 658; -- blood
update public.dictionary_entries set uzbek = $rb$parhez$rb$, example_uzbek = $rb$Sog?lom parhez sabzavotlarni o?z ichiga oladi.$rb$ where id = 659; -- diet
update public.dictionary_entries set uzbek = $rb$baquvvat$rb$, example_uzbek = $rb$U fit bo?lib turish uchun sportzalga boradi.$rb$ where id = 660; -- fit
update public.dictionary_entries set uzbek = $rb$vazn$rb$, example_uzbek = $rb$Uning vazni normal.$rb$ where id = 661; -- weight
update public.dictionary_entries set uzbek = $rb$chekmoq$rb$, example_uzbek = $rb$Bu yerda chekmang.$rb$ where id = 662; -- smoke
update public.dictionary_entries set uzbek = $rb$vitamin$rb$, example_uzbek = $rb$Vitaminlar salomatlik uchun foydali.$rb$ where id = 663; -- vitamin
update public.dictionary_entries set uzbek = $rb$sinf / dars$rb$, example_uzbek = $rb$Sinfim soat sakkizda boshlanadi.$rb$ where id = 664; -- class
update public.dictionary_entries set uzbek = $rb$ko?nikma$rb$, example_uzbek = $rb$Gapirish muhim ko?nikma.$rb$ where id = 665; -- skill
update public.dictionary_entries set uzbek = $rb$matematika$rb$, example_uzbek = $rb$Men matematikani yaxshi ko?raman.$rb$ where id = 666; -- math
update public.dictionary_entries set uzbek = $rb$tarix$rb$, example_uzbek = $rb$Tarix mening sevimli fanim.$rb$ where id = 667; -- history
update public.dictionary_entries set uzbek = $rb$fan (tabiiy)$rb$, example_uzbek = $rb$Bizda seshanba kuni tabiiy fan boradi.$rb$ where id = 668; -- science
update public.dictionary_entries set uzbek = $rb$baho$rb$, example_uzbek = $rb$U eng yuqori bahoni oldi.$rb$ where id = 669; -- mark
update public.dictionary_entries set uzbek = $rb$o?tmoq (imtihon)$rb$, example_uzbek = $rb$Men imtihondan o?tdim.$rb$ where id = 670; -- pass
update public.dictionary_entries set uzbek = $rb$muvaffaqiyatsizlikka uchramoq$rb$, example_uzbek = $rb$Muvaffaqiyatsizlikka uchrashdan qo?rqmang.$rb$ where id = 671; -- fail
update public.dictionary_entries set uzbek = $rb$kolledj$rb$, example_uzbek = $rb$U kollejga boradi.$rb$ where id = 672; -- college
update public.dictionary_entries set uzbek = $rb$professor$rb$, example_uzbek = $rb$Professor mashhur.$rb$ where id = 673; -- professor
update public.dictionary_entries set uzbek = $rb$yig?lamoq$rb$, example_uzbek = $rb$Chaqaloq yig?layapti.$rb$ where id = 674; -- cry
update public.dictionary_entries set uzbek = $rb$kulmoq$rb$, example_uzbek = $rb$Biz uning latifalariga kulamiz.$rb$ where id = 675; -- laugh
update public.dictionary_entries set uzbek = $rb$yomon ko?rmoq$rb$, example_uzbek = $rb$Men sovuq havoni yomon ko?raman.$rb$ where id = 676; -- hate
update public.dictionary_entries set uzbek = $rb$yolg?iz$rb$, example_uzbek = $rb$Keksalar ko?pincha yolg?iz his qiladilar.$rb$ where id = 677; -- lonely
update public.dictionary_entries set uzbek = $rb$zerikkan$rb$, example_uzbek = $rb$Bu o?yindan zerikdim.$rb$ where id = 678; -- bored
update public.dictionary_entries set uzbek = $rb$his-tuyg?u$rb$, example_uzbek = $rb$Uning bundan yaxshi his-tuyg?ulari bor.$rb$ where id = 679; -- feeling
update public.dictionary_entries set uzbek = $rb$kayfiyat$rb$, example_uzbek = $rb$U yaxshi kayfiyatda.$rb$ where id = 680; -- mood
update public.dictionary_entries set uzbek = $rb$fikr$rb$, example_uzbek = $rb$Mening fikrimcha - u to?g?ri.$rb$ where id = 681; -- opinion
update public.dictionary_entries set uzbek = $rb$rozi bo?lmoq$rb$, example_uzbek = $rb$Men siz bilan rozi bo?laman.$rb$ where id = 682; -- agree
update public.dictionary_entries set uzbek = $rb$rozi bo?lmaslik$rb$, example_uzbek = $rb$Bu reja bilan rozi emasman.$rb$ where id = 683; -- disagree
update public.dictionary_entries set uzbek = $rb$xato$rb$, example_uzbek = $rb$Javobingiz xato.$rb$ where id = 684; -- wrong
update public.dictionary_entries set uzbek = $rb$rost$rb$, example_uzbek = $rb$Bu hikoya rostmi?$rb$ where id = 685; -- true
update public.dictionary_entries set uzbek = $rb$aniq / ishonchli$rb$, example_uzbek = $rb$Ishonchingiz komilmi?$rb$ where id = 686; -- sure
update public.dictionary_entries set uzbek = $rb$balki$rb$, example_uzbek = $rb$Balki ertaga.$rb$ where id = 687; -- maybe
update public.dictionary_entries set uzbek = $rb$albatta$rb$, example_uzbek = $rb$Albatta yordam beraman.$rb$ where id = 688; -- of course
update public.dictionary_entries set uzbek = $rb$ong / xayol$rb$, example_uzbek = $rb$Ongingizni ochiq saqlang.$rb$ where id = 689; -- mind
update public.dictionary_entries set uzbek = $rb$xotira$rb$, example_uzbek = $rb$Uning xotirasi yaxshi.$rb$ where id = 690; -- memory
update public.dictionary_entries set uzbek = $rb$yechmoq$rb$, example_uzbek = $rb$Bu muammoni yecha olasizmi?$rb$ where id = 691; -- solve
update public.dictionary_entries set uzbek = $rb$ijodkor$rb$, example_uzbek = $rb$U ijodkor yozuvchi.$rb$ where id = 692; -- creative
update public.dictionary_entries set uzbek = $rb$tasavvur qilmoq$rb$, example_uzbek = $rb$Mashinasiz dunyoni tasavvur qiling.$rb$ where id = 693; -- imagine
update public.dictionary_entries set uzbek = $rb$qiziquvchan$rb$, example_uzbek = $rb$Bolalar tabiiy qiziquvchan bo?ladilar.$rb$ where id = 694; -- curious
update public.dictionary_entries set uzbek = $rb$taxmin qilmoq$rb$, example_uzbek = $rb$Sonni taxmin qiling!$rb$ where id = 695; -- guess
update public.dictionary_entries set uzbek = $rb$ixtiro qilmoq$rb$, example_uzbek = $rb$Telefonni kim ixtiro qilgan?$rb$ where id = 696; -- invent
update public.dictionary_entries set uzbek = $rb$kashf qilmoq$rb$, example_uzbek = $rb$Ular yangi sayyora kashf qildilar.$rb$ where id = 697; -- discover
update public.dictionary_entries set uzbek = $rb$ilova$rb$, example_uzbek = $rb$Ilovani yuklab oling.$rb$ where id = 698; -- app
update public.dictionary_entries set uzbek = $rb$arava (savat)$rb$, example_uzbek = $rb$Uni savatga qo?shing.$rb$ where id = 699; -- cart
update public.dictionary_entries set uzbek = $rb$jarroh$rb$, example_uzbek = $rb$Jarroh juda malakali.$rb$ where id = 700; -- surgeon
update public.dictionary_entries set uzbek = $rb$rentgen$rb$, example_uzbek = $rb$Shifokor rentgen buyurdi.$rb$ where id = 701; -- X-ray
update public.dictionary_entries set uzbek = $rb$palata$rb$, example_uzbek = $rb$Palatada oltita krovat bor.$rb$ where id = 702; -- ward
update public.dictionary_entries set uzbek = $rb$svetofor$rb$, example_uzbek = $rb$Svetoforda to?xtang.$rb$ where id = 703; -- traffic light
update public.dictionary_entries set uzbek = $rb$shahar atrofi$rb$, example_uzbek = $rb$Ular tinch shahar atrofida yashaydilar.$rb$ where id = 704; -- suburb
update public.dictionary_entries set uzbek = $rb$tuzalmoq$rb$, example_uzbek = $rb$U tez tuzaldi.$rb$ where id = 705; -- recover
update public.dictionary_entries set uzbek = $rb$retsepta (dori)$rb$, example_uzbek = $rb$Bu doriga retsepta kerak.$rb$ where id = 706; -- prescription
update public.dictionary_entries set uzbek = $rb$og?riq qoldiruvchi dori$rb$, example_uzbek = $rb$Bosh og?rig?i uchun og?riq qoldiruvchi dori iching.$rb$ where id = 707; -- painkiller
update public.dictionary_entries set uzbek = $rb$sportzal$rb$, example_uzbek = $rb$U ishdan keyin sportzalga boradi.$rb$ where id = 708; -- gym
update public.dictionary_entries set uzbek = $rb$mashg?ulot (sport)$rb$, example_uzbek = $rb$Bu qiyin mashg?ulot edi.$rb$ where id = 709; -- workout
update public.dictionary_entries set uzbek = $rb$gigiyena$rb$, example_uzbek = $rb$Shaxsiy gigiyena muhim.$rb$ where id = 710; -- hygiene
update public.dictionary_entries set uzbek = $rb$arzimoq$rb$, example_uzbek = $rb$Bu kitob o?qishga arziydi.$rb$ where id = 711; -- worth
update public.dictionary_entries set uzbek = $rb$moliyaviy imkoni yetmoq$rb$, example_uzbek = $rb$Biz yangi mashinaga moliyaviy imkoniyatimiz yetmaydi.$rb$ where id = 712; -- afford
update public.dictionary_entries set uzbek = $rb$kitob do?koni$rb$, example_uzbek = $rb$Kitob do?koni bank yonida.$rb$ where id = 713; -- bookshop
update public.dictionary_entries set uzbek = $rb$hamyon$rb$, example_uzbek = $rb$Hamyonimni yo?qotdim.$rb$ where id = 714; -- wallet
update public.dictionary_entries set uzbek = $rb$tanga$rb$, example_uzbek = $rb$Tanga yoki qog?oz pul bilan to?laysiz?$rb$ where id = 715; -- coin
update public.dictionary_entries set uzbek = $rb$kredit karta$rb$, example_uzbek = $rb$Men kredit karta bilan to?ladim.$rb$ where id = 716; -- credit card
update public.dictionary_entries set uzbek = $rb$chosmoq$rb$, example_uzbek = $rb$Choskanda og?zingizni yoping.$rb$ where id = 717; -- sneeze
update public.dictionary_entries set uzbek = $rb$bosh aylanmoq$rb$, example_uzbek = $rb$Boshim aylanmoqda.$rb$ where id = 718; -- dizzy
update public.dictionary_entries set uzbek = $rb$jarohat$rb$, example_uzbek = $rb$Uning oyog?ida jarohat bor edi.$rb$ where id = 719; -- injury
update public.dictionary_entries set uzbek = $rb$takrorlamoq$rb$, example_uzbek = $rb$Imtihondan oldin darslaringizni takrorlang.$rb$ where id = 720; -- revise
update public.dictionary_entries set uzbek = $rb$qaramoq$rb$, example_uzbek = $rb$Doskaga qarang.$rb$ where id = 721; -- look
update public.dictionary_entries set uzbek = $rb$uy (da)$rb$, example_uzbek = $rb$Maktabdan keyin uyga boraman.$rb$ where id = 722; -- home
update public.dictionary_entries set uzbek = $rb$darvoza$rb$, example_uzbek = $rb$Darvoza ochiq.$rb$ where id = 723; -- gate
update public.dictionary_entries set uzbek = $rb$shift$rb$, example_uzbek = $rb$Shift oq.$rb$ where id = 724; -- ceiling
update public.dictionary_entries set uzbek = $rb$rasm$rb$, example_uzbek = $rb$Devorda rasm bor.$rb$ where id = 725; -- picture
update public.dictionary_entries set uzbek = $rb$rahmat$rb$, example_uzbek = $rb$Yordamingiz uchun rahmat.$rb$ where id = 727; -- thank you
update public.dictionary_entries set uzbek = $rb$kechirasiz$rb$, example_uzbek = $rb$Kechirasiz - men kechikdim.$rb$ where id = 728; -- sorry
update public.dictionary_entries set uzbek = $rb$kechiring$rb$, example_uzbek = $rb$Kechiring - bekat qayerda?$rb$ where id = 729; -- excuse me
update public.dictionary_entries set uzbek = $rb$arzimaydi$rb$, example_uzbek = $rb$Arzimaydi - xohlagan vaqtda.$rb$ where id = 730; -- you're welcome
update public.dictionary_entries set uzbek = $rb$xayr / ko?rishguncha$rb$, example_uzbek = $rb$Xayr - ertaga ko?rishamiz.$rb$ where id = 731; -- goodbye
update public.dictionary_entries set uzbek = $rb$xayrli tong$rb$, example_uzbek = $rb$Xayrli tong - sinf!$rb$ where id = 732; -- good morning
update public.dictionary_entries set uzbek = $rb$yaxshi uxlang$rb$, example_uzbek = $rb$Xayrli tun - yaxshi uxlang.$rb$ where id = 733; -- good night
update public.dictionary_entries set uzbek = $rb$nima$rb$, example_uzbek = $rb$Sevimli taomingiz nima?$rb$ where id = 734; -- what
update public.dictionary_entries set uzbek = $rb$qayerda$rb$, example_uzbek = $rb$Qayerda yashaysiz?$rb$ where id = 735; -- where
update public.dictionary_entries set uzbek = $rb$qachon$rb$, example_uzbek = $rb$Tug?ilgan kuningiz qachon?$rb$ where id = 736; -- when
update public.dictionary_entries set uzbek = $rb$nega$rb$, example_uzbek = $rb$Nega kechikdingiz?$rb$ where id = 737; -- why
update public.dictionary_entries set uzbek = $rb$kim$rb$, example_uzbek = $rb$O?qituvchingiz kim?$rb$ where id = 738; -- who
update public.dictionary_entries set uzbek = $rb$qanday$rb$, example_uzbek = $rb$Maktabga qanday borasiz?$rb$ where id = 739; -- how
update public.dictionary_entries set uzbek = $rb$qaysi$rb$, example_uzbek = $rb$Qaysi kitobni xohlaysiz?$rb$ where id = 740; -- which
update public.dictionary_entries set uzbek = $rb$chunki$rb$, example_uzbek = $rb$Uyda qolaman chunki kasalman.$rb$ where id = 741; -- because
update public.dictionary_entries set uzbek = $rb$lekin$rb$, example_uzbek = $rb$Choy issiq - lekin yaxshi.$rb$ where id = 742; -- but
update public.dictionary_entries set uzbek = $rb$va$rb$, example_uzbek = $rb$Ona va ota uyda.$rb$ where id = 743; -- and
update public.dictionary_entries set uzbek = $rb$yoki$rb$, example_uzbek = $rb$Choy yoki kofe?$rb$ where id = 744; -- or
update public.dictionary_entries set uzbek = $rb$shuning uchun$rb$, example_uzbek = $rb$Charchaganim uchun yotib ketdim.$rb$ where id = 745; -- so
update public.dictionary_entries set uzbek = $rb$agar$rb$, example_uzbek = $rb$Yomg?ir yoqsa - uyda qolamiz.$rb$ where id = 746; -- if
update public.dictionary_entries set uzbek = $rb$universitet$rb$, example_uzbek = $rb$Akam universitetda o?qiydi.$rb$ where id = 747; -- university
update public.dictionary_entries set uzbek = $rb$maʼruza$rb$, example_uzbek = $rb$$rb$ where id = 753; -- lecture
update public.dictionary_entries set uzbek = $rb$ukol / inʼyeksiya$rb$, example_uzbek = $rb$$rb$ where id = 754; -- injection
commit;
