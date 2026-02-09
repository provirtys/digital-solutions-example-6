import { Category, Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'm-001',
    name: 'CNC Токарный станок X-200',
    category: Category.MACHINES,
    description: 'Высокоточный токарный станок с ЧПУ для серийного производства. Идеален для обработки стали и цветных металлов.',
    priceRange: '3 500 000 ₽',
    image: 'https://picsum.photos/400/300?grayscale&blur=2',
    features: ['ЧПУ Siemens', 'Диаметр обточки 300мм', 'Автоподача прутка']
  },
  {
    id: 'm-002',
    name: 'Фрезерный центр VMC-850',
    category: Category.MACHINES,
    description: 'Вертикальный обрабатывающий центр для сложной 3D обработки деталей.',
    priceRange: '5 200 000 ₽',
    image: 'https://picsum.photos/401/300?grayscale',
    features: ['12 000 об/мин', 'Магазин на 24 инструмента', 'Система СОЖ']
  },
  {
    id: 't-001',
    name: 'Гидравлические тиски H-160',
    category: Category.TOOLING,
    description: 'Прецизионные тиски с гидравлическим усилением зажима.',
    priceRange: '45 000 ₽',
    image: 'https://picsum.photos/402/300?grayscale',
    features: ['Усилие 4000 кг', 'Ширина губок 160мм', 'Поворотное основание']
  },
  {
    id: 't-002',
    name: 'Патрон токарный 3-х кулачковый',
    category: Category.TOOLING,
    description: 'Самоцентрирующийся патрон для универсальных и ЧПУ станков.',
    priceRange: '28 000 ₽',
    image: 'https://picsum.photos/403/300?grayscale',
    features: ['Диаметр 250мм', 'Стальной корпус', 'Комплект кулачков']
  },
  {
    id: 'i-001',
    name: 'Набор твердосплавных фрез (End Mill Set)',
    category: Category.INSTRUMENTS,
    description: 'Набор концевых фрез с покрытием TiAlN для обработки закаленной стали.',
    priceRange: '12 500 ₽',
    image: 'https://picsum.photos/404/300?grayscale',
    features: ['Диаметры 3-12мм', '4 зуба', 'Твердость до 55 HRC']
  },
  {
    id: 'i-002',
    name: 'Сверла HSS-Co5',
    category: Category.INSTRUMENTS,
    description: 'Кобальтовые сверла для нержавеющей стали и жаропрочных сплавов.',
    priceRange: '3 200 ₽',
    image: 'https://picsum.photos/405/300?grayscale',
    features: ['DIN 338', 'Угол заточки 135°', 'Сплав Р6М5К5']
  },
  {
    id: 'c-001',
    name: 'СОЖ Syn-Cool 5000',
    category: Category.CONSUMABLES,
    description: 'Синтетическая смазочно-охлаждающая жидкость для всех видов обработки.',
    priceRange: '8 000 ₽ / 20л',
    image: 'https://picsum.photos/406/300?grayscale',
    features: ['Антикоррозийная', 'Биостабильная', 'Не пенится']
  },
  {
    id: 'c-002',
    name: 'Пластины токарные CNMG 120408',
    category: Category.CONSUMABLES,
    description: 'Сменные твердосплавные пластины для черновой и получистовой обработки.',
    priceRange: '4 500 ₽ / 10шт',
    image: 'https://picsum.photos/407/300?grayscale',
    features: ['Сплав для стали', 'Стружколомающая геометрия', 'Покрытие CVD']
  }
];

export const COMPANY_INFO = {
  name: 'МетПромТех',
  phone: '+7 (495) 123-45-67',
  email: 'sales@metpromtech.ru',
  address: 'г. Москва, ул. Промышленная, д. 42, стр. 3',
  workingHours: 'Пн-Пт: 9:00 - 18:00'
};
