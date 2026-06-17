import { Material } from '@/types/incense';

export const materialList: Material[] = [
  {
    id: '1',
    name: '沉香',
    category: '香料主材',
    origin: '越南芽庄',
    stock: 125.5,
    unit: 'g',
    minStock: 50,
    description: '越南芽庄沉香，油脂丰富，香韵醇厚，为沉香中之佳品。',
    quality: '特级',
    harvestTime: '2024-03',
    imageUrl: 'https://picsum.photos/id/119/300/300',
    traceability: [
      { step: '采香', location: '越南芽庄山区', time: '2024-03-15', operator: '阮文才' },
      { step: '初加工', location: '芽庄工坊', time: '2024-03-20', operator: '陈香师' },
      { step: '入库', location: '香韵阁库房', time: '2024-04-01', operator: '李掌柜' }
    ]
  },
  {
    id: '2',
    name: '檀香',
    category: '香料主材',
    origin: '印度迈索尔',
    stock: 86,
    unit: 'g',
    minStock: 40,
    description: '印度老山檀，香气醇厚温润，奶香浓郁，为檀香之极品。',
    quality: '一级',
    harvestTime: '2024-02',
    imageUrl: 'https://picsum.photos/id/120/300/300',
    traceability: [
      { step: '采伐', location: '印度迈索尔林场', time: '2024-02-10', operator: 'Raj' },
      { step: '炮制', location: '当地工坊', time: '2024-02-25', operator: 'Kumar' },
      { step: '入库', location: '香韵阁库房', time: '2024-03-15', operator: '李掌柜' }
    ]
  },
  {
    id: '3',
    name: '乳香',
    category: '树脂香料',
    origin: '阿曼佐法尔',
    stock: 65,
    unit: 'g',
    minStock: 30,
    description: '阿曼乳香，透明如泪，香气清新，为古代丝绸之路珍贵香料。',
    quality: '特级',
    harvestTime: '2024-04',
    imageUrl: 'https://picsum.photos/id/121/300/300',
    traceability: [
      { step: '采脂', location: '阿曼佐法尔高原', time: '2024-04-05', operator: 'Ali' },
      { step: '筛选', location: '萨拉莱集市', time: '2024-04-15', operator: 'Mohammed' },
      { step: '入库', location: '香韵阁库房', time: '2024-05-10', operator: '李掌柜' }
    ]
  },
  {
    id: '4',
    name: '安息香',
    category: '树脂香料',
    origin: '印尼苏门答腊',
    stock: 42.5,
    unit: 'g',
    minStock: 20,
    description: '印尼安息香，香气温雅，有安神定志之效。',
    quality: '一级',
    harvestTime: '2024-05',
    imageUrl: 'https://picsum.photos/id/122/300/300',
    traceability: [
      { step: '采脂', location: '苏门答腊林场', time: '2024-05-02', operator: 'Budi' },
      { step: '加工', location: '棉兰工坊', time: '2024-05-12', operator: 'Siti' },
      { step: '入库', location: '香韵阁库房', time: '2024-06-01', operator: '李掌柜' }
    ]
  },
  {
    id: '5',
    name: '白梅花',
    category: '花香原料',
    origin: '杭州西湖',
    stock: 28,
    unit: 'g',
    minStock: 15,
    description: '杭州西湖白梅，早春阴干，香气清雅，为香中雅品。',
    quality: '一级',
    harvestTime: '2024-02',
    imageUrl: 'https://picsum.photos/id/123/300/300',
    traceability: [
      { step: '采摘', location: '西湖孤山梅园', time: '2024-02-15', operator: '林梅花' },
      { step: '阴干', location: '杭州花房', time: '2024-02-25', operator: '林梅花' },
      { step: '入库', location: '香韵阁库房', time: '2024-03-05', operator: '李掌柜' }
    ]
  },
  {
    id: '6',
    name: '甘松',
    category: '草本香料',
    origin: '四川阿坝',
    stock: 75,
    unit: 'g',
    minStock: 30,
    description: '四川甘松，香气浓郁，有温中散寒、理气止痛之效。',
    quality: '一级',
    harvestTime: '2024-08',
    imageUrl: 'https://picsum.photos/id/124/300/300',
    traceability: [
      { step: '采挖', location: '阿坝高原', time: '2024-08-10', operator: '扎西' },
      { step: '晒干', location: '松潘县城', time: '2024-08-18', operator: '扎西' },
      { step: '入库', location: '香韵阁库房', time: '2024-09-01', operator: '李掌柜' }
    ]
  },
  {
    id: '7',
    name: '丁香',
    category: '花类香料',
    origin: '坦桑尼亚桑给巴尔',
    stock: 55,
    unit: 'g',
    minStock: 25,
    description: '桑给巴尔丁香，香气浓烈，温中降逆，补肾助阳。',
    quality: '特级',
    harvestTime: '2024-07',
    imageUrl: 'https://picsum.photos/id/125/300/300',
    traceability: [
      { step: '采摘', location: '桑给巴尔种植园', time: '2024-07-05', operator: 'Juma' },
      { step: '晾晒', location: '当地加工厂', time: '2024-07-10', operator: 'Fatuma' },
      { step: '入库', location: '香韵阁库房', time: '2024-08-15', operator: '李掌柜' }
    ]
  },
  {
    id: '8',
    name: '酸枣仁',
    category: '药用辅料',
    origin: '河北邢台',
    stock: 120,
    unit: 'g',
    minStock: 50,
    description: '邢台酸枣仁，粒大饱满，有养肝、宁心、安神、敛汗之效。',
    quality: '一级',
    harvestTime: '2024-09',
    imageUrl: 'https://picsum.photos/id/126/300/300',
    traceability: [
      { step: '采收', location: '邢台太行山', time: '2024-09-10', operator: '王大爷' },
      { step: '炮制', location: '安国药材市场', time: '2024-09-20', operator: '刘药师' },
      { step: '入库', location: '香韵阁库房', time: '2024-10-01', operator: '李掌柜' }
    ]
  },
  {
    id: '11',
    name: '柏子',
    category: '木本香料',
    origin: '山东泰山',
    stock: 200,
    unit: 'g',
    minStock: 80,
    description: '泰山侧柏籽，清香怡人，道家常用，有养心安神之效。',
    quality: '一级',
    harvestTime: '2024-10',
    imageUrl: 'https://picsum.photos/id/127/300/300',
    traceability: [
      { step: '采摘', location: '泰山后石坞', time: '2024-10-05', operator: '泰山道人' },
      { step: '蒸晒', location: '山麓道观', time: '2024-10-15', operator: '清玄道长' },
      { step: '入库', location: '香韵阁库房', time: '2024-10-25', operator: '李掌柜' }
    ]
  },
  {
    id: '14',
    name: '艾草',
    category: '草本香料',
    origin: '湖北蕲春',
    stock: 500,
    unit: 'g',
    minStock: 200,
    description: '蕲春蕲艾，香气浓郁，通经活络，驱蚊避秽。',
    quality: '特级',
    harvestTime: '2024-06',
    imageUrl: 'https://picsum.photos/id/128/300/300',
    traceability: [
      { step: '收割', location: '蕲春艾草基地', time: '2024-06-05', operator: '陈艾农' },
      { step: '晒干', location: '蕲春加工厂', time: '2024-06-12', operator: '陈艾农' },
      { step: '入库', location: '香韵阁库房', time: '2024-06-20', operator: '李掌柜' }
    ]
  }
];

export const materialCategories = [
  { id: 'all', name: '全部', count: 10 },
  { id: 'main', name: '香料主材', count: 2 },
  { id: 'resin', name: '树脂香料', count: 2 },
  { id: 'flower', name: '花香原料', count: 2 },
  { id: 'herb', name: '草本香料', count: 2 },
  { id: 'medicine', name: '药用辅料', count: 1 },
  { id: 'wood', name: '木本香料', count: 1 }
];
