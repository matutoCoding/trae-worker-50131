import { Customer } from '@/types/incense';

export const customerList: Customer[] = [
  {
    id: '1',
    name: '王明德',
    phone: '138****5678',
    avatar: 'https://picsum.photos/id/64/200/200',
    preferenceTags: ['安神助眠', '温和香气', '药用香'],
    favoriteRecipes: ['安神助眠香', '沉水香'],
    customRecipes: [
      { id: 'c1', name: '王氏安睡香', description: '根据王先生体质定制的安神香方', createTime: '2024-03-15' }
    ],
    totalOrders: 12,
    createTime: '2023-06-10',
    notes: '老主顾，睡眠不好，对香气敏感。每次订安神香3-5盒。'
  },
  {
    id: '2',
    name: '李思远',
    phone: '139****1234',
    avatar: 'https://picsum.photos/id/91/200/200',
    preferenceTags: ['古方合香', '文人香', '收藏级'],
    favoriteRecipes: ['二苏旧局', '宣和内府香', '雪中春信'],
    customRecipes: [],
    totalOrders: 8,
    createTime: '2023-09-20',
    notes: '文人雅士，对香道颇有研究，喜欢宋代古方。'
  },
  {
    id: '3',
    name: '张雅婷',
    phone: '136****8899',
    avatar: 'https://picsum.photos/id/338/200/200',
    preferenceTags: ['花香型', '包装精美', '礼品香'],
    favoriteRecipes: ['雪中春信', '二苏旧局'],
    customRecipes: [
      { id: 'c2', name: '雅婷清韵', description: '以花香为主的清雅香方', createTime: '2024-08-10' }
    ],
    totalOrders: 6,
    createTime: '2024-02-14',
    notes: '年轻白领，喜欢清雅花香，常买来送朋友。'
  },
  {
    id: '4',
    name: '陈建国',
    phone: '137****5566',
    avatar: 'https://picsum.photos/id/177/200/200',
    preferenceTags: ['实用型', '批量订购', '性价比高'],
    favoriteRecipes: ['艾草驱蚊香', '柏子香'],
    customRecipes: [],
    totalOrders: 4,
    createTime: '2024-05-01',
    notes: '做生意的，夏天驱蚊需求量大。'
  },
  {
    id: '5',
    name: '刘梦琪',
    phone: '135****7788',
    avatar: 'https://picsum.photos/id/1027/200/200',
    preferenceTags: ['禅修', '檀香', '高品质'],
    favoriteRecipes: ['檀香清心', '沉水香'],
    customRecipes: [],
    totalOrders: 2,
    createTime: '2024-10-08',
    notes: '学佛参禅，只买单方香，对品质要求高。'
  }
];
