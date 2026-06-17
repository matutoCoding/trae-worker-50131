import { BlendingRecord } from '@/types/incense';

export const blendingRecordList: BlendingRecord[] = [
  {
    id: '1',
    recipeId: '2',
    recipeName: '二苏旧局',
    batchNo: 'PX202412001',
    operator: '张香师',
    startTime: '2024-12-01 09:00',
    endTime: '2024-12-01 16:30',
    status: 'aging',
    ingredients: [
      { materialId: '1', materialName: '沉香', weight: 15, unit: 'g', actualWeight: 15.2 },
      { materialId: '2', materialName: '檀香', weight: 10, unit: 'g', actualWeight: 10.1 },
      { materialId: '3', materialName: '乳香', weight: 5, unit: 'g', actualWeight: 5.0 },
      { materialId: '4', materialName: '安息香', weight: 3, unit: 'g', actualWeight: 3.0 }
    ],
    processSteps: [
      { step: '选材备料', description: '按配方精选香料，称量备用', duration: '30分钟', completed: true, completeTime: '2024-12-01 09:30' },
      { step: '研磨过筛', description: '诸香分别研磨，过120目筛', duration: '2小时', completed: true, completeTime: '2024-12-01 11:30' },
      { step: '混合匀香', description: '香粉充分混合，静置醒香', duration: '1小时', completed: true, completeTime: '2024-12-01 12:30' },
      { step: '和泥成形', description: '以白芨水和香，制成香饼', duration: '2小时', completed: true, completeTime: '2024-12-01 14:30' },
      { step: '阴干定型', description: '阴凉通风处阴干', duration: '2小时', completed: true, completeTime: '2024-12-01 16:30' },
      { step: '入窖陈化', description: '移入窖藏，静待陈化', duration: '30天', completed: false }
    ],
    outputWeight: 28,
    outputUnit: 'g',
    notes: '本次使用越南芽庄沉香，香气醇厚。陈化期30天，预计12月31日可出窖。'
  },
  {
    id: '2',
    recipeId: '4',
    recipeName: '安神助眠香',
    batchNo: 'PX202412002',
    operator: '李香师',
    startTime: '2024-12-05 10:00',
    endTime: '2024-12-05 18:00',
    status: 'completed',
    ingredients: [
      { materialId: '1', materialName: '沉香', weight: 8, unit: 'g', actualWeight: 8.1 },
      { materialId: '8', materialName: '酸枣仁', weight: 10, unit: 'g', actualWeight: 10.0 },
      { materialId: '9', materialName: '远志', weight: 5, unit: 'g', actualWeight: 5.0 },
      { materialId: '10', materialName: '合欢皮', weight: 7, unit: 'g', actualWeight: 7.2 }
    ],
    processSteps: [
      { step: '选材备料', description: '按配方精选香料药材，称量备用', duration: '20分钟', completed: true, completeTime: '2024-12-05 10:20' },
      { step: '研磨过筛', description: '诸药分别研磨，过100目筛', duration: '1.5小时', completed: true, completeTime: '2024-12-05 11:50' },
      { step: '混合匀香', description: '药粉充分混合均匀', duration: '30分钟', completed: true, completeTime: '2024-12-05 12:20' },
      { step: '蜂蜜调和', description: '炼蜜为丸，搓制成线香坯', duration: '3小时', completed: true, completeTime: '2024-12-05 15:20' },
      { step: '阴干定型', description: '阴凉处阴干24小时', duration: '2.5小时', completed: true, completeTime: '2024-12-05 17:50' },
      { step: '窖藏陈化', description: '窖藏7日后可用', duration: '7天', completed: true, completeTime: '2024-12-12 10:00' }
    ],
    outputWeight: 25,
    outputUnit: 'g',
    notes: '成品香气柔和，安神效果显著。已交付王先生定制。'
  },
  {
    id: '3',
    recipeId: '3',
    recipeName: '雪中春信',
    batchNo: 'PX202412003',
    operator: '张香师',
    startTime: '2024-12-10 08:30',
    endTime: '',
    status: 'blending',
    ingredients: [
      { materialId: '1', materialName: '沉香', weight: 10, unit: 'g', actualWeight: 10.0 },
      { materialId: '5', materialName: '白梅花', weight: 8, unit: 'g', actualWeight: 8.0 },
      { materialId: '6', materialName: '甘松', weight: 5, unit: 'g', actualWeight: 0 },
      { materialId: '7', materialName: '丁香', weight: 2, unit: 'g', actualWeight: 0 }
    ],
    processSteps: [
      { step: '选材备料', description: '按配方精选香料，称量备用', duration: '30分钟', completed: true, completeTime: '2024-12-10 09:00' },
      { step: '梅花炮制', description: '白梅花阴干研末，过细筛', duration: '1小时', completed: true, completeTime: '2024-12-10 10:00' },
      { step: '研磨诸香', description: '沉香、甘松、丁香分别研磨', duration: '2小时', completed: false },
      { step: '枣泥和香', description: '以枣泥调和诸香', duration: '2小时', completed: false },
      { step: '制丸阴干', description: '制成梧桐子大小香丸，阴干', duration: '3小时', completed: false },
      { step: '入窖陈化', description: '窖藏四十日', duration: '40天', completed: false }
    ],
    outputWeight: 0,
    outputUnit: 'g',
    notes: '古方炮制，工序繁复，预计5天完成所有制作工序。'
  },
  {
    id: '4',
    recipeId: '1',
    recipeName: '沉水香',
    batchNo: 'PX202411015',
    operator: '李香师',
    startTime: '2024-11-20 14:00',
    endTime: '2024-11-20 15:30',
    status: 'completed',
    ingredients: [
      { materialId: '1', materialName: '沉香', weight: 30, unit: 'g', actualWeight: 30.5 }
    ],
    processSteps: [
      { step: '选材', description: '精选沉水香片', duration: '30分钟', completed: true, completeTime: '2024-11-20 14:30' },
      { step: '切片', description: '刨制薄片，厚薄均匀', duration: '1小时', completed: true, completeTime: '2024-11-20 15:30' }
    ],
    outputWeight: 28,
    outputUnit: 'g',
    notes: '单方香，工艺简单，香气纯正。'
  },
  {
    id: '5',
    recipeId: '7',
    recipeName: '艾草驱蚊香',
    batchNo: 'PX202411020',
    operator: '王学徒',
    startTime: '2024-11-25 09:00',
    endTime: '2024-11-25 14:00',
    status: 'completed',
    ingredients: [
      { materialId: '14', materialName: '艾草', weight: 300, unit: 'g', actualWeight: 300 },
      { materialId: '15', materialName: '薄荷', weight: 80, unit: 'g', actualWeight: 80 }
    ],
    processSteps: [
      { step: '备料', description: '艾草薄荷切段晾干', duration: '1小时', completed: true, completeTime: '2024-11-25 10:00' },
      { step: '研磨', description: '混合研磨成粗粉', duration: '2小时', completed: true, completeTime: '2024-11-25 12:00' },
      { step: '制香', description: '制成线香', duration: '2小时', completed: true, completeTime: '2024-11-25 14:00' }
    ],
    outputWeight: 350,
    outputUnit: 'g',
    notes: '夏季驱蚊用，工艺简单，批量生产。'
  }
];
