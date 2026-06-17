import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { blendingRecordList } from '@/data/blendingRecords';
import StatusBadge from '@/components/StatusBadge';
import dayjs from 'dayjs';

type StatusType = 'all' | 'preparing' | 'blending' | 'aging' | 'completed';

const BlendingRecordPage: React.FC = () => {
  const [activeStatus, setActiveStatus] = useState<StatusType>('all');

  const statusTabs = [
    { id: 'all', name: '全部', count: blendingRecordList.length },
    { id: 'blending', name: '制作中', count: blendingRecordList.filter((r) => r.status === 'blending').length },
    { id: 'aging', name: '陈化中', count: blendingRecordList.filter((r) => r.status === 'aging').length },
    { id: 'completed', name: '已完成', count: blendingRecordList.filter((r) => r.status === 'completed').length }
  ];

  const filteredRecords = useMemo(() => {
    if (activeStatus === 'all') {
      return blendingRecordList;
    }
    return blendingRecordList.filter((r) => r.status === activeStatus);
  }, [activeStatus]);

  const stats = useMemo(() => {
    const todayCount = blendingRecordList.filter((r) =>
      dayjs(r.startTime).isSame(dayjs(), 'day')
    ).length;
    const inProgress = blendingRecordList.filter(
      (r) => r.status === 'blending' || r.status === 'preparing'
    ).length;
    const completed = blendingRecordList.filter((r) => r.status === 'completed').length;
    return { today: todayCount, inProgress, completed };
  }, []);

  const getStatusText = (status: string) => {
    const map: Record<string, string> = {
      preparing: '准备中',
      blending: '制作中',
      aging: '陈化中',
      completed: '已完成'
    };
    return map[status] || status;
  };

  const getStatusType = (status: string): any => {
    const map: Record<string, string> = {
      preparing: 'warning',
      blending: 'warning',
      aging: 'warning',
      completed: 'success'
    };
    return map[status] || 'default';
  };

  const calculateProgress = (steps: any[]) => {
    if (!steps || steps.length === 0) return 0;
    const completed = steps.filter((s) => s.completed).length;
    return Math.round((completed / steps.length) * 100);
  };

  const handleRecordClick = (id: string) => {
    console.log('[Blending] 点击配香记录:', id);
    Taro.showToast({ title: '配香详情开发中', icon: 'none' });
  };

  const handleAddBlending = () => {
    console.log('[Blending] 新增配香');
    Taro.showToast({ title: '新增配香开发中', icon: 'none' });
  };

  return (
    <View className={styles.page}>
      {/* 顶部区域 */}
      <View className={styles.header}>
        <Text className={styles.pageTitle}>配香记录</Text>
        <Text className={styles.pageSub}>炮制工艺 · 匠心传承</Text>

        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.num}>{stats.today}</Text>
            <Text className={styles.label}>今日配香</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.num}>{stats.inProgress}</Text>
            <Text className={styles.label}>进行中</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.num}>{stats.completed}</Text>
            <Text className={styles.label}>已完成</Text>
          </View>
        </View>
      </View>

      {/* 状态筛选 */}
      <ScrollView
        className={styles.statusTabs}
        scrollX
        showsHorizontalScrollIndicator={false}
      >
        {statusTabs.map((tab) => (
          <View
            key={tab.id}
            className={classnames(styles.tabItem, activeStatus === tab.id && styles.active)}
            onClick={() => setActiveStatus(tab.id as StatusType)}
          >
            <Text className={styles.name}>{tab.name}</Text>
            <Text className={styles.count}>{tab.count}</Text>
          </View>
        ))}
      </ScrollView>

      {/* 记录列表 */}
      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>配香批次</Text>
        </View>
      </View>

      <View className={styles.recordList}>
        {filteredRecords.length > 0 ? (
          filteredRecords.map((record) => (
            <View
              key={record.id}
              className={styles.recordCard}
              onClick={() => handleRecordClick(record.id)}
            >
              <View className={styles.recordHeader}>
                <View className={styles.recordTitle}>
                  <Text className={styles.name}>{record.recipeName}</Text>
                  <Text className={styles.batchNo}>批次号：{record.batchNo}</Text>
                </View>
                <StatusBadge text={getStatusText(record.status)} type={getStatusType(record.status)} />
              </View>

              <View className={styles.recordMeta}>
                <View className={styles.metaItem}>
                  <Text className={styles.icon}>👤</Text>
                  <Text className={styles.value}>{record.operator}</Text>
                </View>
                <View className={styles.metaItem}>
                  <Text className={styles.icon}>📅</Text>
                  <Text className={styles.value}>{dayjs(record.startTime).format('MM-DD HH:mm')}</Text>
                </View>
              </View>

              <View className={styles.ingredientsPreview}>
                <Text className={styles.title}>用料</Text>
                <View className={styles.tags}>
                  {record.ingredients.slice(0, 4).map((ing, idx) => (
                    <Text key={idx} className={styles.tag}>
                      {ing.materialName} {ing.weight}{ing.unit}
                    </Text>
                  ))}
                  {record.ingredients.length > 4 && (
                    <Text className={styles.tag}>+{record.ingredients.length - 4}种</Text>
                  )}
                </View>
              </View>

              {record.processSteps && record.processSteps.length > 0 && (
                <View className={styles.progressSection}>
                  <View className={styles.progressHeader}>
                    <Text className={styles.label}>制作进度</Text>
                    <Text className={styles.percent}>{calculateProgress(record.processSteps)}%</Text>
                  </View>
                  <View className={styles.progressBar}>
                    <View
                      className={styles.fill}
                      style={{ width: `${calculateProgress(record.processSteps)}%` }}
                    />
                  </View>
                  <View className={styles.processSteps}>
                    {record.processSteps.map((step, idx) => (
                      <View
                        key={idx}
                        className={classnames(
                          styles.stepDot,
                          step.completed && styles.completed,
                          !step.completed && idx > 0 && record.processSteps[idx - 1].completed && styles.active
                        )}
                      />
                    ))}
                  </View>
                </View>
              )}

              <View className={styles.recordFooter}>
                <View className={styles.footerLeft}>
                  <View className={styles.avatar}>
                    <Text>{record.operator.charAt(0)}</Text>
                  </View>
                  <Text className={styles.operator}>{record.operator}</Text>
                </View>
                {record.outputWeight > 0 && (
                  <View className={styles.footerRight}>
                    <Text>产出：{record.outputWeight}{record.outputUnit}</Text>
                  </View>
                )}
              </View>
            </View>
          ))
        ) : (
          <View className={styles.empty}>
            <Text className={styles.icon}>🧪</Text>
            <Text className={styles.text}>暂无配香记录</Text>
          </View>
        )}
      </View>

      {/* 悬浮按钮 */}
      <View className={styles.fabButton} onClick={handleAddBlending}>
        <Text className={styles.icon}>+</Text>
      </View>
    </View>
  );
};

export default BlendingRecordPage;
