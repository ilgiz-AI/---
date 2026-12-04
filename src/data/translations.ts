export type Language = 'ru' | 'ky' | 'en';

export const LANGUAGE_OPTIONS: {id: Language; label: string; nativeName: string}[] = [
  {id: 'ru', label: 'Рус', nativeName: 'Русский'},
  {id: 'ky', label: 'Кыр', nativeName: 'Кыргызча'},
  {id: 'en', label: 'Eng', nativeName: 'English'},
];

export interface LocalizedServiceContent {
  title: string;
  subtitle: string;
  includes: string;
}

export interface LocalizedMasterContent {
  name: string;
  role: string;
  specialty: string;
  philosophy: string;
  nextAvailableDay: 'today' | 'tomorrow';
  nextAvailableTime: string;
}

export interface LocalizedTestimonialContent {
  author: string;
  role: string;
  organization: string;
  quote: string;
  serviceUsed: string;
}

export interface TranslationBundle {
  metaTitle: string;
  currency: string;
  minuteShort: string;
  nav: {
    services: string;
    masters: string;
    atmosphere: string;
    contacts: string;
    book: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    locationLine: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    myBookingsLabel: (count: number) => string;
    photoAlt: string;
    photoFallback: string;
    photoCaption: string;
    stats: {
      locationLabel: string;
      locationValue: string;
      locationSub: string;
      hoursLabel: string;
      hoursValue: string;
      hoursSub: string;
      durationLabel: string;
      durationValue: string;
      durationSub: string;
      ratingLabel: string;
      ratingValue: string;
      ratingSub: string;
    };
  };
  services: {
    kicker: string;
    heading: string;
    filterAria: string;
    tabs: {
      all: string;
      haircuts: string;
      beard: string;
      rituals: string;
    };
    selectBtn: string;
    shaveAlt: string;
    shaveFallback: string;
    standardsTitle: string;
    standardsBody: string;
    ritualAlt: string;
    ritualFallback: string;
    complimentTitle: string;
    complimentSub: string;
    includedLabel: string;
    items: Record<string, LocalizedServiceContent>;
  };
  masters: {
    kicker: string;
    heading: string;
    intro: string;
    experienceLabel: (years: number) => string;
    nearestSlotLabel: string;
    todayWord: string;
    tomorrowWord: string;
    bookBtn: string;
    items: Record<string, LocalizedMasterContent>;
  };
  atmosphere: {
    kicker: string;
    heading: string;
    body: string;
    metric1Value: string;
    metric1Text: string;
    metric2Value: string;
    metric2Text: string;
    ctaBtn: string;
    reviews: LocalizedTestimonialContent[];
  };
  contacts: {
    kicker: string;
    heading: string;
    addressLabel: string;
    addressValue: string;
    landmarkValue: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    parkingLabel: string;
    parkingValue: string;
    bookBtn: string;
    copyBtn: string;
    copiedBtn: string;
    mapHeaderPrefix: string;
    mapModeRoadmap: string;
    mapModeSatellite: string;
    mapIframeTitle: string;
    mapFooterNote: string;
    openExternalMap: string;
    copyright: (year: number) => string;
    languageLabel: string;
  };
  booking: {
    titleConfirmed: string;
    titleNew: string;
    locationSub: string;
    closeAria: string;
    confirmedPrefix: string;
    confirmedSuffix: string;
    confirmedHint: string;
    fieldService: string;
    fieldMaster: string;
    fieldMasterAnyTitle: string;
    fieldMasterAnySub: string;
    fieldDate: string;
    fieldTime: string;
    fieldName: string;
    fieldNamePlaceholder: string;
    fieldPhone: string;
    fieldComment: string;
    fieldCommentPlaceholder: string;
    summaryService: string;
    summaryMaster: string;
    summaryDateTime: string;
    summaryGuest: string;
    summaryPrice: string;
    totalPayLabel: string;
    confirmBtn: string;
    myBookingsBtn: string;
    doneBtn: string;
    todayLabel: string;
    tomorrowLabel: string;
    weekdays: string[];
    months: string[];
    errors: {
      noTime: string;
      shortName: string;
      badPhone: string;
      slotTaken: string;
    };
  };
  drawer: {
    title: string;
    closeAria: string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    cancelBtn: string;
    cancelAria: (id: string) => string;
    masterLabel: string;
    timeLabel: string;
    priceLabel: string;
    addAnotherBtn: string;
  };
  chat: {
    launcherLabel: string;
    title: string;
    subtitle: string;
    welcomeMessage: string;
    placeholder: string;
    sendAria: string;
    closeAria: string;
    clearBtn: string;
    bookBtn: string;
    thinkingLabel: string;
    genericError: string;
    quotaError: string;
    busyError: string;
    authError: string;
    retryBtn: string;
    quickPrompts: string[];
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  ru: {
    metaTitle: 'ОРДО — Премиум барбершоп в Бишкеке',
    currency: 'сом',
    minuteShort: 'мин',
    nav: {
      services: 'Услуги',
      masters: 'Мастера',
      atmosphere: 'Атмосфера',
      contacts: 'Контакты',
      book: 'Записаться',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      locationLine: 'Бишкек · Золотой квадрат · ул. Раззакова, 32',
      headline: 'Мужская классика с видом на Ала-Тоо',
      description:
        'Закрытый мужской клуб и барбершоп в центре Бишкека. Точная работа ножницами, королевское бритьё горячими полотенцами и спокойная атмосфера без суеты и очередей.',
      primaryCta: 'Записаться к мастеру',
      secondaryCta: 'Прайс и услуги',
      myBookingsLabel: (count) => `Мои записи (${count})`,
      photoAlt: 'Интерьер премиум барбершопа ОРДО в Бишкеке с панорамным окном на горы Ала-Тоо',
      photoFallback: 'ОРДО · Зал в Золотом квадрате',
      photoCaption: 'Шесть кресел Takara Belmont · Трёхэтапная стерилизация',
      stats: {
        locationLabel: 'Локация',
        locationValue: 'ул. Раззакова, 32',
        locationSub: 'Золотой квадрат, Бишкек',
        hoursLabel: 'График работы',
        hoursValue: '10:00 — 22:00',
        hoursSub: 'Ежедневно, без выходных',
        durationLabel: 'Длительность визита',
        durationValue: '50 — 90 минут',
        durationSub: 'Мытьё, уход и укладка включены',
        ratingLabel: 'Оценка гостей',
        ratingValue: '4.9 / 5.0',
        ratingSub: '318 отзывов в Бишкеке',
      },
    },
    services: {
      kicker: 'Меню услуг и прайс-лист',
      heading: 'Точная геометрия и ритуалы ухода',
      filterAria: 'Фильтр услуг по категориям',
      tabs: {
        all: 'Все услуги',
        haircuts: 'Стрижки',
        beard: 'Борода и бритьё',
        rituals: 'Комплексы и уход',
      },
      selectBtn: 'Выбрать',
      shaveAlt: 'Подготовка традиционного королевского бритья горячим полотенцем',
      shaveFallback: 'Ритуал королевского бритья',
      standardsTitle: 'Стандарты работы ОРДО',
      standardsBody:
        'Каждое кресло оснащено индивидуальным стерилизатором. Для бритья используем одноразовые японские лезвия Feather, полотенца с паром из эвкалипта и итальянскую косметику Proraso и Depot.',
      ritualAlt: 'Уходовая косметика для бороды, масла сандала и кедра на сланцевом подносе',
      ritualFallback: 'Мужской уход и стайлинг',
      complimentTitle: 'Эспрессо и горный чай на выбор',
      complimentSub: 'Комплимент каждому гостю при визите',
      includedLabel: 'Включено',
      items: {
        'classic-cut': {
          title: 'Классическая мужская стрижка',
          subtitle: 'Подбор формы с учётом геометрии черепа и роста волос',
          includes: 'Двукратное мытьё, укладка стайлингом Proraso, окантовка опасной бритвой',
        },
        'executive-fade': {
          title: 'Стрижка ножницами и Skin Fade',
          subtitle: 'Чистая градуировка и точная архитектура теменной зоны',
          includes: 'Тонизирующий массаж головы, укладка матовой пастой, горячее полотенце',
        },
        'father-son': {
          title: 'Отец и сын (парный визит)',
          subtitle: 'Синхронная работа двух мастеров в соседних креслах',
          includes: 'Две индивидуальные стрижки, укладка и напитки в лаунж-зоне',
        },
        'royal-shave': {
          title: 'Королевское бритьё опасной бритвой',
          subtitle: 'Традиционный ритуал с тремя горячими компрессами',
          includes: 'Распаривание эвкалиптовым маслом, густая пена барсучьим помазком, квасцы',
        },
        'beard-architecture': {
          title: 'Моделирование и контуринг бороды',
          subtitle: 'Выверенные линии щёк, плавный переход и питание волоса',
          includes: 'Оформление шаветтом, тёплое полотенце, масло сандала и кедра',
        },
        'grey-camo': {
          title: 'Деликатный камуфляж седины',
          subtitle: 'Натуральное тонирование волос или бороды без эффекта окрашивания',
          includes: 'Безаммиачный пигмент, выравнивание оттенка, постепенное вымывание',
        },
        'ordo-signature': {
          title: 'Полный ритуал «ОРДО»',
          subtitle: 'Мужская стрижка и моделирование бороды с распариванием',
          includes: 'Индивидуальный подбор образа, бритьё контуров, уход за кожей лица',
        },
        'black-mask-spa': {
          title: 'Детокс-уход и паровая маска для лица',
          subtitle: 'Глубокое очищение пор после городского смога Бишкека',
          includes: 'Энзимный скраб, угольная плёнка-маска, крио-компресс и сыворотка',
        },
      },
    },
    masters: {
      kicker: 'Команда барбершопа',
      heading: 'Мастера, которым доверяют стиль',
      intro:
        'Каждый барбер проходит стажировку по классической британской и итальянской школам и работает с учётом особенностей жёстких и прямых волос.',
      experienceLabel: (years) => `Опыт ${years} лет`,
      nearestSlotLabel: 'Ближайшее окно',
      todayWord: 'Сегодня',
      tomorrowWord: 'Завтра',
      bookBtn: 'Записаться',
      items: {
        akylbek: {
          name: 'Акылбек Асанов',
          role: 'Бренд-барбер и основатель',
          specialty: 'Классика ножницами · Сложные текстуры',
          philosophy:
            'Стрижка должна держать форму спустя три недели без получасовой укладки по утрам.',
          nextAvailableDay: 'today',
          nextAvailableTime: '15:00',
        },
        azamat: {
          name: 'Азамат Сыдыков',
          role: 'Ведущий мастер бороды и бритья',
          specialty: 'Королевское бритьё · Архитектура бороды',
          philosophy:
            'Чёткая геометрия скул и правильное увлажнение кожи меняют восприятие лица сильнее любого костюма.',
          nextAvailableDay: 'today',
          nextAvailableTime: '13:30',
        },
        daniel: {
          name: 'Даниэль Кыдыров',
          role: 'Топ-барбер',
          specialty: 'Skin Fade · Деловой стиль',
          philosophy:
            'Работаю на стыке британской школы и современного минимализма с вниманием к каждой линии.',
          nextAvailableDay: 'today',
          nextAvailableTime: '16:30',
        },
      },
    },
    atmosphere: {
      kicker: 'Философия пространства',
      heading: 'Тишина в сердце делового Бишкека',
      body: 'ОРДО создавался как место, куда приходят перевести дух между встречами. Вместо громкой клубной музыки — винил с джазом и соулом, вместо спешки — точный тайминг на 60 минут и тёплая ореховая отделка.',
      metric1Value: '86%',
      metric1Text: 'гостей возвращаются к своему мастеру повторно в течение 30 дней',
      metric2Value: '0 мин',
      metric2Text: 'среднее ожидание при предварительной онлайн-записи',
      ctaBtn: 'Забронировать время визита',
      reviews: [
        {
          author: 'Эрлан Токтосунов',
          role: 'Управляющий партнёр',
          organization: 'FinTech Studio Bishkek',
          quote:
            'Перешёл в ОРДО год назад после нескольких неудачных визитов по городу. Акылбек с первого раза поймал форму причёски, которая аккуратно отрастает даже в двухнедельных командировках.',
          serviceUsed: 'Полный ритуал «ОРДО»',
        },
        {
          author: 'Руслан Джумабаев',
          role: 'Архитектор',
          organization: 'Бюро «Ала-Тоо Проект»',
          quote:
            'Редкое для Бишкека место, где тишина и сервис не уступают мастерству. Заходишь с суеты улицы Раззакова, пьёшь эспрессо, а через 50 минут выходишь с идеальной линией бороды.',
          serviceUsed: 'Моделирование бороды',
        },
        {
          author: 'Тимур Бакиров',
          role: 'Операционный директор',
          organization: 'LogiCentral KG',
          quote:
            'Записываюсь к Даниэлю перед важными переговорами уже восьмой месяц. Всё чётко по времени: без задержек, стерильный инструмент и никаких навязанных допродаж.',
          serviceUsed: 'Стрижка ножницами и Skin Fade',
        },
      ],
    },
    contacts: {
      kicker: 'Контакты и локация',
      heading: 'Ждём вас в Золотом квадрате',
      addressLabel: 'Адрес в Бишкеке',
      addressValue: 'ул. Раззакова, 32',
      landmarkValue: 'Пересечение с ул. Токтогула, вход со стороны сквера',
      hoursLabel: 'Режим работы',
      hoursValue: 'Ежедневно, 10:00 — 22:00',
      phoneLabel: 'Телефон для связи и WhatsApp',
      parkingLabel: 'Парковка',
      parkingValue: 'Выделенная парковка для гостей у главного входа',
      bookBtn: 'Записаться онлайн',
      copyBtn: 'Скопировать адрес',
      copiedBtn: 'Адрес скопирован',
      mapHeaderPrefix: 'Google Карта',
      mapModeRoadmap: 'Схема',
      mapModeSatellite: 'Спутник',
      mapIframeTitle: 'Карта расположения барбершопа ОРДО в Бишкеке',
      mapFooterNote: '3 минуты пешком от бульвара Эркиндик · Оплата картой, MBank и Элсом',
      openExternalMap: 'Открыть в Google Картах',
      copyright: (year) => `© ${year} Мужской клуб «ОРДО», Бишкек`,
      languageLabel: 'Язык',
    },
    booking: {
      titleConfirmed: 'Визит подтверждён',
      titleNew: 'Онлайн-запись в ОРДО',
      locationSub: 'Бишкек, ул. Раззакова, 32',
      closeAria: 'Закрыть окно записи',
      confirmedPrefix: 'Бронь №',
      confirmedSuffix: 'оформлена',
      confirmedHint: 'Мы сохранили ваше время и ждём вас за 5 минут до начала визита.',
      fieldService: '01. Услуга',
      fieldMaster: '02. Мастер',
      fieldMasterAnyTitle: 'Любой',
      fieldMasterAnySub: 'Свободный',
      fieldDate: '03. Дата визита',
      fieldTime: '04. Свободное время',
      fieldName: 'Ваше имя',
      fieldNamePlaceholder: 'Например, Нурлан',
      fieldPhone: 'Телефон (WhatsApp)',
      fieldComment: 'Пожелания к визиту (необязательно)',
      fieldCommentPlaceholder: 'Например: предпочитаю эспрессо без сахара',
      summaryService: 'Услуга',
      summaryMaster: 'Мастер',
      summaryDateTime: 'Дата и время',
      summaryGuest: 'Гость',
      summaryPrice: 'Стоимость',
      totalPayLabel: 'Итого к оплате в салоне',
      confirmBtn: 'Подтвердить запись',
      myBookingsBtn: 'Мои записи',
      doneBtn: 'Готово',
      todayLabel: 'Сегодня',
      tomorrowLabel: 'Завтра',
      weekdays: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
      months: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
      errors: {
        noTime: 'Выберите свободное время визита.',
        shortName: 'Укажите ваше имя (не менее 2 символов).',
        badPhone: 'Введите корректный номер телефона Кыргызстана (+996 XXX XXX XXX).',
        slotTaken: 'Выбранное время уже занято. Пожалуйста, выберите другой слот.',
      },
    },
    drawer: {
      title: 'Мои записи',
      closeAria: 'Закрыть список записей',
      emptyTitle: 'Активных записей пока нет',
      emptyBody: 'Выберите услугу и удобное время у наших мастеров в центре Бишкека.',
      emptyCta: 'Записаться сейчас',
      cancelBtn: 'Отменить',
      cancelAria: (id) => `Отменить запись ${id}`,
      masterLabel: 'Мастер',
      timeLabel: 'Время',
      priceLabel: 'Стоимость',
      addAnotherBtn: 'Оформить ещё одну запись',
    },
    chat: {
      launcherLabel: 'Консьерж',
      title: 'Консьерж ОРДО',
      subtitle: 'Помощь со стрижкой, мастером и ценами',
      welcomeMessage:
        'Добро пожаловать в ОРДО. Подскажу по услугам, помогу выбрать мастера и отвечу на вопросы о визите в Бишкеке.',
      placeholder: 'Спросите о стрижке, бороде или ценах...',
      sendAria: 'Отправить сообщение',
      closeAria: 'Закрыть чат',
      clearBtn: 'Очистить',
      bookBtn: 'Записаться',
      thinkingLabel: 'Подбираю ответ...',
      genericError: 'Не удалось получить ответ. Попробуйте ещё раз.',
      quotaError:
        'Исчерпан лимит запросов Gemini API. Проверьте ключ с биллингом в Settings > Secrets или повторите позже.',
      busyError: 'Сервис Gemini временно перегружен. Попробуйте повторить через пару секунд.',
      authError: 'Ошибка авторизации API. Проверьте GEMINI_API_KEY в Settings > Secrets.',
      retryBtn: 'Повторить',
      quickPrompts: [
        'Какого мастера выбрать для классической стрижки?',
        'Что входит в полный ритуал «ОРДО»?',
        'Сколько стоит бритьё и есть ли парковка?',
      ],
    },
  },
  ky: {
    metaTitle: 'ОРДО — Бишкектеги премиум барбершоп',
    currency: 'сом',
    minuteShort: 'мүн',
    nav: {
      services: 'Кызматтар',
      masters: 'Чеберлер',
      atmosphere: 'Чөйрө',
      contacts: 'Байланыш',
      book: 'Жазылуу',
      openMenu: 'Менюну ачуу',
      closeMenu: 'Менюну жабуу',
    },
    hero: {
      locationLine: 'Бишкек · Алтын чарчы · Раззаков көч., 32',
      headline: 'Ала-Тоо көрүнүшү бар эркектер классикасы',
      description:
        'Бишкектин так ортосундагы жабык эркектер клубу жана барбершоп. Кайчы менен так иштөө, ысык сүлгү менен падышалык кыруу жана кезексиз тынч тейлөө.',
      primaryCta: 'Чеберге жазылуу',
      secondaryCta: 'Баалар жана кызматтар',
      myBookingsLabel: (count) => `Менин жазылууларым (${count})`,
      photoAlt: 'Ала-Тоо тоолоруна караган терезеси бар Бишкектеги ОРДО премиум барбершобунун ички көрүнүшү',
      photoFallback: 'ОРДО · Алтын чарчыдагы зал',
      photoCaption: 'Алты Takara Belmont креслосу · Үч баскычтуу стерилизация',
      stats: {
        locationLabel: 'Дарек',
        locationValue: 'Раззаков көч., 32',
        locationSub: 'Алтын чарчы, Бишкек',
        hoursLabel: 'Иш тартиби',
        hoursValue: '10:00 — 22:00',
        hoursSub: 'Күн сайын, дем алышсыз',
        durationLabel: 'Визит узактыгы',
        durationValue: '50 — 90 мүнөт',
        durationSub: 'Жуу, кам көрүү жана жасалгалоо кирет',
        ratingLabel: 'Коноктордун баасы',
        ratingValue: '4.9 / 5.0',
        ratingSub: 'Бишкектеги 318 пикир',
      },
    },
    services: {
      kicker: 'Кызматтар тизмеси жана баалар',
      heading: 'Так геометрия жана кам көрүү жөрөлгөлөрү',
      filterAria: 'Кызматтарды түрлөрү боюнча тандоо',
      tabs: {
        all: 'Баары',
        haircuts: 'Чач кырктыруу',
        beard: 'Сакал жана кыруу',
        rituals: 'Толук кам көрүү',
      },
      selectBtn: 'Тандоо',
      shaveAlt: 'Ысык сүлгү менен салттуу падышалык кырууга даярдык',
      shaveFallback: 'Падышалык кыруу жөрөлгөсү',
      standardsTitle: 'ОРДО иш стандарттары',
      standardsBody:
        'Ар бир кресло жеке стерилизатор менен жабдылган. Кыруу үчүн бир жолку жапон Feather устаралары, эвкалипт буусу сиңген сүлгүлөр жана италиялык Proraso, Depot косметикасы колдонулат.',
      ritualAlt: 'Сланец тактасындагы сандал жана кедр майлары, сакалга кам көрүү каражаттары',
      ritualFallback: 'Эркектерге кам көрүү',
      complimentTitle: 'Эспрессо же тоо чөп чайы',
      complimentSub: 'Ар бир конокко визит учурунда сый катары',
      includedLabel: 'Камтылган',
      items: {
        'classic-cut': {
          title: 'Классикалык эркектер чач кырктыруусу',
          subtitle: 'Баш сөөктүн түзүлүшүнө жана чачтын өсүшүнө жараша форма тандоо',
          includes: 'Эки ирет жуу, Proraso стайлинги менен жасалгалоо, устара менен четтөө',
        },
        'executive-fade': {
          title: 'Кайчы менен кырктыруу жана Skin Fade',
          subtitle: 'Таза өтүү жана төбө бөлүгүнүн так архитектурасы',
          includes: 'Сергитүүчү баш массажы, матовый паста, ысык сүлгү',
        },
        'father-son': {
          title: 'Ата жана уул (кош визит)',
          subtitle: 'Жанаша креслолордо эки чебердин бир убакта иштөөсү',
          includes: 'Эки жеке чач кырктыруу, жасалгалоо жана лаунж суусундуктары',
        },
        'royal-shave': {
          title: 'Устара менен падышалык кыруу',
          subtitle: 'Үч ысык компресс менен салттуу эс алдыруучу процедура',
          includes: 'Эвкалипт майы менен буулоо, калың көбүк, ачуу таш менен тынчтандыруу',
        },
        'beard-architecture': {
          title: 'Сакалдын формасын чыгаруу жана контуринг',
          subtitle: 'Жаак сызыктарын тактоо, жумшак өтүү жана түктү азыктандыруу',
          includes: 'Шаветт менен түздөө, жылуу сүлгү, сандал жана кедр майы',
        },
        'grey-camo': {
          title: 'Ак чачты табигый жашыруу',
          subtitle: 'Боёо эффектиси жок чач же сакалдын өңүн тегиздөө',
          includes: 'Аммиаксыз пигмент, табигый реңк, акырындык менен жуулуп кетет',
        },
        'ordo-signature': {
          title: '«ОРДО» толук жөрөлгөсү',
          subtitle: 'Чач кырктыруу жана буулоо менен сакалды моделдөө',
          includes: 'Жеке образ тандоо, контурду кыруу, бет терисине кам көрүү',
        },
        'black-mask-spa': {
          title: 'Детокс-кам көрүү жана бетке буу маскасы',
          subtitle: 'Бишкектин шаар чаңынан кийин терини терең тазалоо',
          includes: 'Энзимдик скраб, көмүр маскасы, муздак компресс жана сыворотка',
        },
      },
    },
    masters: {
      kicker: 'Барбершоп командасы',
      heading: 'Стилди ишенип тапшырган чеберлер',
      intro:
        'Ар бир барбер классикалык британ жана италия мектептеринен такшалып, катуу жана түз чачтардын өзгөчөлүктөрүн эске алып иштейт.',
      experienceLabel: (years) => `Тажрыйбасы ${years} жыл`,
      nearestSlotLabel: 'Жакынкы бош убакыт',
      todayWord: 'Бүгүн',
      tomorrowWord: 'Эртең',
      bookBtn: 'Жазылуу',
      items: {
        akylbek: {
          name: 'Акылбек Асанов',
          role: 'Бренд-барбер жана негиздөөчү',
          specialty: 'Кайчы классикасы · Татаал текстуралар',
          philosophy:
            'Жакшы чач кырктыруу эртең мененки жарым сааттык жасалгалоосуз эле үч жумадан кийин да формасын сакташы керек.',
          nextAvailableDay: 'today',
          nextAvailableTime: '15:00',
        },
        azamat: {
          name: 'Азамат Сыдыков',
          role: 'Сакал жана кыруу боюнча башкы чебер',
          specialty: 'Падышалык кыруу · Сакал архитектурасы',
          philosophy:
            'Жаак сызыгынын так геометриясы жана терини туура нымдандыруу келбетти кымбат костюмдан да жакшы өзгөртөт.',
          nextAvailableDay: 'today',
          nextAvailableTime: '13:30',
        },
        daniel: {
          name: 'Даниэль Кыдыров',
          role: 'Топ-барбер',
          specialty: 'Skin Fade · Ишкердик стил',
          philosophy:
            'Британ мектеби менен заманбап минимализмдин кесилишинде ар бир сызыкка көңүл буруп иштейм.',
          nextAvailableDay: 'today',
          nextAvailableTime: '16:30',
        },
      },
    },
    atmosphere: {
      kicker: 'Мейкиндик философиясы',
      heading: 'Ишкер Бишкектин чок ортосундагы тынчтык',
      body: 'ОРДО жолугушуулардын ортосунда дем алып, өзүңө убакыт бөлүүчү жай катары түзүлгөн. Катуу клуб музыкасынын ордуна — винилдеги джаз, шашылуунун ордуна — 60 мүнөттүк так убакыт жана жылуу жаңгак жыгачынан жасалга.',
      metric1Value: '86%',
      metric1Text: 'коноктор 30 күн ичинде өз чеберине кайра келишет',
      metric2Value: '0 мүн',
      metric2Text: 'алдын ала онлайн жазылганда орточо күтүү убактысы',
      ctaBtn: 'Визит убактысын брондоо',
      reviews: [
        {
          author: 'Эрлан Токтосунов',
          role: 'Башкаруучу өнөктөш',
          organization: 'FinTech Studio Bishkek',
          quote:
            'Шаардагы бир нече ийгиликсиз визиттен кийин бир жыл мурун ОРДОго өткөм. Акылбек биринчи жолкуда эле эки жумалык иш сапарда да тыкан өсө турган форманы таап берди.',
          serviceUsed: '«ОРДО» толук жөрөлгөсү',
        },
        {
          author: 'Руслан Джумабаев',
          role: 'Архитектор',
          organization: '«Ала-Тоо Проект» бюросу',
          quote:
            'Бишкекте тынчтыгы менен тейлөөсү чеберчиликтен кем калбаган сейрек жай. Раззаков көчөсүнүн ызы-чуусунан кирип, эспрессо ичип, 50 мүнөттө сакалың идеалдуу болуп чыгасың.',
          serviceUsed: 'Сакалды моделдөө',
        },
        {
          author: 'Тимур Бакиров',
          role: 'Операциялык директор',
          organization: 'LogiCentral KG',
          quote:
            'Сегиз айдан бери маанилүү сүйлөшүүлөрдүн алдында Даниэлге жазылам. Баары так убактысында: кечигүү жок, аспаптар стерилдүү жана ашыкча сунуштар менен тажатпайт.',
          serviceUsed: 'Кайчы кырктыруу жана Skin Fade',
        },
      ],
    },
    contacts: {
      kicker: 'Байланыш жана жайгашуу',
      heading: 'Алтын чарчыда сизди күтөбүз',
      addressLabel: 'Бишкектеги дарек',
      addressValue: 'Раззаков көч., 32',
      landmarkValue: 'Токтогул көчөсү менен кесилиши, кирүү сквер тараптан',
      hoursLabel: 'Иш убактысы',
      hoursValue: 'Күн сайын, 10:00 — 22:00',
      phoneLabel: 'Байланыш телефону жана WhatsApp',
      parkingLabel: 'Унаа токтотуучу жай',
      parkingValue: 'Башкы кире бериште коноктор үчүн атайын орундар',
      bookBtn: 'Онлайн жазылуу',
      copyBtn: 'Даректи көчүрүү',
      copiedBtn: 'Дарек көчүрүлдү',
      mapHeaderPrefix: 'Google Карта',
      mapModeRoadmap: 'Схема',
      mapModeSatellite: 'Спутник',
      mapIframeTitle: 'Бишкектеги ОРДО барбершобунун картадагы жайгашуусу',
      mapFooterNote: 'Эркиндик бульварынан жөө 3 мүнөт · Накталай, карта, MBank жана Элсом',
      openExternalMap: 'Google Картадан ачуу',
      copyright: (year) => `© ${year} «ОРДО» эркектер клубу, Бишкек`,
      languageLabel: 'Тил',
    },
    booking: {
      titleConfirmed: 'Жазылуу тастыкталды',
      titleNew: 'ОРДОго онлайн жазылуу',
      locationSub: 'Бишкек, Раззаков көч., 32',
      closeAria: 'Жазылуу терезесин жабуу',
      confirmedPrefix: 'Бронь №',
      confirmedSuffix: 'катталды',
      confirmedHint: 'Убактыңыз сакталды, визит башталардан 5 мүнөт мурун күтөбүз.',
      fieldService: '01. Кызмат',
      fieldMaster: '02. Чебер',
      fieldMasterAnyTitle: 'Каалаган',
      fieldMasterAnySub: 'Бош чебер',
      fieldDate: '03. Күнү',
      fieldTime: '04. Бош убакыт',
      fieldName: 'Атыңыз',
      fieldNamePlaceholder: 'Мисалы, Нурлан',
      fieldPhone: 'Телефон (WhatsApp)',
      fieldComment: 'Кошумча каалоолор (милдеттүү эмес)',
      fieldCommentPlaceholder: 'Мисалы: шекерсиз эспрессо жакшы көрөм',
      summaryService: 'Кызмат',
      summaryMaster: 'Чебер',
      summaryDateTime: 'Күнү жана убактысы',
      summaryGuest: 'Конок',
      summaryPrice: 'Баасы',
      totalPayLabel: 'Салондо төлөнүүчү сумма',
      confirmBtn: 'Жазылууну тастыктоо',
      myBookingsBtn: 'Менин жазылууларым',
      doneBtn: 'Даяр',
      todayLabel: 'Бүгүн',
      tomorrowLabel: 'Эртең',
      weekdays: ['Жш', 'Дш', 'Шш', 'Шр', 'Бш', 'Жм', 'Иш'],
      months: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
      errors: {
        noTime: 'Бош убакытты тандаңыз.',
        shortName: 'Атыңызды жазыңыз (кеминде 2 тамга).',
        badPhone: 'Кыргызстандын туура телефон номерин жазыңыз (+996 XXX XXX XXX).',
        slotTaken: 'Тандалган убакыт бош эмес. Башка убакыт тандаңыз.',
      },
    },
    drawer: {
      title: 'Менин жазылууларым',
      closeAria: 'Жазылуулар тизмесин жабуу',
      emptyTitle: 'Азырынча активдүү жазылуу жок',
      emptyBody: 'Бишкектин ортосундагы чеберлерибизден кызмат жана ыңгайлуу убакыт тандаңыз.',
      emptyCta: 'Азыр жазылуу',
      cancelBtn: 'Жокко чыгаруу',
      cancelAria: (id) => `${id} жазылуусун жокко чыгаруу`,
      masterLabel: 'Чебер',
      timeLabel: 'Убакыт',
      priceLabel: 'Баасы',
      addAnotherBtn: 'Дагы бир жазылуу кошуу',
    },
    chat: {
      launcherLabel: 'Кеңешчи',
      title: 'ОРДО кеңешчиси',
      subtitle: 'Чач кырктыруу, чебер жана баалар боюнча жардам',
      welcomeMessage:
        'ОРДОго кош келиңиз. Кызматтар, баалар жана чебер тандоо боюнча суроолоруңузга жооп берем.',
      placeholder: 'Кызмат, сакал же баалар тууралуу сураңыз...',
      sendAria: 'Жөнөтүү',
      closeAria: 'Чатты жабуу',
      clearBtn: 'Тазалоо',
      bookBtn: 'Жазылуу',
      thinkingLabel: 'Жооп даярдалууда...',
      genericError: 'Жооп алуу мүмкүн болгон жок. Кайра аракет кылыңыз.',
      quotaError:
        'Gemini API лимити аяктады. Settings > Secrets бөлүмүнөн ачкычты текшериңиз же бир аздан кийин кайталаңыз.',
      busyError: 'Gemini кызматы убактылуу ашыкча жүктөлгөн. Бир нече секунддан кийин кайталаңыз.',
      authError: 'API ачкычы жараксыз. Settings > Secrets бөлүмүнөн GEMINI_API_KEY текшериңиз.',
      retryBtn: 'Кайталоо',
      quickPrompts: [
        'Классикалык чач кырктырууга кайсы чебер ылайыктуу?',
        '«ОРДО» толук жөрөлгөсүнө эмнелер кирет?',
        'Падышалык кыруу канча турат жана парковка барбы?',
      ],
    },
  },
  en: {
    metaTitle: 'ORDO — Luxury Barbershop in Bishkek',
    currency: 'KGS',
    minuteShort: 'min',
    nav: {
      services: 'Services',
      masters: 'Masters',
      atmosphere: 'Atmosphere',
      contacts: 'Contacts',
      book: 'Book Visit',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      locationLine: 'Bishkek · Golden Square · 32 Razzakov St',
      headline: "Classic Men's Grooming Overlooking Ala-Too",
      description:
        'A private gentlemen’s grooming club in central Bishkek. Precision scissor craft, hot-towel straight-razor shaves, and calm service without rush or queues.',
      primaryCta: 'Book a Master',
      secondaryCta: 'Services & Pricing',
      myBookingsLabel: (count) => `My Bookings (${count})`,
      photoAlt: 'Interior of ORDO luxury barbershop in Bishkek with panoramic window facing the Ala-Too mountains',
      photoFallback: 'ORDO · Golden Square Lounge',
      photoCaption: 'Six Takara Belmont chairs · Three-stage sterilization',
      stats: {
        locationLabel: 'Location',
        locationValue: '32 Razzakov St',
        locationSub: 'Golden Square, Bishkek',
        hoursLabel: 'Opening Hours',
        hoursValue: '10:00 — 22:00',
        hoursSub: 'Daily, seven days a week',
        durationLabel: 'Session Duration',
        durationValue: '50 — 90 minutes',
        durationSub: 'Wash, care & styling included',
        ratingLabel: 'Guest Rating',
        ratingValue: '4.9 / 5.0',
        ratingSub: '318 verified Bishkek reviews',
      },
    },
    services: {
      kicker: 'Service Menu & Pricing',
      heading: 'Precision Geometry & Grooming Rituals',
      filterAria: 'Filter services by category',
      tabs: {
        all: 'All Services',
        haircuts: 'Haircuts',
        beard: 'Beard & Shave',
        rituals: 'Rituals & Care',
      },
      selectBtn: 'Select',
      shaveAlt: 'Preparing a traditional straight-razor hot towel shave',
      shaveFallback: 'Royal Hot Towel Shave',
      standardsTitle: 'ORDO Craft Standards',
      standardsBody:
        'Every station features an individual sterilizer. We use single-use Japanese Feather blades, eucalyptus-steamed linen towels, and Italian Proraso and Depot apothecary formulas.',
      ritualAlt: 'Beard grooming oils of sandalwood and cedarwood on a dark slate tray',
      ritualFallback: 'Grooming & Styling',
      complimentTitle: 'Specialty Espresso or Mountain Tea',
      complimentSub: 'Complimentary with every appointment',
      includedLabel: 'Included',
      items: {
        'classic-cut': {
          title: 'Classic Men’s Haircut',
          subtitle: 'Tailored silhouette matched to cranial geometry and natural growth',
          includes: 'Double wash, Proraso styling, straight-razor neck finish',
        },
        'executive-fade': {
          title: 'Scissor Architecture & Skin Fade',
          subtitle: 'Seamless graduation and structured crown proportion',
          includes: 'Invigorating scalp massage, matte paste finish, hot towel',
        },
        'father-son': {
          title: 'Father & Son (Paired Visit)',
          subtitle: 'Synchronized session with two barbers in adjacent chairs',
          includes: 'Two tailored haircuts, styling, and lounge refreshments',
        },
        'royal-shave': {
          title: 'Royal Straight-Razor Shave',
          subtitle: 'Traditional grooming ritual with three hot compresses',
          includes: 'Eucalyptus oil steam, badger-brush lather, alum stone finish',
        },
        'beard-architecture': {
          title: 'Beard Sculpting & Contouring',
          subtitle: 'Crisp cheek geometry, balanced taper, and deep conditioning',
          includes: 'Shavette detailing, warm towel, sandalwood and cedar oil',
        },
        'grey-camo': {
          title: 'Subtle Grey Blending',
          subtitle: 'Natural hair or beard toning without artificial dye lines',
          includes: 'Ammonia-free pigment, even tone, gradual wash-out',
        },
        'ordo-signature': {
          title: 'Full “ORDO” Signature Ritual',
          subtitle: 'Tailored haircut paired with steamed beard architecture',
          includes: 'Bespoke style consultation, razor contours, facial skin care',
        },
        'black-mask-spa': {
          title: 'Detox Care & Steam Facial Mask',
          subtitle: 'Deep pore cleansing tailored for Bishkek’s urban climate',
          includes: 'Enzyme scrub, charcoal peel mask, cryo-compress and serum',
        },
      },
    },
    masters: {
      kicker: 'Senior Team',
      heading: 'Masters Trusted With Your Style',
      intro:
        'Each barber trains in classic British and Italian techniques with deep expertise in coarse and straight hair textures.',
      experienceLabel: (years) => `${years} yrs experience`,
      nearestSlotLabel: 'Next open slot',
      todayWord: 'Today',
      tomorrowWord: 'Tomorrow',
      bookBtn: 'Book',
      items: {
        akylbek: {
          name: 'Akylbek Asanov',
          role: 'Founder & Brand Barber',
          specialty: 'Scissor Classics · Complex Textures',
          philosophy:
            'A great haircut should still hold its architecture three weeks later without thirty minutes of morning styling.',
          nextAvailableDay: 'today',
          nextAvailableTime: '15:00',
        },
        azamat: {
          name: 'Azamat Sydykov',
          role: 'Lead Beard & Shave Specialist',
          specialty: 'Royal Shave · Beard Architecture',
          philosophy:
            'Clean jawline geometry and proper skin hydration elevate your presence more than any tailored suit.',
          nextAvailableDay: 'today',
          nextAvailableTime: '13:30',
        },
        daniel: {
          name: 'Daniel Kydyrov',
          role: 'Senior Barber',
          specialty: 'Skin Fade · Executive Style',
          philosophy:
            'Working at the intersection of British tailoring and quiet minimalism with focus on every line.',
          nextAvailableDay: 'today',
          nextAvailableTime: '16:30',
        },
      },
    },
    atmosphere: {
      kicker: 'Space & Philosophy',
      heading: 'Calm Focus in Business Bishkek',
      body: 'ORDO was designed as a quiet pause between meetings. Instead of loud club beats, vinyl jazz and soul play softly; instead of rushing, you get a full 60-minute slot framed by dark walnut paneling.',
      metric1Value: '86%',
      metric1Text: 'of guests return to their dedicated barber within 30 days',
      metric2Value: '0 min',
      metric2Text: 'average waiting time with advance online booking',
      ctaBtn: 'Reserve Your Time',
      reviews: [
        {
          author: 'Erlan Toktosunov',
          role: 'Managing Partner',
          organization: 'FinTech Studio Bishkek',
          quote:
            'Switched to ORDO a year ago after several inconsistent visits across the city. Akylbek nailed a shape on day one that grows out cleanly even during two-week business trips.',
          serviceUsed: 'Full “ORDO” Signature Ritual',
        },
        {
          author: 'Ruslan Dzhumabaev',
          role: 'Principal Architect',
          organization: 'Ala-Too Project Bureau',
          quote:
            'A rare spot in Bishkek where quiet atmosphere matches technical skill. You step off busy Razzakov Street, enjoy an espresso, and leave 50 minutes later with a sharp beard.',
          serviceUsed: 'Beard Sculpting',
        },
        {
          author: 'Timur Bakirov',
          role: 'Chief Operating Officer',
          organization: 'LogiCentral KG',
          quote:
            'I have been booking with Daniel before key negotiations for eight months straight. Punctual to the minute, sterile tools, and zero pushy upsells.',
          serviceUsed: 'Scissor Cut & Skin Fade',
        },
      ],
    },
    contacts: {
      kicker: 'Location & Contacts',
      heading: 'Visit Us in the Golden Square',
      addressLabel: 'Bishkek Address',
      addressValue: '32 Razzakov Street',
      landmarkValue: 'Corner of Toktogul St, entrance facing the park square',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Daily, 10:00 — 22:00',
      phoneLabel: 'Phone & WhatsApp',
      parkingLabel: 'Parking',
      parkingValue: 'Dedicated guest parking at the main entrance',
      bookBtn: 'Book Online',
      copyBtn: 'Copy Address',
      copiedBtn: 'Address Copied',
      mapHeaderPrefix: 'Google Maps',
      mapModeRoadmap: 'Map',
      mapModeSatellite: 'Satellite',
      mapIframeTitle: 'Google Map showing ORDO barbershop in Bishkek',
      mapFooterNote: '3-minute walk from Erkindik Boulevard · Cash, Card, MBank & Elsom',
      openExternalMap: 'Open in Google Maps',
      copyright: (year) => `© ${year} ORDO Gentlemen’s Club, Bishkek`,
      languageLabel: 'Language',
    },
    booking: {
      titleConfirmed: 'Appointment Confirmed',
      titleNew: 'Book Online at ORDO',
      locationSub: 'Bishkek, 32 Razzakov St',
      closeAria: 'Close booking window',
      confirmedPrefix: 'Booking #',
      confirmedSuffix: 'confirmed',
      confirmedHint: 'Your chair is reserved. Please arrive 5 minutes prior to your session.',
      fieldService: '01. Service',
      fieldMaster: '02. Barber',
      fieldMasterAnyTitle: 'Any',
      fieldMasterAnySub: 'First free',
      fieldDate: '03. Date',
      fieldTime: '04. Available Time',
      fieldName: 'Your Name',
      fieldNamePlaceholder: 'e.g., Nurlan',
      fieldPhone: 'Phone (WhatsApp)',
      fieldComment: 'Preferences (optional)',
      fieldCommentPlaceholder: 'e.g., black espresso, no sugar',
      summaryService: 'Service',
      summaryMaster: 'Barber',
      summaryDateTime: 'Date & Time',
      summaryGuest: 'Guest',
      summaryPrice: 'Price',
      totalPayLabel: 'Payable at the lounge',
      confirmBtn: 'Confirm Booking',
      myBookingsBtn: 'My Bookings',
      doneBtn: 'Done',
      todayLabel: 'Today',
      tomorrowLabel: 'Tomorrow',
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      errors: {
        noTime: 'Please select an available time slot.',
        shortName: 'Please enter your name (at least 2 characters).',
        badPhone: 'Please enter a valid Kyrgyzstan phone number (+996 XXX XXX XXX).',
        slotTaken: 'This time slot was just taken. Please pick another time.',
      },
    },
    drawer: {
      title: 'My Bookings',
      closeAria: 'Close bookings drawer',
      emptyTitle: 'No active bookings yet',
      emptyBody: 'Choose a service and preferred time with our barbers in central Bishkek.',
      emptyCta: 'Book Now',
      cancelBtn: 'Cancel',
      cancelAria: (id) => `Cancel booking ${id}`,
      masterLabel: 'Barber',
      timeLabel: 'Time',
      priceLabel: 'Price',
      addAnotherBtn: 'Book Another Visit',
    },
    chat: {
      launcherLabel: 'Concierge',
      title: 'ORDO Concierge',
      subtitle: 'Guidance on cuts, barbers & pricing',
      welcomeMessage:
        'Welcome to ORDO Bishkek. Ask me about haircuts, beard care, pricing in KGS, or choosing the right barber.',
      placeholder: 'Ask about cuts, beard care, or pricing...',
      sendAria: 'Send message',
      closeAria: 'Close chat',
      clearBtn: 'Clear',
      bookBtn: 'Book Visit',
      thinkingLabel: 'Composing reply...',
      genericError: 'Unable to reach the assistant. Please try again.',
      quotaError:
        'Gemini API quota reached. Please check a billing-enabled key in Settings > Secrets or try again shortly.',
      busyError: 'Gemini is experiencing temporary high demand. Please retry in a few seconds.',
      authError: 'API authentication failed. Please check GEMINI_API_KEY in Settings > Secrets.',
      retryBtn: 'Retry',
      quickPrompts: [
        'Which barber is best for a classic scissor cut?',
        'What is included in the Full ORDO Ritual?',
        'How much is a royal shave and is parking available?',
      ],
    },
  },
};
