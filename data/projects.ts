// Данные всех работ. Чтобы добавить новую работу, допишите ещё один блок в массив.
// Картинки лежат в папке public/projects (путь начинается с /projects/...).

export type Project = {
  slug: string; // уникальное имя, нужно React для списка
  title: string;
  description: string; // что это за сайт
  role: string; // что делала именно ты
  stack: string[];
  url: string;
  image: string; // длинный скриншот 1200×2400
  mobileImage?: string; // мобильная версия (необязательно)
};

const FIGMA = "Верстка по макету Figma";
const GETCOURSE = "Верстка по макету Figma, подключение виджетов GetCourse";

export const projects: Project[] = [
  {
    slug: "seo-zharkov",
    title: "SEO Жарков",
    description: "Сайт SEO-агентства",
    role: `${FIGMA} под WordPress`,
    stack: ["HTML", "CSS", "Figma", "WordPress"],
    url: "https://seo-zharkov.ru/",
    image: "/projects/seo-zharkov.ru_.webp",
    mobileImage: "/projects/seo-zharkov.ru-mobile.webp",
  },
  {
    slug: "kamen-kovka",
    title: "Камень и ковка",
    description: "Сайт изделий из камня и металла",
    role: `${FIGMA} под WordPress`,
    stack: ["HTML", "CSS", "Figma", "WordPress"],
    url: "https://kamen-kovka.ru/",
    image: "/projects/kamen-kovka.ru_.webp",
  },
  {
    slug: "allpodokonniki",
    title: "Allpodokonniki",
    description: "Сайт про подоконники",
    role: FIGMA,
    stack: ["HTML", "CSS", "Figma"],
    url: "https://allpodokonniki.ru/",
    image: "/projects/allpodokonniki.ru_.webp",
  },
  {
    slug: "advance-oge-math",
    title: "Advance: ОГЭ по математике",
    description: "Лендинг курса подготовки к ОГЭ",
    role: GETCOURSE,
    stack: ["HTML", "CSS", "Figma", "GetCourse"],
    url: "https://advance.ru/online/oge_math/",
    image: "/projects/advance.ru_online_oge_math_.webp",
    mobileImage: "/projects/advance.ru_online_oge_math-mobile.webp",
  },
  {
    slug: "advance-uchis-uchitsya",
    title: "Advance: Учись учиться",
    description: "Лендинг очного курса для школьников",
    role: GETCOURSE,
    stack: ["HTML", "CSS", "Figma", "GetCourse"],
    url: "https://advance.ru/offline/uchis_uchitsya/",
    image: "/projects/advance.ru_offline_uchis_uchitsya_.webp",
    mobileImage: "/projects/advance.ru_offline_uchis_uchitsya-mobile.webp",
  },
  {
    slug: "advance-missed-opportunities",
    title: "Advance: Как вернуть упущенные возможности",
    description: "Лендинг бесплатного вебинара",
    role: GETCOURSE,
    stack: ["HTML", "CSS", "Figma", "GetCourse"],
    url: "https://advance.ru/webinar/missed_opportunities/",
    image: "/projects/advance.ru_webinar_missed_opportunities_.webp",
  },
  {
    slug: "advance-motivation-marathon",
    title: "Advance: Марафон мотивации и обучения детей",
    description: "Лендинг бесплатного марафона",
    role: GETCOURSE,
    stack: ["HTML", "CSS", "Figma", "GetCourse"],
    url: "https://advance.ru/webinar/motivation_and_learning_marathon/",
    image: "/projects/advance.ru_webinar_motivation_and_learning_marathon_.webp",
  },
  {
    slug: "advance-new-year",
    title: "Advance: Успеть всё",
    description: "Лендинг новогоднего вебинара",
    role: GETCOURSE,
    stack: ["HTML", "CSS", "Figma", "GetCourse"],
    url: "https://advance.ru/webinar/new_year/",
    image: "/projects/advance.ru_webinar_new_year_.webp",
  },
  {
    slug: "advance-silver-spoon-kids",
    title: "Advance: Дети великих",
    description: "Лендинг мастер-класса для родителей",
    role: GETCOURSE,
    stack: ["HTML", "CSS", "Figma", "GetCourse"],
    url: "https://advance.ru/webinar/silver_spoon_kids/",
    image: "/projects/advance.ru_webinar_silver_spoon_kids_.webp",
  },
  {
    slug: "advance-smart-summer",
    title: "Advance: Умное лето",
    description: "Лендинг летних онлайн-тренировок для детей",
    role: GETCOURSE,
    stack: ["HTML", "CSS", "Figma", "GetCourse"],
    url: "https://advance.ru/webinar/smart_summer/",
    image: "/projects/advance.ru_webinar_smart_summer_.webp",
  },
];
