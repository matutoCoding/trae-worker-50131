import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CustomOrder, TrialRecord } from '@/types/incense';
import { orderList as initialOrderList } from '@/data/orders';
import dayjs from 'dayjs';

interface AppState {
  orders: CustomOrder[];
  trialRecords: TrialRecord[];

  updateOrderStatus: (orderId: string, status: CustomOrder['status']) => void;
  addOrder: (order: Omit<CustomOrder, 'id' | 'orderNo' | 'createTime'>) => void;
  addTrialRecord: (record: Omit<TrialRecord, 'id' | 'trialTime'>) => void;
}

const generateOrderNo = () => {
  const dateStr = dayjs().format('YYYYMMDD');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `X${dateStr}${random}`;
};

const initialTrialRecords: TrialRecord[] = [
  {
    id: '1',
    trialPerson: '李女士',
    recipeId: '1',
    recipeName: '沉水香',
    rating: 5,
    feedback: '香气醇厚，留香持久，非常适合静坐冥想时使用。',
    aromaNotes: ['沉香', '木香', '微甜'],
    trialTime: '2024-12-18 15:30',
    operator: '张香师'
  },
  {
    id: '2',
    trialPerson: '王先生',
    recipeId: '2',
    recipeName: '二苏旧局',
    rating: 4,
    feedback: '经典古方，层次丰富，合香技艺精湛。',
    aromaNotes: ['沉香', '檀香', '乳香'],
    trialTime: '2024-12-17 14:20',
    operator: '张香师'
  },
  {
    id: '3',
    trialPerson: '张女士',
    recipeId: '3',
    recipeName: '雪中春信',
    rating: 5,
    feedback: '梅花香韵清雅，如沐春风，是我最喜欢的一款。',
    aromaNotes: ['梅花', '檀香', '甘松'],
    trialTime: '2024-12-15 16:00',
    operator: '张香师'
  }
];

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      orders: initialOrderList,
      trialRecords: initialTrialRecords,

      updateOrderStatus: (orderId: string, status: CustomOrder['status']) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, status } : order
          )
        }));
      },

      addOrder: (orderData) => {
        const newOrder: CustomOrder = {
          ...orderData,
          id: Date.now().toString(),
          orderNo: generateOrderNo(),
          createTime: dayjs().format('YYYY-MM-DD HH:mm:ss')
        };
        set((state) => ({
          orders: [newOrder, ...state.orders]
        }));
      },

      addTrialRecord: (recordData) => {
        const newRecord: TrialRecord = {
          ...recordData,
          id: Date.now().toString(),
          trialTime: dayjs().format('YYYY-MM-DD HH:mm')
        };
        set((state) => ({
          trialRecords: [newRecord, ...state.trialRecords]
        }));
      }
    }),
    {
      name: 'incense-app-storage'
    }
  )
);
