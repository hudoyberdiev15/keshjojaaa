
var KJ_API="";/* Server manzili, masalan: https://kesh-joja.onrender.com (server/README.md ga qarang) */
var IC={
home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11l2-8H6"/>',
ord:'<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
set:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
moon:'<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
plus:'<path d="M12 5v14M5 12h14"/>',dl:'<path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/>',minus:'<path d="M5 12h14"/>',
insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
tg:'<path d="M22 3L2 11l7 3 3 7z"/><path d="M9 14L22 3"/>',
wa:'<path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 19z"/>',
tel:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
check:'<path d="M5 12l5 5 9-10"/>',
pin:'<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
chev:'<path d="M9 6l6 6-6 6"/>',
ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'};
function ic(n,s){return '<svg class="ic" viewBox="0 0 24 24"'+(s?' style="width:'+s+'px;height:'+s+'px"':'')+' aria-hidden="true">'+IC[n]+'</svg>'}
var PI={
bird:'<path d="M8 30c0-8 6-14 14-14 3 0 5 1 7 2l7-2-2 7c1 2 1 3 1 5 0 8-6 13-13 13-8 0-14-4-14-11z"/><circle cx="31" cy="21" r="1"/>',
leg:'<circle cx="30" cy="18" r="10"/><path d="M23 25L11 37"/><circle cx="9" cy="39" r="2.5"/><circle cx="13" cy="41" r="2.5"/>',
fil:'<path d="M7 26c0-9 8-14 18-14 8 0 15 5 15 12 0 8-8 13-18 13-9 0-15-3-15-11z"/><path d="M17 24c4 3 8 3 13 0"/>',
org:'<path d="M5 22c0-7 7-10 15-9 8 1 10 7 23 8 0 10-8 15-18 15-10 0-20-4-20-14z"/>'};
function pi(k){return '<svg viewBox="0 0 48 48" aria-hidden="true">'+PI[k]+'</svg>'}
var LOGO="assets/logo.webp";
var IMG=["assets/products/butun-tovuq.jpg", "assets/products/tovuq-son.jpg", "assets/products/tovuq-qanot.jpg", "assets/products/tovuq-file.jpg", "assets/products/tovuq-golen.jpg", "assets/products/tovuq-tandir.jpg", "assets/products/tovuq-butaka.jpg", "assets/products/tovuq-jigar.jpg", "assets/products/ordak.jpg", "assets/products/ordak-tire.jpg"];
function pimg(p){return p.img||(p.im!=null?IMG[p.im]:null)}
function pv(p){var u=pimg(p);return u?'<img alt="" loading="lazy" decoding="async" src="'+u+'">':pi(p.k)}
/* i18n: [uz, ru, en]; uz kirill is made from uz lotin */
var CM={a:"а",b:"б",d:"д",e:"е",f:"ф",g:"г",h:"ҳ",i:"и",j:"ж",k:"к",l:"л",m:"м",n:"н",o:"о",p:"п",q:"қ",r:"р",s:"с",t:"т",u:"у",v:"в",x:"х",y:"й",z:"з",sh:"ш",ch:"ч",yo:"ё",yu:"ю",ya:"я",ye:"е","oʻ":"ў","gʻ":"ғ"};
function cyr(s){return s.replace(/oʻ|gʻ|sh|ch|yo|yu|ya|ye|[a-z]/gi,function(x,o,str){var l=x.toLowerCase(),r=CM[l];if(l=="e"&&(o==0||!/[a-zʻ]/i.test(str[o-1])))r="э";if(!r)return x;return x.charAt(0)!==l.charAt(0)?r.charAt(0).toUpperCase()+r.slice(1):r})}
var LG=[["uz","Oʻzbekcha (lotin)"],["uzc","Ўзбекча (кирилл)"],["ru","Русский"],["en","English"]];
function tx(a){var g=S.lang;return g=="ru"?a[1]:g=="en"?a[2]:g=="uzc"?cyr(a[0]):a[0]}
function t(k){return tx(D[k])}
var D={
home:["Asosiy","Главная","Home"],prod:["Mahsulotlar","Товары","Products"],cart:["Savat","Корзина","Cart"],ord:["Buyurtmalar","Заказы","Orders"],set:["Sozlamalar","Настройки","Settings"],
srch:["Qidirish","Поиск","Search"],srchPh:["Mahsulot qidirish","Поиск товаров","Search products"],theme:["Qorongʻu va yorugʻ rejim","Тёмная и светлая тема","Dark and light mode"],
contact:["Biz bilan bogʻlanish","Свяжитесь с нами","Contact us"],about:["Ilova haqida","О приложении","About the app"],
a1:["Kesh Joʻja ilovasi tovuq va ordak goʻshti mahsulotlarini uyingizdan chiqmasdan buyurtma qilish uchun yaratilgan.","Приложение Kesh Joʻja создано, чтобы заказывать куриное и утиное мясо, не выходя из дома.","The Kesh Joʻja app is made for ordering chicken and duck products without leaving your home."],
a2:["Mahsulotni tanlang, u savatga kilogramm va narxi bilan tushadi. Kimga, qayerga va qaysi vaqtda yetkazishni yozing, qolganini biz qilamiz.","Выберите товар, и он попадёт в корзину с весом и ценой. Укажите, кому, куда и когда доставить, остальное мы берём на себя.","Pick a product and it goes to your cart with weight and price. Tell us who, where and when to deliver, and we do the rest."],
a3:["Olgan mahsulotingizga baho berib, fikringizni qoldiring. Bu xizmatni yaxshilashga yordam beradi.","Оцените купленный товар и оставьте отзыв. Это помогает нам улучшать сервис.","Rate what you bought and leave a review. It helps us improve the service."],
addL:["Savatga qoʻshish","Добавить в корзину","Add to cart"],addS:["Savatga","В корзину","Add"],
som:["soʻm","сум","UZS"],kg:["kg","кг","kg"],
noRate:["Baho yoʻq","Нет оценок","No ratings"],revs:["Fikrlar","Отзывы","Reviews"],none:["Hech narsa topilmadi.","Ничего не найдено.","Nothing found."],
inCart:["savatda","в корзине","in cart"],openCart:["Savatni ochish","Открыть корзину","Open cart"],
empty:["Savat boʻsh.","Корзина пуста.","Your cart is empty."],toProd:["Mahsulotlarga oʻtish","К товарам","Browse products"],
total:["Jami","Итого","Total"],deliv:["Yetkazib berish","Доставка","Delivery"],
who:["Kimga","Кому","Recipient"],whoPh:["Qabul qiluvchi ismi","Имя получателя","Recipient name"],phone:["Telefon raqami","Номер телефона","Phone number"],
addr:["Qayerga (manzil)","Куда (адрес)","Address"],addrPh:["Shahar, koʻcha, uy, moʻljal","Город, улица, дом, ориентир","City, street, house, landmark"],
when:["Qachon yetkazilsin","Когда доставить","Delivery time"],asap:["Imkon qadar tezroq","Как можно скорее","As soon as possible"],pickT:["Vaqtni tanlash","Выбрать время","Pick a time"],
today:["Bugun","Сегодня","Today"],tom:["Ertaga","Завтра","Tomorrow"],day:["Kun","День","Day"],hour:["Soat","Час","Hour"],
note:["Izoh (ixtiyoriy)","Комментарий (необязательно)","Note (optional)"],notePh:["Masalan, kichik boʻlaklarga boʻlib bering","Например, нарежьте мелкими кусками","E.g. cut into small pieces"],
place:["Buyurtma berish","Оформить заказ","Place order"],
eN:["Qabul qiluvchi ismini yozing.","Укажите имя получателя.","Enter the recipient name."],eP:["Telefon raqamini toʻliq kiriting.","Введите номер телефона полностью.","Enter the full phone number."],
eA:["Yetkazish manzilini yozing.","Укажите адрес доставки.","Enter the delivery address."],eT:["Yetkazish soatini tanlang.","Выберите время доставки.","Choose the delivery time."],
ePast:["Bugun uchun oʻtib ketgan vaqt. Boshqa soat tanlang.","Это время уже прошло. Выберите другое.","That time has passed. Choose another."],
orderW:["Buyurtma","Заказ","Order"],accd:["qabul qilindi","принят","accepted"],stat:["Qabul qilindi","Принят","Accepted"],
dl:["Yetkazish:","Доставка:","Delivery:"],viewO:["Buyurtmalarimni koʻrish","Мои заказы","View my orders"],
myO:["Mening buyurtmalarim","Мои заказы","My orders"],lTo:["Kimga:","Кому:","To:"],lAd:["Manzil:","Адрес:","Address:"],lTm:["Vaqt:","Время:","Time:"],lNt:["Izoh:","Комментарий:","Note:"],
noO:["Hali buyurtma yoʻq.","Заказов пока нет.","No orders yet."],first:["Birinchi buyurtmani bering","Сделайте первый заказ","Place your first order"],
prof:["Profil","Профиль","Profile"],profH:["Ma’lumotlar saqlanadi va buyurtma berayotganda avtomatik toʻldiriladi.","Данные сохраняются и подставляются при оформлении заказа.","Saved details are filled in automatically when you order."],
yName:["Ismingiz","Ваше имя","Your name"],save:["Saqlash","Сохранить","Save"],saved:["Saqlandi","Сохранено","Saved"],
look:["Koʻrinish","Внешний вид","Appearance"],dark:["Qorongʻu rejim","Тёмный режим","Dark mode"],on:["Yoqish","Включить","Turn on"],off:["Oʻchirish","Выключить","Turn off"],
fsz:["Yozuv oʻlchami","Размер текста","Text size"],smaller:["Kichraytirish","Уменьшить","Smaller"],bigger:["Kattalashtirish","Увеличить","Larger"],
lang:["Til","Язык","Language"],clr:["Buyurtmalar tarixini oʻchirish","Очистить историю заказов","Clear order history"],
clrQ:["Tarixni oʻchirasizmi?","Очистить историю?","Clear history?"],clrT:["Barcha buyurtmalar roʻyxati oʻchiriladi.","Список всех заказов будет удалён.","All orders will be removed from the list."],
yes:["Ha, oʻchirish","Да, очистить","Yes, clear"],no:["Bekor qilish","Отмена","Cancel"],
less:["Kamaytirish","Уменьшить","Decrease"],more:["Koʻpaytirish","Увеличить","Increase"],
noRev:["Hali fikr yoʻq. Birinchi boʻling!","Отзывов пока нет. Будьте первым!","No reviews yet. Be the first!"],leave:["Fikr qoldiring","Оставьте отзыв","Leave a review"],
yRev:["Fikringiz","Ваш отзыв","Your review"],send:["Yuborish","Отправить","Send"],eR:["Baho va ismingizni kiriting.","Поставьте оценку и укажите имя.","Add a rating and your name."],rate:["Baho","Оценка","Rating"],
au_t:["Xush kelibsiz!","Добро пожаловать!","Welcome!"],
au_s:["Buyurtma berish uchun hisobingizga kiring yoki roʻyxatdan oʻting.","Войдите или зарегистрируйтесь, чтобы делать заказы.","Sign in or create an account to place orders."],
au_ap:["Apple (iCloud) bilan kirish","Войти через Apple (iCloud)","Continue with Apple (iCloud)"],
au_go:["Google bilan kirish","Войти через Google","Continue with Google"],
au_or:["yoki","или","or"],
au_ph:["Telefon raqam bilan kirish","Вход по номеру телефона","Sign in with phone number"],
au_c:["Davom etish","Продолжить","Continue"],
au_pb:["Telefon raqami notoʻgʻri. Masalan: +998 90 123 45 67","Неверный номер телефона. Например: +998 90 123 45 67","Invalid phone number. Example: +998 90 123 45 67"],
au_em:["Email va parol bilan","По email и паролю","With email and password"],
au_in:["Kirish","Вход","Sign in"],au_up:["Roʻyxatdan oʻtish","Регистрация","Sign up"],
au_pw:["Parol","Пароль","Password"],au_pw2:["Parolni takrorlang","Повторите пароль","Repeat password"],
au_sh:["Koʻrsatish","Показать","Show"],au_hd:["Yashirish","Скрыть","Hide"],
au_e1:["Email manzilini toʻgʻri kiriting.","Введите корректный email.","Enter a valid email address."],
au_e2:["Parol kamida 8 belgidan iborat boʻlsin.","Пароль должен быть не короче 8 символов.","Password must be at least 8 characters."],
au_e3:["Parollar bir xil emas.","Пароли не совпадают.","Passwords do not match."],
au_e4:["Bu email bilan hisob mavjud. Kirish boʻlimiga oʻting.","Аккаунт с этим email уже есть. Перейдите ко входу.","An account with this email already exists. Please sign in."],
au_e5:["Email yoki parol notoʻgʻri.","Неверный email или пароль.","Wrong email or password."],
au_gt:["Google hisobingiz emailini kiriting","Введите email аккаунта Google","Enter your Google account email"],
au_at:["Apple ID emailini kiriting","Введите email Apple ID","Enter your Apple ID email"],
au_dm:["Namuna rejimi: haqiqiy Google va Apple ulanishi ilova serveri ulanganda ishlaydi.","Демо-режим: настоящий вход через Google и Apple заработает после подключения сервера.","Demo mode: real Google and Apple sign-in works once the app server is connected."],
au_ac:["Hisob","Аккаунт","Account"],au_out:["Hisobdan chiqish","Выйти из аккаунта","Sign out"],
au_pe:["Telefon raqamini kiriting.","Введите номер телефона.","Enter your phone number."],
au_tag:["Yangi goʻsht, eshigingizgacha","Свежее мясо с доставкой до двери","Fresh meat, delivered to your door"],
au_tp:["Telefon","Телефон","Phone"],
au_no:["Hisobingiz yoʻqmi? Roʻyxatdan oʻting","Нет аккаунта? Зарегистрируйтесь","No account? Sign up"],
au_has:["Hisobingiz bormi? Kiring","Уже есть аккаунт? Войдите","Have an account? Sign in"],
au_w1:["Zaif parol","Слабый пароль","Weak password"],au_w2:["Oʻrtacha parol","Средний пароль","Fair password"],au_w3:["Kuchli parol","Надёжный пароль","Strong password"],
au_e6:["Ismingizni kiriting.","Введите имя.","Enter your name."],
au_ch:["Hisobni tanlang","Выберите аккаунт","Choose an account"],au_cs:["Kesh Joʻja ilovasiga kirish uchun","Для входа в Kesh Joʻja","to continue to Kesh Joʻja"],
au_oth:["Boshqa hisobdan foydalanish","Использовать другой аккаунт","Use another account"],
ct_call:["Qoʻngʻiroq qilish","Позвонить","Call us"],
ct_sub:["Savolingiz bormi? Bizga yozing yoki qoʻngʻiroq qiling.","Есть вопросы? Напишите или позвоните нам.","Questions? Message or call us."],
ct_loc:["Bizning manzil","Наш адрес","Find us"],
ct_addr:["Toshkent shahri, Chilonzor tumani, Bunyodkor koʻchasi, 1-uy","г. Ташкент, Чиланзарский район, ул. Бунёдкор, дом 1","1 Bunyodkor Street, Chilanzar district, Tashkent"],
ct_hrs:["Ish vaqti","Время работы","Working hours"],ct_hrsv:["Har kuni 08:00 – 22:00","Ежедневно 08:00 – 22:00","Daily 08:00 – 22:00"],
au_s2:["Davom etish uchun hisobingiz bilan kiring.","Войдите в аккаунт, чтобы продолжить.","Sign in to continue."],
au_add:["Boshqa hisob qoʻshish","Добавить другой аккаунт","Add another account"],
au_back:["Orqaga","Назад","Back"],
au_pt:["Parolni kiriting","Введите пароль","Enter your password"],
au_wp:["Parol notoʻgʻri. Qaytadan urinib koʻring.","Неверный пароль. Попробуйте ещё раз.","Wrong password. Please try again."],
au_np:["Parol kamida 6 belgidan iborat boʻlsin.","Пароль не короче 6 символов.","Password must be at least 6 characters."],
au_nt:["Namuna: parol faqat shu qurilmada saqlanadi. Haqiqiy Google yoki Apple parolingizni kiritmang.","Демо: пароль хранится только на этом устройстве. Не вводите настоящий пароль Google или Apple.","Demo: the password is stored only on this device. Do not enter your real Google or Apple password."],
au_help:["Yordam kerakmi? Qoʻngʻiroq qiling:","Нужна помощь? Позвоните:","Need help? Call:"],
sentw:["yuborildi","отправлен","sent"],
pend:["Kutilmoqda","Ожидает","Pending"],
fail:["Yuborilmadi","Не отправлен","Not sent"],
retry:["Qayta yuborish","Отправить снова","Resend"],
acc1:["Buyurtmangiz qabul qilindi!","Ваш заказ принят!","Your order has been accepted!"],
acc2:["Tez orada siz bilan bogʻlanamiz.","Мы скоро с вами свяжемся.","We will contact you soon."],
okb:["Yaxshi","Хорошо","OK"],
cwT:["Eslatma","Напоминание","Reminder"],
cwX:["Maʼlumotlarni toʻgʻri kiriting. Aks holda buyurtma vaqtida yetib bormasligi mumkin. Iltimos, aniq maʼlumotlarni kiriting.","Введите данные правильно. Иначе заказ может не дойти вовремя. Пожалуйста, укажите точные данные.","Please enter your details correctly. Otherwise your order may not arrive on time. Please provide accurate information."],
cwOk:["Tushundim","Понятно","Got it"],
cwNo:["Oʻzgartiraman","Изменить","I will edit"],
au_sp:["Davom etish uchun telefon raqamingizni kiriting.","Для продолжения введите номер телефона.","Enter your phone number to continue."],
au_pl:["Telefon raqamingiz","Ваш номер телефона","Your phone number"],
au_pe:["Raqamni toʻliq kiriting: +998 va 9 ta raqam.","Введите номер полностью: +998 и 9 цифр.","Enter the full number: +998 and 9 digits."],
au_pn:["Raqamingiz buyurtma boʻyicha siz bilan bogʻlanish uchun ishlatiladi.","Номер используется для связи с вами по заказу.","Your number is used to contact you about your order."],
instT:["Ilovani yuklab olish","Установить приложение","Install the app"],
instD:["Logo bilan asosiy ekraningizga qoʻshiladi va oddiy ilova kabi ochiladi.","Добавится на главный экран с логотипом и откроется как обычное приложение.","Adds to your home screen with the logo and opens like a normal app."],
instB:["Yuklab olish","Скачать","Download"],
instOk:["Ilova oʻrnatilgan ✓","Приложение установлено ✓","App installed ✓"],
instIos:["1. Safari brauzerida pastdagi «Ulashish» tugmasini bosing (kvadrat va yuqoriga strelka).\n2. «Asosiy ekranga qoʻshish» ni tanlang.\n3. «Qoʻshish» ni bosing.","1. В Safari нажмите кнопку «Поделиться» внизу (квадрат со стрелкой вверх).\n2. Выберите «На экран Домой».\n3. Нажмите «Добавить».","1. In Safari tap the Share button at the bottom (square with an up arrow).\n2. Choose “Add to Home Screen”.\n3. Tap “Add”."],
instAnd:["1. Brauzer menyusini oching (yuqoridagi ⋮).\n2. «Ilovani oʻrnatish» yoki «Asosiy ekranga qoʻshish» ni bosing.\n3. Tasdiqlang.","1. Откройте меню браузера (⋮ вверху).\n2. Нажмите «Установить приложение» или «Добавить на главный экран».\n3. Подтвердите.","1. Open the browser menu (⋮ at the top).\n2. Tap “Install app” or “Add to Home screen”.\n3. Confirm."],
instMac:["Chrome yoki Edge: manzil qatoridagi oʻrnatish belgisini bosing.\nSafari: yuqori menyuda Fayl → «Dock\u2019ga qoʻshish».","Chrome или Edge: нажмите значок установки в адресной строке.\nSafari: меню Файл → «Добавить в Dock».","Chrome or Edge: click the install icon in the address bar.\nSafari: File → “Add to Dock”."],
moreT:["Qoʻshimcha sozlamalar","Дополнительно","More settings"],
colT:["Ilova rangi","Цвет приложения","App colour"],
anT:["Animatsiyalar","Анимации","Animations"],
spT:["Kirish animatsiyasi","Заставка при запуске","Intro animation"],
vbT:["Tebranish (savatchaga qoʻshganda)","Вибрация (при добавлении в корзину)","Vibration (on add to cart)"],
tgb:["Telegramda xabar olish","Получать сообщения в Telegram","Get updates in Telegram"],
tgh:["Buyurtma holati Telegramga ham keladi.","Статус заказа придёт и в Telegram.","Order updates will also arrive in Telegram."],
nosend:["Buyurtma yuborilmadi. Iltimos, qoʻngʻiroq qiling:","Заказ не отправлен. Пожалуйста, позвоните:","The order was not sent. Please call:"],
tg1:["Buyurtma tayyor","Заказ готов","Order is ready"],
tg2:["Telegram ochiladi. U yerda YUBORISH tugmasini bosing, shunda buyurtmangiz bizga yetib boradi.","Откроется Telegram. Нажмите там кнопку «Отправить», и ваш заказ дойдёт до нас.","Telegram will open. Press the Send button there and your order will reach us."],
tg3:["Telegramni ochish","Открыть Telegram","Open Telegram"],
tgs:["Telegramda yuborish","Отправить в Telegram","Send in Telegram"]};
var P=[
{id:1,im:0,n:["Butun tovuq","Целая курица","Whole chicken"],d:["Butun, tozalangan yangi tovuq. Qovurish, qaynatish va shoʻrva uchun.","Целая очищенная свежая курица. Для жарки, варки и бульона.","Whole cleaned fresh chicken. For roasting, boiling and soup."],p:42000,k:"bird"},
{id:3,im:1,n:["Tovuq son","Бедро курицы","Chicken thigh"],d:["Yumshoq va sersuv goʻsht. Qovurish va dimlash uchun.","Мягкое и сочное мясо. Для жарки и тушения.","Tender, juicy meat. For frying and stewing."],p:38000,k:"leg"},
{id:4,im:2,n:["Tovuq qanot","Крылья курицы","Chicken wings"],d:["Grill, qovurish va achchiq sous uchun juda mos.","Отлично для гриля, жарки и острых соусов.","Great for grilling, frying and spicy sauces."],p:34000,k:"leg"},
{id:5,im:3,n:["Tovuq file","Куриное филе","Chicken fillet"],d:["Suyaksiz, yogʻsiz koʻkrak goʻshti. Parhez taomlar uchun.","Грудка без костей и жира. Для диетических блюд.","Boneless, lean breast meat. For light, healthy dishes."],p:55000,k:"fil"},
{id:6,im:4,n:["Tovuq golen","Голень курицы","Chicken drumstick"],d:["Suyakli, mazali goʻsht. Pechda va grilda pishirish uchun.","Мясо на косточке. Для запекания и гриля.","Bone-in meat. For baking and grilling."],p:36000,k:"leg"},
{id:2,im:5,n:["Tovuq tandir","Тандыр-курица","Tandoor chicken"],d:["Tandirda pishirilgan, ziravorlangan tovuq.","Курица, приготовленная в тандыре со специями.","Chicken roasted in a tandoor with spices."],p:52000,k:"bird"},
{id:10,im:6,n:["Tovuq butaka","Куриные кусочки","Chicken pieces"],d:["Boʻlaklangan tovuq goʻshti, pishirishga tayyor.","Нарезанное куриное мясо, готово к приготовлению.","Cut chicken pieces, ready to cook."],p:40000,k:"leg"},
{id:9,im:7,n:["Tovuq jigar","Куриная печень","Chicken liver"],d:["Yangi va foydali jigar. Qovurma va pashtet uchun.","Свежая полезная печень. Для жарки и паштета.","Fresh, nutritious liver. For frying and pâté."],p:30000,k:"org"},
{id:7,im:8,n:["Ordak","Утка","Duck"],d:["Yangi muzlatilgan ordak goʻshti, yirik boʻlaklarda.","Свежезамороженное утиное мясо крупными кусками.","Fresh-frozen duck meat in large pieces."],p:75000,k:"bird"},
{id:8,im:9,n:["Ordak tire","Утка (тире)","Duck (tire)"],d:["Qadoqlangan ordak goʻshti, pishirishga tayyor.","Упакованное утиное мясо, готово к приготовлению.","Packed duck meat, ready to cook."],p:80000,k:"fil"}];
var FS=[.9,1,1.1,1.2,1.3];
var S={col:null,anim:true,spl:true,vib:true,cart:{},orders:[],reviews:{},tab:"home",theme:null,when:"asap",day:"today",lang:"uz",fs:1,prof:{n:"",p:"",a:""}};
function load(){try{var v=localStorage.getItem("kj4");if(v){var o=JSON.parse(v);S.orders=o.orders||[];S.reviews=o.reviews||{};S.theme=o.theme||null;S.lang=o.lang||"uz";S.fs=o.fs||1;S.prof=o.prof||S.prof;S.user=o.user||null;S.col=o.col||null;S.anim=o.anim!==false;S.spl=o.spl!==false;S.vib=o.vib!==false}}catch(e){}}
function save(){try{localStorage.setItem("kj4",JSON.stringify({orders:S.orders,reviews:S.reviews,theme:S.theme,lang:S.lang,fs:S.fs,prof:S.prof,user:S.user,col:S.col,anim:S.anim,spl:S.spl,vib:S.vib}))}catch(e){}}
function som(n){return Math.round(n).toLocaleString("ru-RU")+" "+t("som")}
function kg(q){return (q%1?q.toFixed(1).replace(".",","):q)+" "+t("kg")}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pid(id){return P.filter(function(x){return x.id==id})[0]}
function avg(id){var r=S.reviews[id]||[];return r.length?r.reduce(function(a,b){return a+b.s},0)/r.length:null}
function stars(n){var k=Math.round(n),s="";for(var i=1;i<=5;i++)s+=i<=k?"★":"☆";return s}
function isDark(){var a=document.documentElement.getAttribute("data-theme");return a?a=="dark":window.matchMedia("(prefers-color-scheme: dark)").matches}
function toggleTheme(){S.theme=isDark()?"light":"dark";document.documentElement.setAttribute("data-theme",S.theme);save();drawAll()}
var T=["home","prod","cart","ord","set"],TI=["home","bag","cart","ord","set"];
function drawNav(){document.getElementById("nav").innerHTML=T.map(function(k,i){return '<button class="'+(S.tab==k?"on":"")+'" onclick="'+(k=="home"?"homeTap()":"go(\'"+k+"\')")+'">'+ic(TI[i])+'<span>'+t(k)+'</span>'+(k=="cart"?'<i class="bd" id="bd"></i>':'')+'</button>'}).join("");badge()}
function go(k){S.tab=k;T.forEach(function(x){document.getElementById("p-"+x).className="page"+(x==k?" on":"")});drawNav();if(k=="cart")drawCart();if(k=="ord"){drawOrd();poll()}if(k=="set")drawSet();window.scrollTo(0,0)}
function goSearch(){go("prod");document.getElementById("q").focus()}
/* home + carousel */
var ci=0,ct=null;
var ADDR_Q="Bunyodkor koʻchasi 1, Chilonzor, Toshkent";
var MAPSVG='<svg class="map" viewBox="0 0 360 190" role="img" aria-label="Map"><rect width="360" height="190" fill="var(--mb)"/><path d="M-10 150C60 130 110 172 180 152S300 122 370 142V200H-10z" fill="var(--mw)"/><rect x="226" y="16" width="94" height="58" rx="12" fill="var(--mg)"/><g stroke="var(--mr)" stroke-linecap="round" fill="none"><path d="M-10 60H370" stroke-width="10"/><path d="M-10 118H370" stroke-width="7"/><path d="M96 -10V200" stroke-width="9"/><path d="M200 -10V200" stroke-width="7"/><path d="M300 -10V200" stroke-width="6"/><path d="M-10 18L150 190" stroke-width="5"/></g><circle class="pin-ring" cx="200" cy="60" r="18" fill="#FFB800"/><ellipse cx="200" cy="62" rx="8" ry="3" fill="rgba(0,0,0,.22)"/><path d="M200 60C191 49 186 43 186 36a14 14 0 0 1 28 0c0 7-5 13-14 24z" fill="#FFB800" stroke="#fff" stroke-width="2"/><circle cx="200" cy="36" r="5" fill="#1B8A3A"/></svg>';
function contactHtml(){
 var c=CFG.ct,tel=String(c.phone).replace(/[^\d+]/g,""),wa=String(c.wa||tel).replace(/\D/g,"");
 var C=[];if(c.ig)C.push(["insta","Instagram",esc("@"+c.ig),"https://instagram.com/"+encodeURIComponent(c.ig),"c-ig"]);if(c.tg)C.push(["tg","Telegram",esc("@"+c.tg),"https://t.me/"+encodeURIComponent(c.tg),"c-tg"]);if(wa)C.push(["wa","WhatsApp",esc("+"+wa),"https://wa.me/"+wa,"c-wa"]);if(tel)C.push(["tel",t("ct_call"),esc(c.phone),"tel:"+tel,"c-ph"]);
 var q=encodeURIComponent(c.map||"");
 return '<p style="color:var(--mute);margin:-4px 0 14px">'+t("ct_sub")+'</p><div class="cl">'+C.map(function(c){return '<a class="ct" href="'+c[3]+'"'+(c[3].indexOf("http")==0?' target="_blank" rel="noopener"':'')+'><span class="ci '+c[4]+'">'+ic(c[0],26)+'</span><span><b>'+c[1]+'</b><small>'+c[2]+'</small></span><span class="go">'+ic("chev",20)+'</span></a>'}).join("")+'</div>'+
 '<h2>'+t("ct_loc")+'</h2><div class="mp">'+MAPSVG+'<div class="mi"><div class="ln">'+ic("pin")+'<div><b>'+t("ct_addr")+'</b></div></div><div class="ln">'+ic("clock")+'<div><b>'+t("ct_hrs")+'</b><small>'+t("ct_hrsv")+'</small></div></div><div class="mb2"><a href="https://www.google.com/maps/search/?api=1&query='+q+'" target="_blank" rel="noopener">Google Maps '+ic("ext",18)+'</a><a class="alt" href="https://yandex.com/maps/?text='+q+'" target="_blank" rel="noopener">Yandex Maps '+ic("ext",18)+'</a></div></div></div>';
}
function drawHome(){
 document.getElementById("p-home").innerHTML='<div class="car" id="car"></div><div class="dots" id="dots"></div><h2>'+t("contact")+'</h2>'+contactHtml()+'<h2>'+t("about")+'</h2><div class="abt"><div class="abh"><div class="abl">'+logo(64)+'</div><b>'+esc(CFG.name)+'</b></div>'+["a1","a2","a3"].map(function(k,i){return '<div class="abc" style="--i:'+i+'"><i class="abn">'+(i+1)+'</i><p>'+t(k)+'</p></div>'}).join("")+'</div>';revealAbout();
 var c=document.getElementById("car");ci=0;
 c.innerHTML=P.map(function(p){return '<div class="sl">'+(pimg(p)?'<img class="cp" alt="" loading="lazy" decoding="async" src="'+pimg(p)+'">':'<svg class="bg" viewBox="0 0 48 48" aria-hidden="true">'+PI[p.k]+'</svg>')+'<h3>'+tx(p.n)+'</h3><p>'+tx(p.d)+' · '+som(p.p)+' / '+t("kg")+'</p><button class="btn" onclick="add('+p.id+')">'+t("addL")+'</button></div>'}).join("");
 document.getElementById("dots").innerHTML=P.map(function(p,i){return '<i class="'+(i==0?"on":"")+'"></i>'}).join("");
 c.addEventListener("scroll",function(){var i=Math.round(c.scrollLeft/(c.clientWidth+12));if(i!=ci){ci=i;var d=document.querySelectorAll("#dots i");for(var k=0;k<d.length;k++)d[k].className=k==ci?"on":""}});
 ["touchstart","mousedown"].forEach(function(e){c.addEventListener(e,function(){clearInterval(ct)})});
 ["touchend","mouseup"].forEach(function(e){c.addEventListener(e,startCar)});
 startCar();
}
function startCar(){clearInterval(ct);ct=setInterval(function(){if(S.tab!="home")return;var c=document.getElementById("car");c.scrollTo({left:((ci+1)%P.length)*(c.clientWidth+12),behavior:"smooth"})},3000)}
/* products */
function drawProd(){
 var q=document.getElementById("q").value.trim().toLowerCase();
 var L=P.filter(function(p){return !q||p.n.concat(cyr(p.n[0])).join(" ").toLowerCase().indexOf(q)>-1});
 document.getElementById("plist").innerHTML=L.length?L.map(function(p){
  var a=avg(p.id),n=S.cart[p.id]||0,cnt=(S.reviews[p.id]||[]).length;
  return '<div class="item"><div class="pic">'+pv(p)+'</div><div><h3>'+tx(p.n)+'</h3><small>'+tx(p.d)+'</small>'+
  '<div style="font-size:var(--f13);margin-top:2px">'+(a?'<span class="stars">'+stars(a)+'</span> '+a.toFixed(1)+' ('+cnt+') ':'<span style="color:var(--mute)">'+t("noRate")+' </span>')+'<a href="#fikr" onclick="event.preventDefault();openRev('+p.id+')" style="color:var(--r);font-weight:700">'+t("revs")+'</a></div>'+
  '<div class="row"><span class="price">'+som(p.p)+'<small style="display:inline"> / '+t("kg")+'</small></span>'+(n?'<div class="qty"><button onclick="chg('+p.id+',-.5)" aria-label="'+t("less")+'">'+ic("minus",18)+'</button><b>'+kg(n)+'</b><button onclick="chg('+p.id+',.5)" aria-label="'+t("more")+'">'+ic("plus",18)+'</button></div>':'<button class="btn" onclick="add('+p.id+')">'+t("addS")+'</button>')+'</div></div></div>'}).join(""):'<div class="empty">'+t("none")+'</div>';
}
var tt=null;
function toast(m){document.getElementById("tm").textContent=m;document.getElementById("toast").className="on";clearTimeout(tt);tt=setTimeout(hideToast,3500)}
function hideToast(){document.getElementById("toast").className=""}
function add(id){if(S.vib&&navigator.vibrate){try{navigator.vibrate(12)}catch(e){}}S.cart[id]=(S.cart[id]||0)+1;refresh();toast(tx(pid(id).n)+" · "+kg(S.cart[id])+" "+t("inCart"))}
function chg(id,d){S.cart[id]=Math.round(((S.cart[id]||0)+d)*10)/10;if(S.cart[id]<=0)delete S.cart[id];refresh()}
function refresh(){drawProd();badge();if(S.tab=="cart")drawCart()}
function items(){return Object.keys(S.cart).filter(function(k){return pid(k)}).map(function(k){var p=pid(k);return{id:p.id,n:p.n,p:p.p,q:S.cart[k],k:p.k,im:p.im,img:p.img}})}
function sum(){return items().reduce(function(a,i){return a+i.p*i.q},0)}
function badge(){var n=items().length,b=document.getElementById("bd");if(!b)return;b.style.display=n?"grid":"none";b.textContent=n}
/* cart */
function gv(i,d){var e=document.getElementById(i);return e?e.value:d}
function drawCart(){
 var it=items(),v=document.getElementById("p-cart");
 if(!it.length){v.innerHTML='<h2>'+t("cart")+'</h2><div class="empty">'+ic("cart",44)+t("empty")+'<br><br><button class="btn" onclick="go(\'prod\')">'+t("toProd")+'</button></div>';return}
 var k=[gv("nm",S.prof.n),gv("ph",S.prof.p),gv("ad",S.prof.a),gv("nt",""),gv("tm2","")];
 v.innerHTML='<h2>'+t("cart")+'</h2><div class="sum">'+it.map(function(i,x){return '<div class="row" style="margin:0;padding:12px 0;'+(x?'border-top:1px solid var(--line)':'')+'"><div style="display:flex;gap:12px;align-items:center"><div class="pic" style="width:48px;height:48px">'+pv(i)+'</div><div><b>'+tx(i.n)+'</b><small>'+som(i.p*i.q)+'</small></div></div><div class="qty"><button onclick="chg('+i.id+',-.5)" aria-label="'+t("less")+'">'+ic("minus",18)+'</button><b>'+kg(i.q)+'</b><button onclick="chg('+i.id+',.5)" aria-label="'+t("more")+'">'+ic("plus",18)+'</button></div></div>'}).join("")+'</div>'+
 '<div class="total"><span>'+t("total")+'</span><span>'+som(sum())+'</span></div>'+
 '<h2 style="margin-top:20px">'+t("deliv")+'</h2>'+
 '<label for="nm">'+t("who")+'</label><input id="nm" autocomplete="name" placeholder="'+t("whoPh")+'" value="'+esc(k[0])+'">'+
 '<label for="ph">'+t("phone")+'</label><input id="ph" type="tel" placeholder="+998 90 123 45 67" autocomplete="tel" value="'+esc(k[1])+'">'+
 '<label for="ad">'+t("addr")+'</label><textarea id="ad" rows="2" placeholder="'+t("addrPh")+'">'+esc(k[2])+'</textarea>'+
 '<div class="lb">'+t("when")+'</div><div class="seg"><button class="'+(S.when=="asap"?"on":"")+'" onclick="setWhen(\'asap\')">'+t("asap")+'</button><button class="'+(S.when=="set"?"on":"")+'" onclick="setWhen(\'set\')">'+t("pickT")+'</button></div>'+
 (S.when=="set"?'<div class="two" style="margin-top:8px"><select id="dy" aria-label="'+t("day")+'" onchange="S.day=this.value"><option value="today"'+(S.day=="today"?" selected":"")+'>'+t("today")+'</option><option value="tom"'+(S.day=="tom"?" selected":"")+'>'+t("tom")+'</option></select><input id="tm2" type="time" aria-label="'+t("hour")+'" value="'+esc(k[4])+'"></div>':'')+
 '<label for="nt">'+t("note")+'</label><input id="nt" placeholder="'+t("notePh")+'" value="'+esc(k[3])+'">'+
 '<p class="err" id="err"></p><button class="btn full" onclick="order()">'+t("place")+' · '+som(sum())+'</button>';
}
function setWhen(w){S.when=w;drawCart()}
function order(ok){
 var n=gv("nm","").trim(),p=gv("ph","").trim(),a=gv("ad","").trim(),e=document.getElementById("err"),when=t("asap");
 if(!n){e.textContent=t("eN");return}
 if(p.replace(/\D/g,"").length<9){e.textContent=t("eP");return}
 if(!a){e.textContent=t("eA");return}
 if(S.when=="set"){var tm=gv("tm2","");if(!tm){e.textContent=t("eT");return}
  if(S.day=="today"){var now=new Date(),h=tm.split(":");if(+h[0]*60+ +h[1]<=now.getHours()*60+now.getMinutes()){e.textContent=t("ePast");return}}
  when=t(S.day=="today"?"today":"tom")+", "+tm}
 if(!ok){sheet('<div style="text-align:center;padding:8px"><h2>'+t("cwT")+'</h2><p style="font-size:var(--f18);line-height:1.5">'+t("cwX")+'</p><button class="btn full" onclick="order(1)">'+t("cwOk")+'</button><button class="btn alt full" onclick="closeSheet()">'+t("cwNo")+'</button></div>');return}
 var o={id:1000+S.orders.length+1,date:new Date().toLocaleString("ru-RU"),items:items(),total:sum(),who:n,phone:p,addr:a,when:when,note:gv("nt","").trim(),st:KJ_API?"sending":"tg"};
 if(!KJ_API&&!tgReady()){sheet('<div style="text-align:center;padding:8px"><h2>'+t("nosend")+'</h2><a class="btn full" style="display:block;text-decoration:none;font-size:var(--f18)" href="tel:'+String(CFG.ct.phone||"").replace(/[^\d+]/g,"")+'">'+esc(CFG.ct.phone||"")+'</a><button class="btn alt full" onclick="closeSheet()">'+t("okb")+'</button></div>');return}
 var tgu=KJ_API?"":tgUrl(o);if(tgu)window.open(tgu,"_blank");
 S.orders.push(o);S.cart={};S.when="asap";save();badge();drawProd();drawCart();
 sheet('<div style="text-align:center;padding:8px"><div style="width:64px;height:64px;border-radius:32px;background:var(--soft);color:var(--r);display:grid;place-items:center;margin:0 auto 12px">'+ic("check",32)+'</div><h2>'+t("orderW")+' №'+o.id+' '+t("sentw")+'</h2><p style="color:var(--mute)">'+t("dl")+' '+esc(when)+'</p><div id="tgl"></div><button class="btn full" onclick="closeSheet();go(\'ord\')">'+t("viewO")+'</button></div>');
 if(KJ_API)deliver(o);else sheet(tgSheet(o,tgu));
}
/* Telegram: matn avtomatik yoziladi, mijoz faqat "Yuborish" ni bosadi */
var TPL0="🆕 Yangi buyurtma №{id}\n\n👤 Kimga: {name}\n📞 Telefon: {phone}\n📍 Manzil: {address}\n🕒 Vaqt: {time}\n{note}\n🛒 Mahsulotlar:\n{items}\n\n💰 Jami: {total}";
var SAMPLE={id:1001,who:"Ali Valiyev",phone:"+998 90 123 45 67",addr:"Toshkent, Chilonzor, 1-uy",when:"Imkon qadar tezroq",note:"",items:[{n:["Tovuq"],q:1.5,p:42000},{n:["Jigar"],q:1,p:30000}],total:93000};
function tgReady(){return /^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(CFG.ct.tg||"")}
function tgNorm(v){return String(v||"").trim().replace(/^(https?:\/\/)?(www\.)?(t|telegram)\.me\//i,"").replace(/^@/,"").split(/[\/?#\s]/)[0]}
function setTg(v){CFG.ct.tg=tgNorm(v);chgC()}
function num(n){return Math.round(n).toLocaleString("ru-RU")}
function buildMsg(o){
 var L=o.items.map(function(i){return "• "+i.n[0]+": "+(i.q%1?i.q.toFixed(1).replace(".",","):i.q)+" kg × "+num(i.p)+" = "+num(i.p*i.q)+" soʻm"}).join("\n");
 var V={id:o.id,name:o.who,phone:o.phone,address:o.addr,time:o.when,items:L,total:num(o.total)+" soʻm",note:o.note?"💬 Izoh: "+o.note:""};
 return(CFG.tpl||TPL0).replace(/\{(\w+)\}/g,function(_,k){return V[k]==null?"":V[k]}).replace(/\n{3,}/g,"\n\n").trim();
}
function tgUrl(o){return tgReady()?"https://t.me/"+CFG.ct.tg+"?text="+encodeURIComponent(buildMsg(o)):""}
function tgSheet(o,u){return '<div style="text-align:center;padding:8px"><div style="width:64px;height:64px;border-radius:32px;background:var(--soft);color:var(--r);display:grid;place-items:center;margin:0 auto 12px">'+ic("check",32)+'</div><h2>'+t("tg1")+' №'+o.id+'</h2><p style="font-size:var(--f18);line-height:1.5">'+t("tg2")+'</p><a class="btn full" style="display:block;text-decoration:none;text-align:center;font-size:var(--f18)" href="'+esc(u)+'" target="_blank" rel="noopener">'+t("tg3")+'</a><button class="btn alt full" onclick="closeSheet();go(\'ord\')">'+t("viewO")+'</button></div>'}
function tOrd(){
 var ok=tgReady();
 return '<p style="margin-top:0">'+(ok?'Buyurtmalar <b>@'+esc(CFG.ct.tg)+'</b> Telegramiga yuboriladi. Mijoz faqat Telegramdagi <b>Yuborish</b> tugmasini bosadi.':'<b style="color:var(--err)">Telegram nomi kiritilmagan.</b> Pastga yozing, aks holda mijoz buyurtma yubora olmaydi.')+'</p>'+
 fl("Buyurtma keladigan Telegram nomi (@ belgisiz)","tgo",CFG.ct.tg,"setTg(this.value)")+
 '<label for="tpl">Xabar matni (tayyor matn)</label><textarea id="tpl" rows="12" oninput="CFG.tpl=this.value;chgC();document.getElementById(\'tplp\').textContent=buildMsg(SAMPLE)">'+esc(CFG.tpl||TPL0)+'</textarea>'+
 '<small>Belgilar: {id} {name} {phone} {address} {time} {items} {total} {note}</small><div class="lb">Namuna (mijozga shunday yoziladi)</div><pre class="pre" id="tplp">'+esc(buildMsg(SAMPLE))+'</pre>'+
 (CFG.tpl?'<button class="btn alt full" onclick="CFG.tpl=null;chgC();admDraw()">Asl matnni qaytarish</button>':'')+
 (ok?'<a class="btn alt full" style="display:block;text-align:center;text-decoration:none" target="_blank" rel="noopener" href="'+esc(tgUrl(SAMPLE))+'">Telegramda sinab koʻrish</a>':'');
}
function ostat(o){
 var k=o.st=="accepted"?"stat":o.st=="fail"?"fail":"pend",c=o.st=="accepted"?"var(--r)":o.st=="fail"?"var(--err)":"var(--mute)";
 return '<span style="text-align:right"><b style="color:'+c+';font-size:var(--f13)">'+t(k)+'</b>'+(o.st=="fail"?'<br><button class="btn alt" style="margin-top:6px" onclick="resend('+o.id+')">'+t("retry")+'</button>':'')+(o.st=="tg"&&tgReady()?'<br><a class="btn alt" style="display:inline-block;margin-top:6px;text-decoration:none" href="'+esc(tgUrl(o))+'" target="_blank" rel="noopener">'+t("tgs")+'</a>':'')+'</span>';
}
function sendOrder(o){
 var pl={items:o.items.map(function(i){return{name:i.n[0],qty:i.q,price:i.p}}),total:o.total,who:o.who,phone:o.phone,addr:o.addr,when:o.when,note:o.note,lang:S.lang=="uzc"?"uz":S.lang};
 return fetch(KJ_API+"/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(pl)})
 .then(function(r){if(!r.ok)throw new Error("send");return r.json()})
 .then(function(j){o.sid=j.id;o.tok=j.token;o.bot=/^https:\/\/t\.me\//.test(j.botLink||"")?j.botLink:"";o.st="new"})
}
function deliver(o){o.st="sending";sendOrder(o).catch(function(){o.st="fail"}).then(function(){save();showTg(o);if(S.tab=="ord")drawOrd()})}
function resend(id){var o=S.orders.filter(function(x){return x.id==id})[0];if(o){drawOrd();deliver(o)}}
function showTg(o){
 var e=document.getElementById("tgl");if(!e)return;
 var tel=String(CFG.ct.phone||"").replace(/[^\d+]/g,"");
 e.innerHTML=o.st=="fail"?'<p class="err">'+t("nosend")+' <a href="tel:'+tel+'" style="color:var(--r)">'+esc(CFG.ct.phone||"")+'</a></p>':(o.bot?'<a class="btn alt full" style="display:block;text-align:center;text-decoration:none;margin-bottom:4px" href="'+esc(o.bot)+'" target="_blank" rel="noopener">'+t("tgb")+'</a><small style="text-align:center;margin:0 0 10px">'+t("tgh")+'</small>':'');
}
function accNotice(o){sheet('<div style="text-align:center;padding:8px"><div style="width:64px;height:64px;border-radius:32px;background:var(--soft);color:var(--r);display:grid;place-items:center;margin:0 auto 12px">'+ic("check",32)+'</div><h2>'+t("acc1")+'</h2><p style="color:var(--mute);font-size:var(--f16)">'+t("orderW")+' №'+(o.sid||o.id)+'. '+t("acc2")+'</p><button class="btn full" onclick="closeSheet()">'+t("okb")+'</button></div>')}
function poll(){
 if(!KJ_API||!S.user)return;
 S.orders.forEach(function(o){if(!o.sid||o.st!="new")return;
  fetch(KJ_API+"/api/orders/"+o.sid+"?k="+encodeURIComponent(o.tok)).then(function(r){return r.json()}).then(function(j){
   if(j&&j.status=="accepted"&&o.st!="accepted"){o.st="accepted";save();if(S.tab=="ord")drawOrd();accNotice(o)}}).catch(function(){})})
}
function drawOrd(){
 document.getElementById("p-ord").innerHTML='<h2>'+t("myO")+'</h2>'+(S.orders.length?S.orders.slice().reverse().map(function(o){return '<div class="item" style="grid-template-columns:1fr"><div><div class="row" style="margin:0"><h3>'+t("orderW")+' №'+(o.sid||o.id)+'</h3>'+ostat(o)+'</div><small>'+esc(o.date)+'</small><div style="margin:10px 0">'+o.items.map(function(i){return esc(tx(i.n))+' · '+kg(i.q)}).join("<br>")+'</div><small>'+t("lTo")+' '+esc(o.who||"")+', '+esc(o.phone||"")+'</small><small>'+t("lAd")+' '+esc(o.addr)+'</small><small>'+t("lTm")+' '+esc(o.when||"")+'</small>'+(o.note?'<small>'+t("lNt")+' '+esc(o.note)+'</small>':'')+'<div class="row"><span class="price">'+som(o.total)+'</span></div></div></div>'}).join(""):'<div class="empty">'+ic("ord",44)+t("noO")+'<br><br><button class="btn" onclick="go(\'prod\')">'+t("first")+'</button></div>');
}
/* settings */
function drawSet(){
 var d=isDark(),i=FS.indexOf(S.fs);
 document.getElementById("p-set").innerHTML='<h2>'+t("set")+'</h2>'+instBox()+accBox()+
 '<div class="box" style="padding:2px 16px"><div class="set"><span>'+t("dark")+'</span><button class="btn alt" onclick="toggleTheme()">'+t(d?"off":"on")+'</button></div>'+
 '<div class="set"><span>'+t("fsz")+'</span><div class="fz"><button class="btn alt" aria-label="'+t("smaller")+'" onclick="setFs(-1)"'+(i<=0?" disabled":"")+' style="font-size:13px">A−</button><b>'+Math.round(S.fs*100)+'%</b><button class="btn alt" aria-label="'+t("bigger")+'" onclick="setFs(1)"'+(i>=FS.length-1?" disabled":"")+' style="font-size:19px">A+</button></div></div>'+
 '<div class="set" style="border:0"><span>'+t("clr")+'</span><button class="btn alt" onclick="clearOrders()">'+t("off")+'</button></div></div>'+
 moreBox()+'<div class="box"><h3 style="font-size:var(--f16);margin-bottom:12px">'+t("lang")+'</h3><div class="seg">'+LG.map(function(l){return '<button class="'+(S.lang==l[0]?"on":"")+'" onclick="setLang(\''+l[0]+'\')">'+l[1]+'</button>'}).join("")+'</div></div>'+
 '<p style="text-align:center;color:var(--mute)">'+esc(CFG.name)+' · 1.0</p>';
}
/* ---- Ilovani yuklab olish (PWA) ---- */
var DEF=null;
function isStandalone(){try{return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true}catch(e){return false}}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();DEF=e;var b=document.getElementById("inst");if(b&&!isStandalone())b.hidden=false});
window.addEventListener("appinstalled",function(){DEF=null;var b=document.getElementById("inst");if(b)b.hidden=true;try{closeSheet()}catch(e){}});
function installApp(){
 if(DEF){var p=DEF;DEF=null;p.prompt();if(p.userChoice)p.userChoice.then(function(){drawSet()});return}
 var ua=navigator.userAgent||"",ios=/iPad|iPhone|iPod/.test(ua)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1),and=/Android/.test(ua);
 var k=ios?"instIos":and?"instAnd":"instMac";
 sheet('<div style="padding:6px 4px"><h2 style="margin:0 0 10px">'+t("instT")+'</h2><p style="white-space:pre-line;line-height:1.6;font-size:var(--f16)">'+t(k)+'</p><button class="btn full" onclick="closeSheet()">'+t("okb")+'</button></div>');
}
function instBox(){
 if(isStandalone())return '<div class="box"><b>'+t("instOk")+'</b></div>';
 return '<div class="box"><h3 style="font-size:var(--f16);margin:0 0 6px">'+t("instT")+'</h3><p style="margin:0 0 12px;opacity:.8">'+t("instD")+'</p><button class="btn full" onclick="installApp()">'+ic("dl",20)+' '+t("instB")+'</button></div>';
}
(function(){
 if(!/^https?:$/.test(location.protocol))return;
 if(document.querySelector('link[rel="manifest"]')){
  if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
 }else{
  try{
   var u=location.href.split("#")[0],m={name:"Kesh Joʻja",short_name:"Kesh Joʻja",lang:"uz",start_url:u,scope:u,display:"standalone",background_color:"#14702c",theme_color:"#1B8A3A",icons:[{src:"assets/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"assets/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"assets/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}]};
   var l=document.createElement("link");l.rel="manifest";l.href=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:"application/manifest+json"}));document.head.appendChild(l);
  }catch(e){}
 }
})();
function moreBox(){
 var sw=[["","#1B8A3A"],["#D62F2F","#D62F2F"],["#F28C28","#F28C28"],["#2563EB","#2563EB"],["#7C3AED","#7C3AED"]],cur=S.col||"";
 function row(k,l,last){return '<div class="set"'+(last?' style="border:0"':'')+'><span>'+t(l)+'</span><button class="btn alt" onclick="tgl(\''+k+'\')">'+t(S[k]?"off":"on")+'</button></div>'}
 return '<div class="box" style="padding:2px 16px"><h3 style="font-size:var(--f16);margin:14px 0 2px">'+t("moreT")+'</h3>'+
 '<div class="set"><span>'+t("colT")+'</span><div style="display:flex;gap:9px">'+sw.map(function(c){return '<button aria-label="'+c[1]+'" onclick="setUCol(\''+c[0]+'\')" style="width:30px;height:30px;padding:0;border-radius:50%;cursor:pointer;background:'+c[1]+';border:3px solid '+(cur==c[0]?'var(--ink)':'transparent')+'"></button>'}).join("")+'</div></div>'+
 row("anim","anT")+row("spl","spT")+row("vib","vbT",1)+'</div>';
}
function setUCol(v){S.col=v||null;save();applyBrand();drawSet()}
function applyAnim(){document.documentElement.classList.toggle("noanim",!S.anim)}
function tgl(k){S[k]=!S[k];save();if(k=="anim")applyAnim();drawSet()}
function saveProf(){S.prof={n:gv("pn","").trim(),p:gv("pp","").trim(),a:gv("pa","").trim()};save();document.getElementById("pok").textContent=t("saved")}
function setFs(d){var i=FS.indexOf(S.fs)+d;if(i<0||i>=FS.length)return;S.fs=FS[i];save();applyFs();drawSet()}
function applyFs(){document.documentElement.style.setProperty("--fs",S.fs)}
function setLang(l){S.lang=l;save();drawAll()}
function clearOrders(){sheet('<h2>'+t("clrQ")+'</h2><p style="color:var(--mute)">'+t("clrT")+'</p><button class="btn full" onclick="S.orders=[];save();closeSheet()">'+t("yes")+'</button><button class="btn alt full" onclick="closeSheet()">'+t("no")+'</button>')}
/* sheet & reviews */
function sheet(h){document.getElementById("sbody").innerHTML=h;document.getElementById("sheet").className="sheet open"}
function closeSheet(){document.getElementById("sheet").className="sheet"}
var rs=0;
function openRev(id){
 var p=pid(id),r=S.reviews[id]||[];rs=0;
 sheet('<h2>'+tx(p.n)+'</h2>'+(r.length?r.slice().reverse().map(function(x){return '<div class="rev"><span class="stars">'+stars(x.s)+'</span> <b>'+esc(x.u)+'</b><div>'+esc(x.t)+'</div></div>'}).join(""):'<div class="empty" style="padding:14px">'+t("noRev")+'</div>')+
 '<h2 style="margin-top:16px">'+t("leave")+'</h2><div class="pick" id="pick" role="radiogroup" aria-label="'+t("rate")+'">'+[1,2,3,4,5].map(function(i){return '<span onclick="setS('+i+')">★</span>'}).join("")+'</div>'+
 '<label for="ru">'+t("yName")+'</label><input id="ru"><label for="rt">'+t("yRev")+'</label><textarea id="rt" rows="3"></textarea><p class="err" id="rerr"></p>'+
 '<button class="btn full" onclick="sendRev('+id+')">'+t("send")+'</button>');
}
function setS(i){rs=i;var s=document.querySelectorAll("#pick span");for(var k=0;k<s.length;k++)s[k].className=k<i?"on":""}
function sendRev(id){
 var u=gv("ru","").trim(),x=gv("rt","").trim();
 if(!rs||!u){document.getElementById("rerr").textContent=t("eR");return}
 (S.reviews[id]=S.reviews[id]||[]).push({s:rs,u:u,t:x});save();drawProd();openRev(id);
}
/* auth */
var BR={apple:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>',
google:'<svg viewBox="0 0 48 48" width="24" height="24" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>'};
function logo(n){return '<img src="'+(CFG.logo||LOGO)+'" width="'+n+'" height="'+n+'" alt="" style="display:block;border-radius:'+Math.round(n*.23)+'px">'}
var AL=[["uz","Oʻzbekcha"],["ru","Русский"]];
var AS={step:"home",k:"google",i:-1};
var EMR=/^[^@\s]+@[^@\s]+\.[^@\s]+$/;
function hs(p){var x="kj:"+p;if(window.crypto&&crypto.subtle&&window.TextEncoder){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(x)).then(function(b){return Array.from(new Uint8Array(b)).map(function(v){return("0"+v.toString(16)).slice(-2)}).join("")})}var h=5381;for(var i=0;i<x.length;i++)h=((h<<5)+h+x.charCodeAt(i))|0;return Promise.resolve("w"+h)}
function accs(k){try{return JSON.parse(localStorage.getItem("kj_a_"+k)||"[]")}catch(e){return[]}}
function setAccs(k,L){try{localStorage.setItem("kj_a_"+k,JSON.stringify(L.slice(0,6)))}catch(e){}}
function avc(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return["#E4312B","#1A73E8","#188038","#E37400","#9334E6","#D01884"][Math.abs(h)%6]}
function auGo(k){AS.k=k;AS.i=-1;AS.step=accs(k).length?"choose":"add";drawAuth()}
function auBack(){AS.step=AS.step=="pass"?"choose":(AS.step=="add"&&accs(AS.k).length?"choose":"home");drawAuth()}
function auPick(i){AS.i=i;AS.step="pass";drawAuth()}
function auAdd(){AS.step="add";drawAuth()}
function auPw(){var e=document.getElementById("apw"),h=e.type=="password";e.type=h?"text":"password";document.getElementById("pwb").textContent=t(h?"au_hd":"au_sh")}
function auFs(d){var i=FS.indexOf(S.fs)+d;if(i<0||i>=FS.length)return;S.fs=FS[i];save();applyFs();drawAuth()}
function auPass(){
 var A=accs(AS.k),a=A[AS.i],er=document.getElementById("aerr"),pw=gv("apw","");
 if(!a)return;if(!pw){er.textContent=t("au_wp");return}
 hs(pw).then(function(h){
  if(a.h&&a.h!==h){er.textContent=t("au_wp");return}
  if(!a.h){a.h=h;setAccs(AS.k,A)}
  login({type:AS.k,id:a.id,name:a.name})})
}
function auAddGo(){
 var em=gv("aem","").trim().toLowerCase(),pw=gv("apw",""),er=document.getElementById("aerr");
 if(!EMR.test(em)){er.textContent=t("au_e1");return}
 if(pw.length<6){er.textContent=t("au_np");return}
 hs(pw).then(function(h){var A=accs(AS.k),j=-1;A.forEach(function(x,n){if(x.id==em)j=n});
  if(j>=0){if(A[j].h&&A[j].h!==h){er.textContent=t("au_wp");return}A[j].h=h}else A.unshift({id:em,name:em.split("@")[0],h:h});
  setAccs(AS.k,A);login({type:AS.k,id:em,name:em.split("@")[0]})})
}
function login(u){S.user=u;if(u.phone&&!S.prof.p)S.prof.p=u.phone;if(u.name&&!S.prof.n)S.prof.n=u.name;save();closeSheet();S.tab="home";drawAll();go("home")}
function logout(){S.user=null;save();AS={step:"home",k:"google",i:-1};S.tab="home";go("home");drawAll()}
function accBox(){return S.user?'<div class="box"><h3 style="font-size:var(--f16)">'+t("au_ac")+'</h3><small style="margin:4px 0 12px">'+esc(S.user.id)+'</small><button class="btn alt" onclick="logout()">'+t("au_out")+'</button></div>':''}
function pwBox(go){return '<label for="apw">'+t("au_pw")+'</label><div class="pw"><input id="apw" type="password" autocomplete="current-password" onkeydown="if(event.key==\'Enter\')'+go+'()"><button type="button" id="pwb" onclick="auPw()">'+t("au_sh")+'</button></div><p class="err" id="aerr"></p><button class="btn full" style="margin-top:0" onclick="'+go+'()">'+t("au_in")+'</button><small class="nt">'+t("au_nt")+'</small>'}
function fmtPh(v){var d=String(v).replace(/\D/g,"");if(/^\+?998\s?/.test(String(v).trim()+" ")&&d.indexOf("998")==0&&(/^\+/.test(String(v).trim())||/^998\s/.test(String(v).trim())||d.length>=12))d=d.slice(3);d=d.slice(0,9);var r="+998";if(d.length)r+=" "+d.slice(0,2);if(d.length>2)r+=" "+d.slice(2,5);if(d.length>5)r+=" "+d.slice(5,7);if(d.length>7)r+=" "+d.slice(7,9);return d.length?r:"+998 "}
function auPhGo(){var v=fmtPh(gv("aph","")),d=v.replace(/\D/g,"").slice(3),er=document.getElementById("aerr");if(d.length!=9){er.textContent=t("au_pe");var e=document.getElementById("aph");if(e){e.classList.remove("shk");void e.offsetWidth;e.classList.add("shk")}return}login({type:"phone",id:"+998"+d,name:"",phone:v})}
function revealAbout(){var els=document.querySelectorAll(".abc");if(!("IntersectionObserver" in window)){for(var i=0;i<els.length;i++)els[i].classList.add("in");return}var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.2});for(var j=0;j<els.length;j++)io.observe(els[j])}
function drawAuth(){
 var el=document.getElementById("auth");
 if(S.user){el.style.display="none";document.body.classList.remove("locked");return}
 document.body.classList.add("locked");el.style.display="block";
 if(S.lang!="uz"&&S.lang!="ru"){S.lang="uz";save()}
 var k=AS.k,st=AS.step,body="",tel=String(CFG.ct.phone||"").replace(/[^\d+]/g,"");
 if(st=="home"){
   body='<h1>'+t("au_t")+'</h1><p class="sub">'+t("au_sp")+'</p>'+
   '<label for="aph" style="margin-top:0">'+t("au_pl")+'</label><input id="aph" type="tel" inputmode="numeric" autocomplete="tel" placeholder="+998 90 123 45 67" value="+998 " oninput="this.value=fmtPh(this.value)" onkeydown="if(event.key==\'Enter\')auPhGo()">'+
   '<p class="err" id="aerr"></p><button class="btn full" style="margin-top:0" onclick="auPhGo()">'+t("au_in")+'</button><small class="nt">'+t("au_pn")+'</small>'+
   (tel?'<p class="help">'+t("au_help")+' <a href="tel:'+tel+'">'+esc(CFG.ct.phone)+'</a></p>':'');
  }else if(st=="choose"){
  body='<button class="bk" onclick="auBack()">← '+t("au_back")+'</button><h1>'+t("au_ch")+'</h1><p class="sub">'+t("au_cs")+'</p>'+
  accs(k).map(function(a,i){return '<button class="ac" onclick="auPick('+i+')"><span class="av" style="background:'+avc(a.id)+'">'+esc((a.name||a.id).charAt(0).toUpperCase())+'</span><span style="min-width:0"><b style="display:block">'+esc(a.name||a.id)+'</b><small>'+esc(a.id)+'</small></span></button>'}).join("")+
  '<button class="ac" onclick="auAdd()"><span class="av" style="background:var(--bg);color:var(--ink);border:2px solid var(--line)">+</span><b>'+t("au_add")+'</b></button>';
 }else if(st=="pass"){
  var a=accs(k)[AS.i]||{id:"",name:""};
  body='<button class="bk" onclick="auBack()">← '+t("au_back")+'</button><h1>'+t("au_pt")+'</h1><div class="ac" style="cursor:default"><span class="av" style="background:'+avc(a.id)+'">'+esc((a.name||a.id||"?").charAt(0).toUpperCase())+'</span><span style="min-width:0"><b style="display:block">'+esc(a.name||a.id)+'</b><small>'+esc(a.id)+'</small></span></div>'+pwBox("auPass");
 }else{
  body='<button class="bk" onclick="auBack()">← '+t("au_back")+'</button><h1>'+t("au_add")+'</h1><label for="aem" style="margin-top:0">Email</label><input id="aem" type="email" inputmode="email" autocomplete="email">'+pwBox("auAddGo");
 }
 el.innerHTML='<div class="au"><div class="hero"><div class="hb2">'+logo(72)+esc(CFG.name)+'</div>'+
 '<div class="lgc" style="margin-top:14px">'+AL.map(function(l){return '<button class="'+(S.lang==l[0]?"on":"")+'" onclick="setLang(\''+l[0]+'\')">'+l[1]+'</button>'}).join("")+'</div>'+
 '</div>'+
 '<div class="fr"><div class="cardx">'+body+'</div></div></div>';
}
/* config */
var CFG0={name:"Kesh Joʻja",logo:null,color:null,accent:null,txt:{},prod:null,tpl:null,ct:{phone:"+998 90 123 45 67",wa:"998901234567",ig:"keshjoja",tg:"",map:"Bunyodkor koʻchasi 1, Chilonzor, Toshkent"}};
function cl(o){return JSON.parse(JSON.stringify(o))}
var CFG=cl(CFG0),DD=cl(D),PD=cl(P);
function mergeC(b,o){var r=cl(b);if(o&&typeof o=="object"){["name","logo","color","accent","prod","tpl"].forEach(function(k){if(k in o)r[k]=o[k]});if(o.txt)r.txt=o.txt;if(o.ct)Object.keys(o.ct).forEach(function(k){r.ct[k]=o.ct[k]})}return r}
function readPub(){try{return mergeC(CFG0,JSON.parse(document.getElementById("kjcfg").textContent))}catch(e){return cl(CFG0)}}
function loadCfg(){CFG=readPub();try{var d=localStorage.getItem("kj_draft");if(d)CFG=mergeC(CFG0,JSON.parse(d))}catch(e){}}
function hx(h){h=h.replace("#","");return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function mx(a,b,k){var x=hx(a),y=hx(b);return"#"+[0,1,2].map(function(i){return("0"+Math.round(x[i]*(1-k)+y[i]*k).toString(16)).slice(-2)}).join("")}
function applyBrand(){
 var r=document.documentElement.style,d=isDark(),C=S.col||CFG.color;
 if(C){r.setProperty("--r",C);r.setProperty("--rd",mx(C,"#000000",.3));r.setProperty("--rl",mx(C,"#ffffff",.15));r.setProperty("--soft",mx(C,d?"#131F18":"#FFFFFF",d?.8:.88))}
 else["--r","--rd","--rl","--soft"].forEach(function(k){r.removeProperty(k)});
 if(CFG.accent)r.setProperty("--y",CFG.accent);else r.removeProperty("--y");
 var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.setAttribute("content",C||"#1B8A3A");
 if(CFG.logo){var l=document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]');for(var i=0;i<l.length;i++)l[i].setAttribute("href",CFG.logo)}
}
function applyCfg(){
 Object.keys(DD).forEach(function(k){D[k]=(CFG.txt&&CFG.txt[k])||DD[k]});
 P.length=0;(CFG.prod||PD).forEach(function(p){var q=Object.assign({},p);if(!q.img&&q.im!=null)q.img=IMG[q.im];P.push(q)});
 CFG.ct.tg=tgNorm(CFG.ct.tg);document.getElementById("hname").textContent=CFG.name;document.title=CFG.name;applyBrand();
}
/* admin (hidden: 4 taps on Home) */
var AH=["e3473a20aa5e2c21e841112dd46dc4b6bbd1b5c233856c0bfff6ebf7b58555cb","w-1495934525"],hT=[],adF=0,adL=0;
function homeTap(){go("home");var n=Date.now();hT=hT.filter(function(x){return n-x<2500});hT.push(n);if(hT.length>=4){hT=[];adminAsk()}}
function adminAsk(){sheet('<h2>Admin</h2><label for="acode">Kod</label><input id="acode" type="password" inputmode="numeric" autocomplete="off" onkeydown="if(event.key==\'Enter\')adminGo()"><p class="err" id="acerr"></p><button class="btn full" onclick="adminGo()">Kirish</button>');setTimeout(function(){var e=document.getElementById("acode");if(e)e.focus()},60)}
function adminGo(){
 var er=document.getElementById("acerr");
 if(Date.now()<adL){er.textContent="Koʻp urinish. 30 soniyadan soʻng urining.";return}
 hs("A"+gv("acode","")).then(function(h){if(h==AH[0]||h==AH[1]){adF=0;closeSheet();admOpen()}else{adF++;if(adF>=5){adL=Date.now()+30000;adF=0}er.textContent="Kod notoʻgʻri."}})
}
var AM={tab:"brand",pe:null,pi:-1,tk:null,q:"",msg:""},dT=null;
var ATABS=[["brand","Brend"],["color","Ranglar"],["prod","Mahsulotlar"],["txt","Matnlar"],["ct","Aloqa"],["ord","Buyurtma"],["more","Boshqa"]];
var PRESETS=[["#1B8A3A","Yashil"],["#D32F2F","Qizil"],["#1565C0","Koʻk"],["#7B1FA2","Binafsha"],["#EF6C00","Toʻq sariq"],["#263238","Qora"]];
function admOpen(){AM.tab="brand";AM.pe=null;AM.tk=null;AM.msg="";document.getElementById("adm").className="on";admDraw()}
function admClose(){document.getElementById("adm").className=""}
function setMsg(m){AM.msg=m;var e=document.getElementById("ast");if(e)e.textContent=m}
function chgC(){clearTimeout(dT);dT=setTimeout(function(){try{localStorage.setItem("kj_draft",JSON.stringify(CFG));setMsg("Qoralama saqlandi. Hamma koʻrishi uchun eʼlon qiling.")}catch(e){setMsg("Xotira toʻldi: rasmlarni kamaytiring.")}drawAll()},300)}
function fl(l,id,v,on){return '<label for="'+id+'">'+l+'</label><input id="'+id+'" value="'+esc(v)+'" oninput="'+on+'">'}
function txSetK(k,i,v){if(!CFG.txt[k])CFG.txt[k]=D[k].slice();CFG.txt[k][i]=v;chgC()}
function tri(k){return[["Oʻzbekcha",0],["Русский",1],["English",2]].map(function(x){return '<input style="margin-bottom:8px" aria-label="'+x[0]+'" placeholder="'+x[0]+'" value="'+esc(D[k][x[1]])+'" oninput="txSetK(\''+k+'\','+x[1]+',this.value)">'}).join("")}
function upImg(el,sz,mode){
 var f=el.files&&el.files[0];if(!f)return;var rd=new FileReader();
 rd.onload=function(){var im=new Image();im.onload=function(){
  var c=document.createElement("canvas");c.width=c.height=sz;var x=c.getContext("2d");
  if(mode=="logo"){var k=Math.min(sz/im.width,sz/im.height),w=im.width*k,h=im.height*k;x.drawImage(im,(sz-w)/2,(sz-h)/2,w,h)}
  else{x.fillStyle="#fff";x.fillRect(0,0,sz,sz);var m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,sz,sz)}
  var u=c.toDataURL(mode=="logo"?"image/png":"image/jpeg",.86);
  if(mode=="logo"){CFG.logo=u;chgC()}else{AM.pe.img=u;AM.pe.im=null}
  admDraw()};im.src=rd.result};
 rd.readAsDataURL(f);el.value=""
}
function tBrand(){return '<label for="bn" style="margin-top:0">Ilova nomi</label><input id="bn" value="'+esc(CFG.name)+'" oninput="CFG.name=this.value;chgC()">'+
 '<div class="lb">Logo</div><div class="lgrow"><img src="'+(CFG.logo||LOGO)+'" alt=""><div><label class="btn alt" style="display:inline-block;margin:0">Rasm tanlash<input type="file" accept="image/*" hidden onchange="upImg(this,256,\'logo\')"></label>'+(CFG.logo?'<div style="height:8px"></div><button class="btn alt" onclick="CFG.logo=null;chgC();admDraw()">Asl logoni qaytarish</button>':'')+'</div></div><small style="margin-top:12px">Kvadrat rasm yaxshi chiqadi. Logo sarlavhada, kirish oynasida va ikonkada oʻzgaradi.</small>'}
function setCol(v,keep){CFG.color=v;chgC();if(!keep)admDraw()}
function tColor(){return '<div class="lb" style="margin-top:0">Tayyor ranglar</div><div class="sw">'+PRESETS.map(function(p){return '<button aria-label="'+p[1]+'" style="background:'+p[0]+'" class="'+(CFG.color==p[0]||(!CFG.color&&p[0]=="#1B8A3A")?"on":"")+'" onclick="setCol(\''+p[0]+'\')"></button>'}).join("")+'</div>'+
 '<label for="cp">Asosiy rang</label><input id="cp" type="color" value="'+(CFG.color||"#1B8A3A")+'" oninput="setCol(this.value,1)">'+
 '<label for="ca">Qoʻshimcha rang (yulduzcha, belgilar)</label><input id="ca" type="color" value="'+(CFG.accent||"#FFB800")+'" oninput="CFG.accent=this.value;chgC()">'+
 '<button class="btn alt full" style="margin-top:18px" onclick="CFG.color=null;CFG.accent=null;chgC();admDraw()">Asl ranglarga qaytarish</button>'}
function pSer(p){var q=Object.assign({},p);if(q.img&&q.im!=null&&q.img===IMG[q.im])delete q.img;return q}
function pEnsure(){if(!CFG.prod)CFG.prod=P.map(function(p){return cl(pSer(p))})}
function nextId(){var m=0;P.forEach(function(p){if(p.id>m)m=p.id});return m+1}
function pMove(i,d){pEnsure();var j=i+d;if(j<0||j>=CFG.prod.length)return;var x=CFG.prod[i];CFG.prod[i]=CFG.prod[j];CFG.prod[j]=x;chgC();admDraw()}
function pEdit(i){pEnsure();AM.pi=i;AM.pe=i<0?{id:nextId(),n:["","",""],d:["","",""],p:0,k:"bird"}:cl(CFG.prod[i]);admDraw()}
function pSave(){
 var p=AM.pe,er=document.getElementById("perr");
 if(!String(p.n[0]).trim()){er.textContent="Mahsulot nomini yozing (oʻzbekcha).";return}
 for(var i=1;i<3;i++){if(!String(p.n[i]).trim())p.n[i]=p.n[0];if(!String(p.d[i]).trim())p.d[i]=p.d[0]}
 p.p=Math.max(0,Math.round(+p.p||0));pEnsure();var q=pSer(p);
 if(AM.pi<0)CFG.prod.push(q);else CFG.prod[AM.pi]=q;AM.pe=null;chgC();admDraw()
}
function pDel(){sheet('<h2>Oʻchirasizmi?</h2><p style="color:var(--mute)">'+esc(AM.pe.n[0])+' mahsuloti roʻyxatdan oʻchiriladi.</p><button class="btn full" onclick="pDelGo()">Ha, oʻchirish</button><button class="btn alt full" onclick="closeSheet()">Bekor qilish</button>')}
function pDelGo(){var id=AM.pe.id;pEnsure();CFG.prod=CFG.prod.filter(function(x){return x.id!==id});delete S.cart[id];AM.pe=null;closeSheet();chgC();admDraw()}
function pListH(){return '<button class="btn full" style="margin:0 0 12px" onclick="pEdit(-1)">+ Yangi mahsulot</button>'+P.map(function(p,i){var u=pimg(p);return '<div class="ar"><span class="th">'+(u?'<img src="'+u+'" alt="">':pi(p.k))+'</span><span class="ti"><b>'+esc(p.n[0])+'</b><small>'+som(p.p)+' / kg</small></span><span class="ac2"><button aria-label="Yuqoriga" onclick="pMove('+i+',-1)">↑</button><button aria-label="Pastga" onclick="pMove('+i+',1)">↓</button><button onclick="pEdit('+i+')">Tahrir</button></span></div>'}).join("")}
function pForm(){
 var p=AM.pe,u=pimg(p),L=["Oʻzbekcha","Русский","English"];
 return '<button class="btn alt" onclick="AM.pe=null;admDraw()">← Orqaga</button><div class="lb">Rasm</div><div class="lgrow"><span class="th" style="width:84px;height:84px">'+(u?'<img src="'+u+'" alt="">':pi(p.k))+'</span><div><label class="btn alt" style="display:inline-block;margin:0">Rasm tanlash<input type="file" accept="image/*" hidden onchange="upImg(this,360,\'prod\')"></label>'+(u?'<div style="height:8px"></div><button class="btn alt" onclick="AM.pe.img=null;AM.pe.im=null;admDraw()">Rasmni olib tashlash</button>':'')+'</div></div>'+
 '<div class="lb">Nomi</div>'+L.map(function(x,i){return '<input style="margin-bottom:8px" aria-label="'+x+'" placeholder="'+x+'" value="'+esc(p.n[i])+'" oninput="AM.pe.n['+i+']=this.value">'}).join("")+
 '<div class="lb">Tavsif</div>'+L.map(function(x,i){return '<textarea rows="2" style="margin-bottom:8px" aria-label="'+x+'" placeholder="'+x+'" oninput="AM.pe.d['+i+']=this.value">'+esc(p.d[i])+'</textarea>'}).join("")+
 '<label for="pp2">Narxi (soʻm, 1 kg uchun)</label><input id="pp2" type="number" inputmode="numeric" min="0" value="'+p.p+'" oninput="AM.pe.p=this.value"><p class="err" id="perr"></p><button class="btn full" onclick="pSave()">Saqlash</button>'+(AM.pi>=0?'<button class="btn alt full" onclick="pDel()">Oʻchirish</button>':'')
}
function txItems(){
 var q=AM.q.toLowerCase(),ks=Object.keys(D).filter(function(k){return !q||k.toLowerCase().indexOf(q)>-1||D[k].join(" ").toLowerCase().indexOf(q)>-1}).slice(0,40);
 return ks.length?ks.map(function(k){return '<button class="ar" onclick="AM.tk=\''+k+'\';admDraw()"><span class="ti"><b>'+esc(D[k][0])+'</b><small>'+k+(CFG.txt[k]?' · oʻzgartirilgan':'')+'</small></span></button>'}).join(""):'<p>Hech narsa topilmadi.</p>'
}
function txMain(){return '<input id="tq" type="search" placeholder="Matn yoki kalit boʻyicha qidirish" value="'+esc(AM.q)+'" oninput="AM.q=this.value;document.getElementById(\'txl\').innerHTML=txItems()"><div id="txl" style="margin-top:12px">'+txItems()+'</div>'}
function txForm(){
 var k=AM.tk;
 return '<button class="btn alt" onclick="AM.tk=null;admDraw()">← Orqaga</button><div class="lb">Kalit: '+k+'</div>'+[["Oʻzbekcha (lotin). Kirill avtomatik chiqadi",0],["Русский",1],["English",2]].map(function(x){return '<label for="tx'+x[1]+'">'+x[0]+'</label><textarea id="tx'+x[1]+'" rows="3" oninput="txSetK(\''+k+'\','+x[1]+',this.value)">'+esc(D[k][x[1]])+'</textarea>'}).join("")+(CFG.txt[k]?'<button class="btn alt full" onclick="delete CFG.txt[AM.tk];chgC();admDraw()">Asl matnni qaytarish</button>':'')
}
function tCt(){var c=CFG.ct;return fl("Telefon raqami (koʻrinadigan)","ct1",c.phone,"CFG.ct.phone=this.value;chgC()")+fl("WhatsApp raqami (faqat raqamlar, masalan 998901234567)","ct2",c.wa,"CFG.ct.wa=this.value;chgC()")+fl("Instagram nomi (@ belgisiz)","ct3",c.ig,"CFG.ct.ig=this.value;chgC()")+fl("Telegram nomi (@ belgisiz). Buyurtmalar ham shu yerga keladi","ct4",c.tg,"setTg(this.value)")+fl("Xaritada qidiriladigan manzil","ct5",c.map,"CFG.ct.map=this.value;chgC()")+'<div class="lb">Manzil matni</div>'+tri("ct_addr")+'<div class="lb">Ish vaqti</div>'+tri("ct_hrsv")}
function tMore(){return '<p>Oʻzgarishlar avtomatik qoralama sifatida shu qurilmada saqlanadi va sizda darrov koʻrinadi. Boshqalar koʻrishi uchun pastdagi <b>Hamma uchun eʼlon qilish</b> tugmasini bosing.</p><p>Eʼlon qilish faqat siz ilova egasi sifatida claude.ai orqali kirgan boʻlsangiz ishlaydi.</p><button class="btn alt full" onclick="discard()">Qoralamani bekor qilish</button><button class="btn alt full" onclick="factoryAsk()">Zavod sozlamalariga qaytarish</button>'}
function discard(){try{localStorage.removeItem("kj_draft")}catch(e){}CFG=readPub();drawAll();AM.msg="Qoralama bekor qilindi.";admDraw()}
function factoryAsk(){sheet('<h2>Hammasini qaytarasizmi?</h2><p style="color:var(--mute)">Logo, ranglar, matnlar, mahsulotlar asl holatiga qaytadi. Eʼlon qilmaguningizcha boshqalarga taʼsir qilmaydi.</p><button class="btn full" onclick="CFG=cl(CFG0);closeSheet();chgC();admDraw()">Ha, qaytarish</button><button class="btn alt full" onclick="closeSheet()">Bekor qilish</button>')}
function admDraw(){
 var el=document.getElementById("adm"),b="";
 if(AM.tab=="brand")b=tBrand();else if(AM.tab=="color")b=tColor();else if(AM.tab=="prod")b=AM.pe?pForm():pListH();else if(AM.tab=="txt")b=AM.tk?txForm():txMain();else if(AM.tab=="ct")b=tCt();else if(AM.tab=="ord")b=tOrd();else b=tMore();
 el.innerHTML='<div class="ahd"><b>Admin panel</b><button class="btn alt" onclick="admClose()">Yopish</button></div><div class="at">'+ATABS.map(function(x){return '<button class="'+(AM.tab==x[0]?"on":"")+'" onclick="AM.tab=\''+x[0]+'\';AM.pe=null;AM.tk=null;admDraw()">'+x[1]+'</button>'}).join("")+'</div><div class="abd">'+b+'</div><div class="abar"><div class="st" id="ast">'+esc(AM.msg||"")+'</div>'+(document.getElementById("kjsrc")?'<button class="btn full" style="margin-top:0" onclick="admPublish()">Hamma uchun eʼlon qilish</button>':'')+'</div>';
}
/* publish to everyone: the page rebuilds its own source and saves it as a new version */
function buildDoc(){
 var blob=document.getElementById("kjsrc").textContent.trim(),bin=atob(blob),u8=new Uint8Array(bin.length),i;
 for(i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
 var B=new TextDecoder().decode(u8),cfg=JSON.stringify(cl(CFG)).replace(/</g,"\\u003c");
 return B.replace("<!--BLOB"+"BLOCK-->",function(){return '<script type="text/plain" id="kjsrc">'+blob+'<\/script>'}).replace("<!--CFG"+"BLOCK-->",function(){return '<script type="application/json" id="kjcfg">'+cfg+'<\/script>'});
}
function admPublish(){
 setMsg("Eʼlon qilinmoqda...");
 if(typeof claude==="undefined"||!claude.use){setMsg("Eʼlon qilish bu yerda ishlamaydi. Ilovani claude.ai ichida oching.");return}
 claude.use("artifact").then(function(a){
  if(!a){setMsg("Eʼlon qilish uchun ilovani claude.ai ichida, egasi sifatida oching.");return}
  return a.publish(buildDoc()).then(function(){try{localStorage.removeItem("kj_draft")}catch(e){}setMsg("Eʼlon qilindi. Sahifa yangilanadi...")})
 }).catch(function(e){
  var c=e&&e.code,m={not_writer:"Eʼlon qilish faqat ilova egasiga ruxsat etilgan. Oʻzgarishlar faqat shu qurilmada.",not_granted:"Bu koʻrinishda eʼlon qilib boʻlmaydi. Ilovani claude.ai ichida oching.",too_large:"Sahifa juda katta. Rasmlar sonini kamaytiring.",rate_limited:"Juda koʻp urinish. Biroz kuting.",conflict:"Yangi versiya chiqdi, sahifa yangilanadi."};
  setMsg(m[c]||("Xatolik: "+((e&&e.message)||c||"nomaʼlum")))
 })
}
function drawAll(){applyCfg();document.getElementById("hlogo").innerHTML=logo(42);
 document.documentElement.lang=S.lang=="uzc"?"uz-Cyrl":S.lang;
 if(S.theme)document.documentElement.setAttribute("data-theme",S.theme);
 var s=document.getElementById("b-s"),h=document.getElementById("th");
 var ib=document.getElementById("inst");if(ib){ib.innerHTML=ic("dl");ib.setAttribute("aria-label",t("instT"));ib.hidden=isStandalone()}
 s.innerHTML=ic("search");s.setAttribute("aria-label",t("srch"));
 h.innerHTML=ic(isDark()?"sun":"moon");h.setAttribute("aria-label",t("theme"));
 document.getElementById("q").placeholder=t("srchPh");document.getElementById("q").setAttribute("aria-label",t("srchPh"));
 document.getElementById("tb").textContent=t("openCart");
 drawNav();drawHome();drawProd();drawCart();drawOrd();drawSet();drawAuth();
}
load();loadCfg();applyFs();applyAnim();drawAll();
if(KJ_API)setInterval(poll,15000);document.addEventListener("visibilitychange",function(){if(!document.hidden)poll()});poll();

/* Kirish animatsiyasi: tovuq otiladi, joʻja ushlaydi, koʻz qisib kuladi, ilova ochiladi */
(function(){
 if(!S.spl||!S.anim)return;
 var d=document.createElement("div");d.id="splash";
 d.innerHTML='<div class="spw"><div class="sps"></div><div class="spk"><img class="spb" src="assets/splash-bg.webp" alt="Kesh Joʻja"><img class="spwk" src="assets/splash-wink.png" alt=""></div><div class="spx"><div class="spy"><img class="spr" src="assets/splash-chicken.png" alt=""></div></div><i class="spd" style="left:12%;top:30%;animation-delay:2.35s"></i><i class="spd" style="left:88%;top:25%;animation-delay:2.42s"></i><i class="spd" style="left:20%;top:78%;animation-delay:2.50s"></i><i class="spd" style="left:82%;top:72%;animation-delay:2.40s"></i><i class="spd" style="left:50%;top:8%;animation-delay:2.45s"></i><i class="spd" style="left:70%;top:92%;animation-delay:2.52s"></i></div>';
 document.body.appendChild(d);
 function end(){if(!d.parentNode)return;d.className="out";setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},400)}
 d.onclick=end;
 var rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 setTimeout(end,rm?900:3600);
})();
