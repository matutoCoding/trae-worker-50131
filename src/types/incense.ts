// 香方类型
export interface Recipe {
  id: string;
  name: string;
  category: string;
  description: string;
  ingredients: RecipeIngredient[];
  efficacy: string[];
  method: string;
  agingDays: number;
  difficulty: 'easy' | 'medium' | 'hard';
  createTime: string;
  imageUrl: string;
}

export interface RecipeIngredient {
  materialId: string;
  materialName: string;
  weight: number;
  unit: string;
}

// 原料类型
export interface Material {
  id: string;
  name: string;
  category: string;
  origin: string;
  stock: number;
  unit: string;
  minStock: number;
  description: string;
  quality: string;
  harvestTime: string;
  imageUrl: string;
  traceability: TraceabilityInfo[];
}

export interface TraceabilityInfo {
  step: string;
  location: string;
  time: string;
  operator: string;
}

// 配香记录类型
export interface BlendingRecord {
  id: string;
  recipeId: string;
  recipeName: string;
  batchNo: string;
  operator: string;
  startTime: string;
  endTime: string;
  status: 'preparing' | 'blending' | 'aging' | 'completed';
  ingredients: BlendingIngredient[];
  processSteps: ProcessStep[];
  outputWeight: number;
  outputUnit: string;
  notes: string;
}

export interface BlendingIngredient {
  materialId: string;
  materialName: string;
  weight: number;
  unit: string;
  actualWeight: number;
}

export interface ProcessStep {
  step: string;
  description: string;
  duration: string;
  completed: boolean;
  completeTime?: string;
}

// 窖藏类型
export interface CellarItem {
  id: string;
  name: string;
  type: string;
  batchNo: string;
  weight: number;
  unit: string;
  cellarDate: string;
  expectedAgingDays: number;
  agingDays: number;
  status: 'aging' | 'matured' | 'removed';
  location: string;
  temperature: string;
  humidity: string;
  notes: string;
  imageUrl: string;
}

// 定制订单类型
export interface CustomOrder {
  id: string;
  orderNo: string;
  customerName: string;
  customerPhone: string;
  incenseType: string;
  quantity: number;
  unit: string;
  requirements: string;
  status: 'pending' | 'confirmed' | 'making' | 'aging' | 'completed' | 'cancelled';
  createTime: string;
  expectDate: string;
  price: number;
  paidAmount: number;
  notes: string;
}

// 客户类型
export interface Customer {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  preferenceTags: string[];
  favoriteRecipes: string[];
  customRecipes: CustomerRecipe[];
  totalOrders: number;
  createTime: string;
  notes: string;
}

export interface CustomerRecipe {
  id: string;
  name: string;
  description: string;
  createTime: string;
}

// 销售记录类型
export interface SaleRecord {
  id: string;
  orderNo: string;
  productName: string;
  productCategory: string;
  customerName: string;
  quantity: number;
  unit: string;
  amount: number;
  payMethod: string;
  saleTime: string;
  operator: string;
  notes: string;
}

// 香品试香记录类型
export interface TrialRecord {
  id: string;
  trialPerson: string;
  recipeId: string;
  recipeName: string;
  rating: number;
  feedback: string;
  aromaNotes: string[];
  trialTime: string;
  operator: string;
}

// 统计数据类型
export interface StatsData {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
}
