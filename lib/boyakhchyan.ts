const publicProfile = "https://prodoctorov.ru/stavropol/vrach/1328906-boyahchyat/";

export const physician = {
  name: "Бояхчян Армине Бахшиевна",
  shortName: "Бояхчян А. Б.",
  photo: "/doctors/boyakhchyan/portrait",
  reviews: publicProfile,
  experience: { years: 7, source: publicProfile, verifiedOn: "2026-12-01" },
  university: "Ставропольский государственный медицинский университет",
  education: [
    { year: 2019, subject: "Лечебное дело", level: "Базовое образование" },
    { year: 2022, subject: "Эндокринология", level: "Ординатура" },
  ],
  courses: [
    { year: 2025, subject: "Ожирение" },
    { year: 2026, subject: "Щитовидная железа" },
    { year: 2026, subject: "Диетология" },
  ],
} as const;

// Амадея, филиал 1. Владелец подтвердил первичный приём для MedLock 7246 (КВ134).
export const appointment = {
  path: "/speczialisty/boyakhchyan-armine-bakhshievna/",
  specialty: "Эндокринолог",
  audience: "Взрослые",
  age: 18,
  format: "Очно",
  service: "Первичный приём эндокринолога",
  price: 2000,
  currency: "RUB",
  minutes: 30,
  clinic: {
    name: "Медицинский центр «Амадея»",
    city: "Ставрополь",
    street: "ул. 45-я Параллель, 2",
    map: "https://yandex.ru/maps/org/amadeya/214201864017/",
    route: "https://yandex.ru/maps/?rtext=~44.998299%2C41.921482&rtt=auto",
  },
  phone: "+7 988 864-10-10",
  phoneHref: "tel:+79888641010",
  booking: "https://booking.medflex.ru/?user=d08403255205cfe5edb04db2691b5e68&employeeId=1328906&source=4",
  direction: { title: "Эндокринология в «Амадее»", url: "/priem-vracha-endokrinologa-v-stavropole/" },
  introduction: "Армине Бахшиевна принимает в „Амадее“ на 45-й Параллели",
  reasons: [
    "У вас повысился сахар в крови или появились вопросы о сахарном диабете.",
    "Вас направили к эндокринологу по поводу щитовидной железы.",
    "Вы набираете вес и хотите обсудить, может ли это быть связано с обменом веществ.",
  ],
  reviewLocation: "О приёме на 45-й Параллели",
  title: "Бояхчян Армине Бахшиевна — эндокринолог в Ставрополе | Амадея",
  description: "Бояхчян Армине Бахшиевна — эндокринолог в „Амадее“. Приём взрослых с 18 лет: первичная консультация 2 000 ₽, 30 минут. Образование, отзывы и запись",
} as const;

// Существующие карточка в каталоге, раздел направления и общая навигация.
export const doctor = {
  name: physician.name,
  photo: physician.photo,
  path: appointment.path,
  specialty: appointment.specialty,
  age: appointment.age,
  phoneHref: appointment.phoneHref,
} as const;
