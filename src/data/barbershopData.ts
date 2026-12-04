export type ServiceCategory = 'all' | 'haircuts' | 'beard' | 'rituals';

export interface BarbershopService {
  id: string;
  index: string;
  category: Exclude<ServiceCategory, 'all'>;
  title: string;
  subtitle: string;
  durationMin: number;
  priceSom: number;
  includes: string;
}

export interface BarberMaster {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  specialty: string;
  philosophy: string;
  image: string;
  nextAvailable: string;
  busySlots: Record<string, string[]>;
}

export interface ClientTestimonial {
  id: string;
  author: string;
  role: string;
  organization: string;
  quote: string;
  serviceUsed: string;
}

export interface BookingRecord {
  id: string;
  serviceId: string;
  serviceTitle: string;
  priceSom: number;
  durationMin: number;
  masterId: string;
  masterName: string;
  dateIso: string;
  dateLabel: string;
  timeSlot: string;
  clientName: string;
  clientPhone: string;
  comment: string;
  createdAt: string;
}

export const BARBERSHOP_IMAGES = {
  hero: '/src/assets/images/hero_barbershop_bishkek_1796221277974.jpg',
  shaveCraft: '/src/assets/images/craft_hot_towel_shave_1796221279108.jpg',
  groomingRitual: '/src/assets/images/grooming_lounge_ritual_1796221281374.jpg',
} as const;

export const SERVICES: BarbershopService[] = [
  {
    id: 'classic-cut',
    index: '01',
    category: 'haircuts',
    title: 'Классическая мужская стрижка',
    subtitle: 'Подбор формы с учётом геометрии черепа и роста волос',
    durationMin: 60,
    priceSom: 1600,
    includes: 'Двукратное мытьё, укладка стайлингом Proraso, окантовка опасной бритвой',
  },
  {
    id: 'executive-fade',
    index: '02',
    category: 'haircuts',
    title: 'Стрижка ножницами и Skin Fade',
    subtitle: 'Чистая градуировка и точная архитектура теменной зоны',
    durationMin: 60,
    priceSom: 1800,
    includes: 'Тонизирующий массаж головы, укладка матовой пастой, горячее полотенце',
  },
  {
    id: 'father-son',
    index: '03',
    category: 'haircuts',
    title: 'Отец и сын (парный визит)',
    subtitle: 'Синхронная работа двух мастеров в соседних креслах',
    durationMin: 60,
    priceSom: 2700,
    includes: 'Две индивидуальные стрижки, укладка и напитки в лаунж-зоне',
  },
  {
    id: 'royal-shave',
    index: '04',
    category: 'beard',
    title: 'Королевское бритьё опасной бритвой',
    subtitle: 'Традиционный ритуал с тремя горячими компрессами',
    durationMin: 45,
    priceSom: 1300,
    includes: 'Распаривание эвкалиптовым маслом, густая пена барсучьим помазком, квасцы',
  },
  {
    id: 'beard-architecture',
    index: '05',
    category: 'beard',
    title: 'Моделирование и контуринг бороды',
    subtitle: 'Выверенные линии щёк, плавный переход и питание волоса',
    durationMin: 40,
    priceSom: 1100,
    includes: 'Оформление шаветтом, тёплое полотенце, масло сандала и кедра',
  },
  {
    id: 'grey-camo',
    index: '06',
    category: 'beard',
    title: 'Деликатный камуфляж седины',
    subtitle: 'Натуральное тонирование волос или бороды без эффекта окрашивания',
    durationMin: 30,
    priceSom: 1200,
    includes: 'Безаммиачный пигмент, выравнивание оттенка, постепенное вымывание',
  },
  {
    id: 'ordo-signature',
    index: '07',
    category: 'rituals',
    title: 'Полный ритуал «ОРДО»',
    subtitle: 'Мужская стрижка и моделирование бороды с распариванием',
    durationMin: 90,
    priceSom: 2500,
    includes: 'Индивидуальный подбор образа, бритьё контуров, уход за кожей лица',
  },
  {
    id: 'black-mask-spa',
    index: '08',
    category: 'rituals',
    title: 'Детокс-уход и паровая маска для лица',
    subtitle: 'Глубокое очищение пор после городского смога Бишкека',
    durationMin: 35,
    priceSom: 1000,
    includes: 'Энзимный скраб, угольная плёнка-маска, крио-компресс и сыворотка',
  },
];

export const MASTERS: BarberMaster[] = [
  {
    id: 'akylbek',
    name: 'Акылбек Асанов',
    role: 'Бренд-барбер и основатель',
    experienceYears: 9,
    specialty: 'Классика ножницами · Сложные текстуры',
    philosophy:
      'Стрижка должна держать форму спустя три недели без получасовой укладки по утрам.',
    image: '/src/assets/images/barber_portrait_timur_1796221279304.jpg',
    nextAvailable: 'Сегодня, 15:00',
    busySlots: {
      day0: ['10:30', '12:00', '18:00'],
      day1: ['13:30', '19:30'],
      day2: ['10:30', '16:30'],
    },
  },
  {
    id: 'azamat',
    name: 'Азамат Сыдыков',
    role: 'Ведущий мастер бороды и бритья',
    experienceYears: 7,
    specialty: 'Королевское бритьё · Архитектура бороды',
    philosophy:
      'Чёткая геометрия скул и правильное увлажнение кожи меняют восприятие лица сильнее любого костюма.',
    image: '/src/assets/images/barber_portrait_azamat_1796221280341.jpg',
    nextAvailable: 'Сегодня, 13:30',
    busySlots: {
      day0: ['12:00', '16:30'],
      day1: ['10:30', '15:00'],
      day2: ['18:00', '19:30'],
    },
  },
  {
    id: 'daniel',
    name: 'Даниэль Кыдыров',
    role: 'Топ-барбер',
    experienceYears: 6,
    specialty: 'Skin Fade · Деловой стиль',
    philosophy:
      'Работаю на стыке британской школы и современного минимализма с вниманием к каждой линии.',
    image: '/src/assets/images/barber_portrait_daniel_1796221281366.jpg',
    nextAvailable: 'Сегодня, 16:30',
    busySlots: {
      day0: ['10:30', '13:30', '15:00'],
      day1: ['12:00', '18:00'],
      day2: ['13:30', '21:00'],
    },
  },
];

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'rev-1',
    author: 'Эрлан Токтосунов',
    role: 'Управляющий партнёр',
    organization: 'FinTech Studio Bishkek',
    quote:
      'Перешёл в ОРДО год назад после нескольких неудачных визитов по городу. Акылбек с первого раза поймал форму причёски, которая аккуратно отрастает даже в двухнедельных командировках.',
    serviceUsed: 'Полный ритуал «ОРДО»',
  },
  {
    id: 'rev-2',
    author: 'Руслан Джумабаев',
    role: 'Архитектор',
    organization: 'Бюро «Ала-Тоо Проект»',
    quote:
      'Редкое для Бишкека место, где тишина и сервис не уступают мастерству. Заходишь с суеты улицы Раззакова, пьёшь эспрессо, а через 50 минут выходишь с идеальной линией бороды.',
    serviceUsed: 'Моделирование бороды',
  },
  {
    id: 'rev-3',
    author: 'Тимур Бакиров',
    role: 'Операционный директор',
    organization: 'LogiCentral KG',
    quote:
      'Записываюсь к Даниэлю перед важными переговорами уже восьмой месяц. Всё чётко по времени: без задержек, стерильный инструмент и никаких навязанных допродаж.',
    serviceUsed: 'Стрижка ножницами и Skin Fade',
  },
];

export const TIME_SLOTS = [
  '10:30',
  '12:00',
  '13:30',
  '15:00',
  '16:30',
  '18:00',
  '19:30',
  '21:00',
];

export const BISHKEK_INFO = {
  brand: 'ОРДО',
  city: 'Бишкек',
  district: 'Золотой квадрат',
  address: 'ул. Раззакова, 32',
  landmark: 'Пересечение с ул. Токтогула, вход со стороны сквера',
  hours: 'Ежедневно, 10:00 — 22:00',
  phoneDisplay: '+996 (555) 420-800',
  phoneHref: 'tel:+996555420800',
  instagram: '@ordo.bishkek',
  parking: 'Выделенная парковка для гостей у главного входа',
};
