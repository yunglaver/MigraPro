const STORAGE_KEY = 'migraproContentV2';

export const defaultContent = {
  metaDescription:
    'МиграПро — миграционные услуги в Москве и Московской области: РВП, ВНЖ, гражданство и юридическая поддержка.',
  blockOrder: ['header', 'hero', 'features', 'offers', 'services', 'footer'],
  header: {
    logoSrc: '/src/styles/images/logo.png',
    logoAlt: 'МиграПро',
    starsSrc: '/src/styles/images/star.svg',
    ratingText: 'Наш рейтинг\nна основе Яндекс',
    whatsappSrc: '/src/styles/images/socials-whatsapp.svg',
    telegramSrc: '/src/styles/images/socials-telegram.svg',
    phoneIconSrc: '/src/styles/images/phone.svg',
    phone: '+7 (495) 154-33-85',
    schedule: 'пн-пт: 09:00-18:00',
    consultButton: 'Бесплатная консультация',
    menu: [
      'Услуги',
      'РВП',
      'ВНЖ',
      'Гражданство',
      'Разрешение на работу/виза в рф',
      'Отмена депортации',
      'Информация'
    ],
    menuArrowSrc: '/src/styles/images/vector.svg'
  },
  hero: {
    titleLine1: 'Миграционные услуги',
    titleLine2: 'в Москве и Московской области',
    imageSrc: '/src/styles/images/union.png',
    leadStart: 'Помогаем ',
    leadAccent: 'иностранным гражданам',
    leadEnd: ' в оформлении квоты на РВП, РВПО, РВП, ВНЖ, гражданства РФ,',
    secondaryStart: 'а также ',
    secondaryAccent: 'организациям, привлекающим иностранных сотрудников',
    secondaryEnd: ' в России при оформлении виз для сотрудников по квоте и без квот',
    cta: 'Задать вопрос'
  },
  features: [
    {
      iconSrc: '/src/styles/images/feature_icon_1.svg',
      text: 'Опытные специалисты'
    },
    {
      iconSrc: '/src/styles/images/feature_icon_2.svg',
      text: 'Комплексная юридическая поддержка'
    },
    {
      iconSrc: '/src/styles/images/feature_icon_3.svg',
      text: 'Гарантия правильности оформления'
    }
  ],
  offers: [
    {
      title: 'Организациям',
      text: 'Полный спектр правовой поддержки для компаний, нанимающих иностранных специалистов в России, включая оформление виз для высококвалифицированных специалистов (ВКС) и сотрудников по квоте и без',
      button: 'Узнать подробнее'
    },
    {
      title: 'Иностранным гражданам',
      text: 'Консультация и помощь иностранным гражданам в процессе получения РВП (разрешения на временное проживание), ВНЖ (вид на жительство) и приобретения Российского гражданства',
      button: 'Узнать подробнее'
    }
  ],
  services: {
    title: 'Государственные онлайн сервисы для иностранных граждан',
    subtitle:
      'Здесь вы можете получить необходимую информацию для оформления РВП, ВНЖ и Российского гражданства',
    cards: [
      'Проверить готовность документов РВП',
      'Проверить готовность документов ВНЖ',
      'Проверка наличия розыскных дел (ФССП)',
      'Проверить действительность разрешения на работу и патента',
      'Узнать идентификационный номер налогоплательщика (ИНН)',
      'Проверить наличие основания для запрета въезда в РФ',
      'Запись в миграционный центр Сахарово',
      'Наличие исполнительных производств'
    ],
    cardIconSrc: '/src/styles/images/vector-link.svg'
  },
  footer: {
    logoSrc: '/src/styles/images/logo.png',
    nav: [
      'Услуги иностранным гражданам',
      'Отмена депортации',
      'Полезные статьи',
      'Вопросы и ответы',
      'Карта сайта',
      'Контакты'
    ],
    columns: [
      {
        title: 'Получить РВП РФ',
        items: ['Получить квоту на РВП', 'Получить РВП по браку', 'Получить РВП по образованию']
      },
      {
        title: 'Получить ВНЖ РФ',
        items: ['Получить ВНЖ по браку', 'Получить ВНЖ по ребенку', 'Получить ВНЖ по родителям']
      },
      {
        title: 'Гражданство РФ',
        items: [
          'Гражданство РФ в общем порядке',
          'Гражданство РФ в упрощенном порядке',
          'Гражданство РФ по родителям',
          'Гражданство РФ по детям',
          'Гражданство РФ по браку'
        ]
      },
      {
        title: 'Оформление рабочей визы',
        items: [
          'Разрешение на привлечение и использование иностранных работников',
          'Оформление приглашения для иностранцев',
          'Разрешение на работу для студентов'
        ]
      }
    ],
    address: 'Московская Область, Одинцовский р-н, п. Новоивановское, ул. Калинина 8',
    workTime: 'Ежедневно с 09:00 до 18:00',
    phone: '+7 (495) 127-23-87',
    socialTitle: 'Мы в соц.сетях:',
    whatsappSrc: '/src/styles/images/socials-whatsapp.svg',
    telegramSrc: '/src/styles/images/socials-telegram.svg',
    socialIcons: [
      '/src/styles/images/vk_icon.svg',
      '/src/styles/images/dzen_icon.svg',
      '/src/styles/images/youtube_icon.svg',
      '/src/styles/images/rutube_icon.svg',
      '/src/styles/images/ok_icon.svg',
      '/src/styles/images/tg_icon.svg'
    ],
    specialistButton: 'Помощь специалиста',
    govLinks: [
      {
        text: 'Правительство МО',
        icon: '/src/styles/images/g_icon.svg'
      },
      {
        text: 'Госуслуги МО',
        icon: '/src/styles/images/g_icon.svg'
      },
      {
        text: 'Портал Госуслуг',
        icon: '/src/styles/images/gosuslugi_icon.svg'
      }
    ],
    govIconSrc: '/src/styles/images/g_icon.svg',
    gosuslugiIconSrc: '/src/styles/images/gosuslugi_icon.svg',
    legal: 'ООО “Трудовой консультант” ИНН 772601001',
    seoLine:
      'Сео продвижение сайтов и комплексный маркетинг. Заказать рекламу в интернете. Заказать создание сайтов.'
  }
};

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function merge(target, source) {
  if (Array.isArray(target) && Array.isArray(source)) {
    return source;
  }

  if (
    target &&
    source &&
    typeof target === 'object' &&
    typeof source === 'object' &&
    !Array.isArray(target) &&
    !Array.isArray(source)
  ) {
    const out = { ...target };
    Object.keys(source).forEach((key) => {
      out[key] = key in target ? merge(target[key], source[key]) : source[key];
    });
    return out;
  }

  return source === undefined ? target : source;
}

function normalizeContent(raw) {
  if (!raw || typeof raw !== 'object') {
    return deepClone(defaultContent);
  }

  const merged = merge(defaultContent, raw);
  const knownBlocks = ['header', 'hero', 'features', 'offers', 'services', 'footer'];

  const order = Array.isArray(merged.blockOrder)
    ? merged.blockOrder.filter((id) => knownBlocks.includes(id))
    : knownBlocks;

  knownBlocks.forEach((id) => {
    if (!order.includes(id)) {
      order.push(id);
    }
  });

  return { ...merged, blockOrder: order };
}

export function loadContent() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return deepClone(defaultContent);
  }

  try {
    return normalizeContent(JSON.parse(raw));
  } catch {
    return deepClone(defaultContent);
  }
}

export function saveContent(content) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeContent(content)));
}

export function resetContent() {
  localStorage.removeItem(STORAGE_KEY);
}
