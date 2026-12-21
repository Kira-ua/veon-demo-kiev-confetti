// Facts only from veon/client.json (ids in comments). Nothing here is invented: no prices, reviews or counters.
import mavka from "../assets/crops/mavka-lukash.jpg";
import mikki from "../assets/crops/mikki-minni.jpg";
import sonik from "../assets/crops/sonik-emi.jpg";
import bamblbi from "../assets/crops/bamblbi-optimus.jpg";
import barbi from "../assets/crops/barbi-ken.jpg";
import yedynorizhky from "../assets/crops/yedynorizhky.jpg";
import supermen from "../assets/crops/supermen.jpg";
import shkola from "../assets/crops/shkola.jpg";
import pidlitky from "../assets/crops/pidlitky.jpg";
import kvest from "../assets/crops/doroslym-kvest.jpg";
import type { ImageMetadata } from "astro";

export const FUTURE_NOTE = "Розділ у розробці";

// company.contacts (C-F006, C-F007, C-F008), socials (C-F009, C-F010)
export const contacts = {
  phoneHref: "tel:+380976036768",
  phoneText: "+38 (097) 603-67-68",
  viber: "viber://add?number=380976036768",
  bot: "https://t.me/confetti_party_bot",
  botHandle: "@confetti_party_bot",
  instagram: "https://www.instagram.com/confetti.party.kiev/",
  instagramHandle: "confetti.party.kiev",
  facebook: "https://www.facebook.com/confettipartykiev",
} as const;

// C-F002
export const placeLine = "Приїжджаємо додому, в садочок, школу чи заклад — по Києву й області";

export type NavItem = { label: string; href?: string; tab?: string };
// Main menu, 7 items (R-004). href = anchor on this page; no href = future page (FutureLink).
export const mainNav: NavItem[] = [
  { label: "Персонажі", href: "#personazhi" },
  { label: "Пакети і ціни", href: "#shou-paketi" },
  { label: "Шоу-програми", href: "#shou-paketi" },
  { label: "Новий рік", href: "#novyi-rik" },
  { label: "Школи і садочки", href: "#dlya-koho", tab: "shkolam" },
  { label: "Підліткам", href: "#dlya-koho", tab: "pidlitkam" },
  { label: "Контакти", href: "#kontakty" },
];

export const footerMore: NavItem[] = [
  { label: "Свята для дорослих", href: "#dlya-koho", tab: "doroslym" },
  { label: "Додаткові послуги", href: "#dodatkovo" },
  { label: "Відгуки" },
  { label: "Політика конфіденційності" },
];

// «Склад трупи» opens on a hero not shown earlier on the page (Барбі та Кен).
export const CAST_DEFAULT = 4;

export type Hero = { name: string; alt: string; img: ImageMetadata };
// company.products_services + captions on the client's site (veon/research/raw/home.html)
export const troupe: Hero[] = [
  { name: "Мавка та Лукаш", alt: "Аніматори в костюмах Мавки та Лукаша в парку", img: mavka },
  { name: "Міккі та Мінні Маус", alt: "Ростові ляльки Міккі та Мінні Маус біля входу до закладу", img: mikki },
  { name: "Сонік та Емі", alt: "Аніматори в костюмах Соніка та Емі Роуз", img: sonik },
  { name: "Бамблбі та Оптимус Прайм", alt: "Аніматори-трансформери Бамблбі та Оптимус Прайм на дитячому святі", img: bamblbi },
  { name: "Барбі та Кен", alt: "Аніматори в образах Барбі та Кена", img: barbi },
  { name: "Єдиноріжки", alt: "Дві аніматорки в костюмах єдиноріжок з крилами", img: yedynorizhky },
  { name: "Супермен та Супервумен", alt: "Аніматори в костюмах Супермена та Супервумен на тлі графіті", img: supermen },
];

export type Audience = {
  id: string;
  tab: string;
  title: string;
  intro: string;
  img: ImageMetadata;
  alt: string;
  caption: string;
  formats: string[];
  action: "bot" | "viber" | "call";
  future: string;
  rec?: string;
};
// company.business_lines (C-F004, C-F015 — segmentation is an assumption)
export const audiences: Audience[] = [
  {
    id: "dityam",
    tab: "Дітям",
    title: "День народження з улюбленим героєм",
    intro: "Улюблений персонаж влаштує яскраві веселощі для іменинника та його друзів.",
    img: bamblbi,
    alt: "Бамблбі та Оптимус Прайм проводять наукове шоу для дітей",
    caption: "Бамблбі та Оптимус Прайм",
    formats: ["Аніматори-персонажі й ведучі", "Шоу-програми: паперове шоу, хімік", "Майстер-класи", "Квести", "Готові пакети свята"],
    action: "bot",
    future: "Пакети свят для дітей",
  },
  {
    id: "pidlitkam",
    tab: "Підліткам",
    title: "Ведучі й тематичні програми без «дитячості»",
    intro: "Обирайте яскраву тематику з ведучими або цікавий, пізнавальний квест.",
    img: pidlitky,
    alt: "Двоє ведучих з мікрофонами на дні народження дівчинки",
    caption: "Ведучі на дні народження",
    formats: ["Ведучі свята", "Тематичні програми", "Бармен-шоу, хімік, паперове шоу", "Квести"],
    action: "viber",
    future: "Свята для підлітків",
  },
  {
    id: "shkolam",
    tab: "Школам і садочкам",
    title: "Випускні, ранки і Новий рік для групи чи класу",
    intro: "Приїжджаємо до школи чи садочка: випускний, ранок або новорічне привітання для всієї групи.",
    img: shkola,
    alt: "Аніматорка в образі чарівниці зі школярами на подвір'ї школи",
    caption: "Чарівниця на святі у школі",
    formats: ["Випускні в садочку і школі", "Ранки", "Новорічні привітання для групи", "Аніматори і шоу на виїзд до закладу"],
    action: "call",
    future: "Школи і садочки",
  },
  {
    id: "doroslym",
    tab: "Дорослим",
    title: "Квест, пінна вечірка, fire-шоу",
    intro: "Для друзів чи колег. Казкові Птахи й Дзеркальні люди зустрінуть гостей на вході, влаштують шоу і стануть фотозоною.",
    img: kvest,
    alt: "Учасники квесту в жовтих дощовиках і перуках",
    caption: "Квест",
    formats: ["Квести", "Пінна вечірка", "Fire-шоу", "Вітальні персонажі"],
    action: "call",
    future: "Квести і свята для дорослих",
  },
];

// company.business_lines «Додатково»
export const extras = ["майстер-класи", "експрес-вітання", "діджей", "бабл-машина", "кенді-бар", "піньяти", "фотозона", "фото- і відеосупровід"];

// company.business_lines «Шоу-програми»
export const shows = ["Паперове шоу", "Хімік", "Бармен-шоу"];
