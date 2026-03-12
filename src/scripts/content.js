const STORAGE_KEY = 'migraproContentV2';

export const defaultContent = {
  metaDescription:
    'МиграПро — миграционные услуги в Москве и Московской области: РВП, ВНЖ, гражданство и юридическая поддержка.',
  blockOrder: ['header', 'hero', 'features', 'offers', 'services', 'footer'],
  header: {
    logoSrc: 'https://www.figma.com/api/mcp/asset/c94d3ef9-542f-4ad7-ad7b-c21240f89fea',
    logoAlt: 'МиграПро',
    starsSrc: 'https://www.figma.com/api/mcp/asset/b8023075-cfc8-443a-96ce-421e2366f6c0',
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
    menuArrowSrc: 'https://www.figma.com/api/mcp/asset/8cd58aa8-932b-4616-aaf2-79245901f92c'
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
      iconSrc: 'https://www.figma.com/api/mcp/asset/10a6bd2e-0d85-4c9e-b858-197821f71d66',
      text: 'Опытные специалисты'
    },
    {
      iconSrc: 'https://www.figma.com/api/mcp/asset/a7501ffe-3270-4825-b80d-b35bcbdc28bc',
      text: 'Комплексная юридическая поддержка'
    },
    {
      iconSrc: 'https://www.figma.com/api/mcp/asset/2b2c6db8-2f1b-4328-9cdb-0362074c6d6c',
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
    cardIconSrc: 'https://www.figma.com/api/mcp/asset/792d23c8-f252-477a-ac3b-8ed58f7598b0'
  },
  footer: {
    logoSrc: 'https://www.figma.com/api/mcp/asset/c94d3ef9-542f-4ad7-ad7b-c21240f89fea',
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
    socialIcons: [
      'https://www.figma.com/api/mcp/asset/7d318b9f-3ab8-4cbd-8574-bae592c9f5f1',
      'https://www.figma.com/api/mcp/asset/181e2fd2-2beb-4fa0-960e-8a235ebf572c',
      'https://www.figma.com/api/mcp/asset/ea8c8d57-532e-443e-a192-c2390049afa7',
      'https://www.figma.com/api/mcp/asset/8b7ed695-859f-4d70-b68e-3cd547fc22e1',
      'https://www.figma.com/api/mcp/asset/750f07a3-45ab-4f0e-bde6-93ee520df446',
      'https://www.figma.com/api/mcp/asset/b9a4371b-c97d-4134-86a5-d138f7a68b36'
    ],
    specialistButton: 'Помощь специалиста',
    govLinks: ['Правительство МО', 'Госуслуги МО', 'Портал Госуслуг'],
    govIconSrc: 'https://www.figma.com/api/mcp/asset/0d8a5d05-05d3-4cd2-acab-86fee6cf934c',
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
