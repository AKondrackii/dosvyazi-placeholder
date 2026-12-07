const rossignol = 'https://www.rossignol.com'

export const categories = [
  { id: 'skis', name: 'Горные лыжи', image: 'skis' },
  { id: 'snowboards', name: 'Сноуборды', image: 'board' },
  { id: 'boots', name: 'Ботинки', image: 'boots' },
  { id: 'protection', name: 'Шлемы и маски', image: 'goggles' },
  { id: 'accessories', name: 'Аксессуары', image: 'poles' },
]

export const products = [
  {
    id: 'experience-80', category: 'skis', type: 'Горные лыжи', name: 'Experience 80 Carbon',
    price: 62990, image: 'skis', specs: 'Талия 80 мм · карбон',
    description: 'Универсальные горные лыжи с лёгким сердечником из павловнии и усилением из карбона. Конструкция Rectangular Sidewall помогает держать кант в поворотах.',
    sizes: ['142 см', '150 см', '158 см', '166 см', '174 см', '182 см'],
    source: rossignol + '/us-en/mens-all-mountain-skis-experience-80-carbon--xpress--RAMFS01000166.html',
  },
  {
    id: 'district-color', category: 'snowboards', type: 'Сноуборд', name: 'District Color',
    price: 34990, image: 'board', specs: 'Freestyle · Twin',
    description: 'Мягкий симметричный сноуборд для первых сезонов и освоения фристайла. Профиль AmpTek Auto-Turn облегчает повороты и катание в обеих стойках.',
    sizes: ['146 см', '151 см', '155 см', '159 см'],
    source: rossignol + '/us-en/mens-rossignol-district-color-snowboard-REMX101000.html',
  },
  {
    id: 'hi-speed-80', category: 'boots', type: 'Горнолыжные ботинки', name: 'Hi-Speed 80 HV',
    price: 36990, image: 'boots', specs: 'Жёсткость 80 · колодка 102 мм',
    description: 'Трассовые ботинки с широкой колодкой, регулируемой жёсткостью и термоформуемым внутренником с утеплителем Thinsulate.',
    sizes: ['25,5 MP', '26,5 MP', '27,5 MP', '28,5 MP', '29,5 MP'],
    source: rossignol + '/us-en/mens-on-piste-ski-boots-hi-speed-80-hv-RBL2150000255.html',
  },
  {
    id: 'otava-hero', category: 'protection', type: 'Горнолыжная маска', name: 'Otava Hero',
    price: 17990, image: 'goggles', specs: '2 линзы · S3 / S1',
    description: 'Безрамочная маска с цилиндрической линзой и защитой от запотевания. В комплекте две сменные линзы: для солнца и тумана. Маску можно надевать поверх очков.',
    sizes: ['Единый размер'],
    source: rossignol + '/us-en/rossignol-otava-hero-goggles-RKOGN04000.html',
  },
  {
    id: 'fit-impacts', category: 'protection', type: 'Горнолыжный шлем', name: 'Fit IMPACTS',
    price: 9990, image: 'helmet', specs: 'IMPACTS · красный',
    description: 'Лёгкий горнолыжный шлем с технологией IMPACTS и регулировкой посадки. Цвет — красный.',
    sizes: ['S/M', 'M/L', 'L/XL'],
    source: rossignol + '/rs-en/unisex-helmet-fit-impacts-RKNHF03000LXL.html',
  },
  {
    id: 'tactic', category: 'accessories', type: 'Горнолыжные палки', name: 'Tactic',
    price: 5490, image: 'poles', specs: 'Алюминий · Ø 18 мм',
    description: 'Палки фиксированной длины из алюминия Dural 6061 с эргономичными рукоятками, стальными наконечниками и кольцами диаметром 60 мм.',
    sizes: ['110 см', '115 см', '120 см', '125 см', '130 см', '135 см'],
    source: rossignol + '/us-en/unisex-all-mountain-poles-tactic-RDN2060000.html',
  },
  {
    id: 'arcade-84', category: 'skis', type: 'Горные лыжи', name: 'Arcade 84',
    price: 76990, image: 'arcade-84', specs: 'All-mountain · талия 84 мм',
    description: 'Универсальные лыжи для опытных лыжников. Короткий радиус и рокер в носке и пятке помогают быстрее менять направление на трассе и в разбитом снегу.',
    sizes: ['152 см', '160 см', '168 см', '176 см', '184 см'],
    source: rossignol + '/us-en/mens-rossignol-arcade-84-skis-RANFV02000152.html',
  },
  {
    id: 'soul-102', category: 'skis', type: 'Горные лыжи', name: 'Soul 102',
    price: 72990, image: 'soul-102', specs: 'Фрирайд · талия 102 мм',
    description: 'Фрирайдные лыжи с рокером в носке и пятке. Широкая талия рассчитана на мягкий снег, а укороченный радиус облегчает повороты на подготовленном склоне.',
    sizes: ['164 см', '172 см', '180 см'],
    source: rossignol + '/us-en/soul-102-alpine-skis-RAPMR03000164.html',
  },
  {
    id: 'evader', category: 'snowboards', type: 'Сноуборд', name: 'Evader',
    price: 37990, image: 'evader', specs: 'All-mountain · мягкая жёсткость',
    description: 'Манёвренная доска для освоения разных склонов. Мягкая продольная жёсткость и профиль AmpTek Auto-Turn помогают плавно входить в поворот.',
    sizes: ['144 см', '149 см', '154 см', '159 см', '164 см'],
    source: rossignol + '/us-en/mens-rossignol-evader-snowboard-RELWP10000.html',
  },
  {
    id: 'after-hours', category: 'snowboards', type: 'Сноуборд', name: 'After Hours',
    price: 54990, image: 'after-hours', specs: 'AmpTek Elite · жёсткость 7/10',
    description: 'Женская модель для уверенного катания по трассам и в мягком снегу. У доски деревянный сердечник, профиль AmpTek Elite и спечённая скользящая поверхность.',
    sizes: ['145 см', '149 см', '153 см', '156 см'],
    source: rossignol + '/us-en/womens-after-hours-snowboard-REPM101000.html',
  },
  {
    id: 'pure-comfort-60', category: 'boots', type: 'Горнолыжные ботинки', name: 'Pure Comfort 60',
    price: 27990, image: 'pure-comfort-60', specs: 'Жёсткость 60 · колодка 104 мм',
    description: 'Женские трассовые ботинки с широкой колодкой и утеплённым внутренником. Мягкий пластик в зоне подъёма облегчает надевание.',
    sizes: ['22,5 MP', '23,5 MP', '24,5 MP', '25,5 MP', '26,5 MP', '27,5 MP'],
    source: rossignol + '/us-en/womens-on-piste-ski-boots-pure-comfort-60-RBN8250000.html',
  },
  {
    id: 'alltrack-90', category: 'boots', type: 'Горнолыжные ботинки', name: 'Alltrack 90 HV BOA GW',
    price: 46990, image: 'alltrack-90', specs: 'BOA · колодка 102 мм',
    description: 'Универсальные ботинки с широкой колодкой, системой микрорегулировки BOA и подошвой GripWalk. Механизм Step In раскрывает ботинок для надевания.',
    sizes: ['24–24,5 MP', '25–25,5 MP', '26–26,5 MP', '27–27,5 MP', '28–28,5 MP', '29–29,5 MP'],
    source: rossignol + '/us-en/mens-rossignol-alltrack-90-hv-boa-gw-skiboots-RBO3110000.html',
  },
  {
    id: 'arcade-mips', category: 'protection', type: 'Горнолыжный шлем', name: 'Arcade Mips',
    price: 14990, image: 'arcade-mips', specs: 'Mips · регулируемая вентиляция',
    description: 'Чёрный шлем с системой Mips, регулировкой посадки по окружности головы и вентиляционными отверстиями с заслонками.',
    sizes: ['S/M', 'M/L', 'L/XL'],
    source: rossignol + '/us-en/helmet-arcade-mips-black-RKPHU01000.html',
  },
  {
    id: 'spiral-black', category: 'protection', type: 'Горнолыжная маска', name: 'Spiral Black',
    price: 7490, image: 'spiral-black', specs: 'Двойная линза · поверх очков',
    description: 'Маска с двойной цилиндрической линзой и широким ремешком. Под оправой предусмотрено место для очков с диоптриями.',
    sizes: ['Единый размер'],
    source: rossignol + '/sk-en/spiral-black-RKOGE01000.html',
  },
  {
    id: 'tactic-travel', category: 'accessories', type: 'Чехол для лыж', name: 'Tactic Travel Long',
    price: 8490, image: 'tactic-travel', specs: '160–210 см · на одну пару',
    description: 'Транспортировочный чехол для одной пары горных лыж. Верх сворачивается, чтобы подогнать длину под лыжи. Ткань плотностью 600D имеет водостойкое покрытие.',
    sizes: ['160–210 см'],
    source: rossignol + '/us-en/unisex-tactic-travel-ski-bag-ex-long-160-210cm-RKLB201000.html',
  },
  {
    id: 'hero-boot-pro', category: 'accessories', type: 'Рюкзак для экипировки', name: 'Hero Boot Pro',
    price: 15990, image: 'hero-boot-pro', specs: '45 л · отделения для шлема и маски',
    description: 'Рюкзак с наружными креплениями для горнолыжных ботинок и отдельными карманами для шлема и маски. Дно из водонепроницаемого материала защищает содержимое на снегу.',
    sizes: ['45 л'],
    source: rossignol + '/us-en/unisex-backpack-hero-boot-pro-RKLB103000.html',
  },
]

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
})

export const formatPrice = value => currency.format(value)
