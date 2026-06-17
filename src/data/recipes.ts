import { Recipe } from '@/types/incense';

export const recipeList: Recipe[] = [
  {
    id: '1',
    name: '沉水香',
    category: '单方香',
    description: '经典沉香，香韵醇厚，凝神静气，为香道之珍品。',
    ingredients: [
      { materialId: '1', materialName: '沉香', weight: 30, unit: 'g' }
    ],
    efficacy: ['安神助眠', '净化空气', '提升气场'],
    method: '取沉香薄片，置于香炉中，以炭火温烤，徐徐散香。',
    agingDays: 0,
    difficulty: 'easy',
    createTime: '2024-01-15',
    imageUrl: 'https://picsum.photos/id/106/400/300'
  },
  {
    id: '2',
    name: '二苏旧局',
    category: '古方合香',
    description: '宋代经典名方，苏轼兄弟所创，清雅幽远，为文人雅士所好。',
    ingredients: [
      { materialId: '1', materialName: '沉香', weight: 15, unit: 'g' },
      { materialId: '2', materialName: '檀香', weight: 10, unit: 'g' },
      { materialId: '3', materialName: '乳香', weight: 5, unit: 'g' },
      { materialId: '4', materialName: '安息香', weight: 3, unit: 'g' }
    ],
    efficacy: ['清心明目', '提神醒脑', '怡情养性'],
    method: '诸香研粉，以白芨水和之，制成香饼，窖藏月余后可用。',
    agingDays: 30,
    difficulty: 'medium',
    createTime: '2024-02-10',
    imageUrl: 'https://picsum.photos/id/107/400/300'
  },
  {
    id: '3',
    name: '雪中春信',
    category: '古方合香',
    description: '传说为苏东坡所创，梅花香韵，清冽雅致，如踏雪寻梅。',
    ingredients: [
      { materialId: '1', materialName: '沉香', weight: 10, unit: 'g' },
      { materialId: '5', materialName: '白梅花', weight: 8, unit: 'g' },
      { materialId: '6', materialName: '甘松', weight: 5, unit: 'g' },
      { materialId: '7', materialName: '丁香', weight: 2, unit: 'g' }
    ],
    efficacy: ['疏肝理气', '解郁安神', '清香醒神'],
    method: '梅花阴干，与诸香共研细末，以枣泥和为丸，窖藏四十日。',
    agingDays: 40,
    difficulty: 'hard',
    createTime: '2024-03-05',
    imageUrl: 'https://picsum.photos/id/108/400/300'
  },
  {
    id: '4',
    name: '安神助眠香',
    category: '功用香',
    description: '专为失眠人群调配，舒缓神经，帮助入眠，香气温和。',
    ingredients: [
      { materialId: '1', materialName: '沉香', weight: 8, unit: 'g' },
      { materialId: '8', materialName: '酸枣仁', weight: 10, unit: 'g' },
      { materialId: '9', materialName: '远志', weight: 5, unit: 'g' },
      { materialId: '10', materialName: '合欢皮', weight: 7, unit: 'g' }
    ],
    efficacy: ['安神助眠', '舒缓情绪', '养心安神'],
    method: '诸药研粉，以蜂蜜调和，制成线香，阴干后可用。',
    agingDays: 15,
    difficulty: 'easy',
    createTime: '2024-04-12',
    imageUrl: 'https://picsum.photos/id/109/400/300'
  },
  {
    id: '5',
    name: '柏子香',
    category: '单方香',
    description: '山野柏籽，清香宜人，古朴自然，为道家常用之香。',
    ingredients: [
      { materialId: '11', materialName: '柏子', weight: 25, unit: 'g' }
    ],
    efficacy: ['清心润肺', '驱虫避秽', '安神定志'],
    method: '柏子仁蒸熟晒干，研粉制香，或直接焚烧皆可。',
    agingDays: 7,
    difficulty: 'easy',
    createTime: '2024-05-20',
    imageUrl: 'https://picsum.photos/id/110/400/300'
  },
  {
    id: '6',
    name: '宣和内府香',
    category: '古方合香',
    description: '宋代宫廷名方，香气馥郁华贵，为皇家御用之香。',
    ingredients: [
      { materialId: '1', materialName: '沉香', weight: 20, unit: 'g' },
      { materialId: '2', materialName: '檀香', weight: 15, unit: 'g' },
      { materialId: '12', materialName: '龙脑', weight: 3, unit: 'g' },
      { materialId: '13', materialName: '麝香', weight: 1, unit: 'g' },
      { materialId: '7', materialName: '丁香', weight: 5, unit: 'g' }
    ],
    efficacy: ['提神醒脑', '净化空气', '尊贵典雅'],
    method: '诸香精研细磨，以苏合油调和，窖藏百日方得佳味。',
    agingDays: 100,
    difficulty: 'hard',
    createTime: '2024-06-18',
    imageUrl: 'https://picsum.photos/id/111/400/300'
  },
  {
    id: '7',
    name: '艾草驱蚊香',
    category: '功用香',
    description: '天然艾草，驱蚊避虫，夏季必备，清香怡人。',
    ingredients: [
      { materialId: '14', materialName: '艾草', weight: 30, unit: 'g' },
      { materialId: '15', materialName: '薄荷', weight: 8, unit: 'g' }
    ],
    efficacy: ['驱蚊避虫', '清热解暑', '清新空气'],
    method: '艾草薄荷晒干切段，或研粉制线香，点燃即可。',
    agingDays: 3,
    difficulty: 'easy',
    createTime: '2024-07-22',
    imageUrl: 'https://picsum.photos/id/112/400/300'
  },
  {
    id: '8',
    name: '檀香清心',
    category: '单方香',
    description: '老山檀香，醇厚温润，安神清心，为参禅打坐之良伴。',
    ingredients: [
      { materialId: '2', materialName: '檀香', weight: 20, unit: 'g' }
    ],
    efficacy: ['安神清心', '提升专注力', '净化心灵'],
    method: '檀香木块或粉末，置于香炉中熏燃，香气悠远绵长。',
    agingDays: 0,
    difficulty: 'easy',
    createTime: '2024-08-15',
    imageUrl: 'https://picsum.photos/id/113/400/300'
  }
];

export const recipeCategories = [
  { id: 'all', name: '全部', count: 8 },
  { id: 'single', name: '单方香', count: 3 },
  { id: 'ancient', name: '古方合香', count: 3 },
  { id: 'functional', name: '功用香', count: 2 }
];
