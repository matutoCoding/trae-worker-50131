import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { cellarList } from '@/data/cellars';
import StatusBadge from '@/components/StatusBadge';
import dayjs from 'dayjs';

type StatusType = 'all' | 'aging' | 'matured';

const CellarManagePage: React.FC = () => {
  const [activeStatus, setActiveStatus] = useState<StatusType>('all');

  const statusTabs = [
    { id: 'all', name: '全部', count: cellarList.length },
    { id: 'aging', name: '陈化中', count: cellarList.filter((c) => c.status === 'aging').length },
    { id: 'matured', name: '已成熟', count: cellarList.filter((c) => c.status === 'matured').length }
  ];

  const filteredList = useMemo(() => {
    if (activeStatus === 'all') {
      return cellarList;
    }
    return cellarList.filter((c) => c.status === activeStatus);
  }, [activeStatus]);

  const maturedCount = useMemo(() => {
    return cellarList.filter((c) => c.status === 'matured').length;
  }, []);

  const expiringSoon = useMemo(() => {
    return cellarList.filter((c) => {
      const remaining = c.expectedAgingDays - c.agingDays;
      return remaining <= 3 && remaining > 0 && c.status === 'aging';
    }).length;
  }, []);

  const getStatusText = (status: string) => {
    const map: Record<string, string> = {
      aging: '陈化中',
      matured: '已成熟',
      removed: '已出窖'
    };
    return map[status] || status;
  };

  const getStatusType = (status: string): any => {
    const map: Record<string, string> = {
      aging: 'warning',
      matured: 'success',
      removed: 'default'
    };
    return map[status] || 'default';
  };

  const calculateProgress = (agingDays: number, expectedDays: number) => {
    return Math.min(Math.round((agingDays / expectedDays) * 100), 100);
  };

  const isExpiringSoon = (agingDays: number, expectedDays: number, status: string) => {
    const remaining = expectedDays - agingDays;
    return remaining <= 3 && remaining > 0 && status === 'aging';
  };

  const handleItemClick = (id: string) => {
    console.log('[Cellar] 点击窖藏:', id);
    Taro.showToast({ title: '窖藏详情开发中', icon: 'none' });
  };

  const handleViewMatured = () => {
    setActiveStatus('matured');
    console.log('[Cellar] 查看已成熟香品');
  };

  return (
    <View className={styles.page}>
      {/* 顶部区域 */}
      <View className={styles.header}>
        <Text className={styles.pageTitle}>窖藏管理</Text>
        <Text className={styles.pageSub}>时光沉淀 · 岁月生香</Text>

        <View className={styles.envInfo}>
          <View className={styles.envItem}>
            <Text className={styles.icon}>🌡️</Text>
            <Text className={styles.value}>18°C</Text>
            <Text className={styles.label}>平均温度</Text>
          </View>
          <View className={styles.envItem}>
            <Text className={styles.icon}>💧</Text>
            <Text className={styles.value}>62%</Text>
            <Text className={styles.label}>平均湿度</Text>
          </View>
          <View className={styles.envItem}>
            <Text className={styles.icon}>📦</Text>
            <Text className={styles.value}>{cellarList.length}</Text>
            <Text className={styles.label}>窖藏品数</Text>
          </View>
        </View>
      </View>

      {/* 到期提醒 */}
      {expiringSoon > 0 && (
        <View className={styles.noticeBanner} onClick={handleViewMatured}>
          <Text className={styles.icon}>⏰</Text>
          <View className={styles.content}>
            <Text className={styles.title}>陈化到期提醒</Text>
            <Text className={styles.desc}>
              有 {expiringSoon} 款香品即将成熟，请注意品鉴
            </Text>
          </View>
          <Text className={styles.action}>查看 →</Text>
        </View>
      )}

      {/* 已成熟提示 */}
      {maturedCount > 0 && expiringSoon === 0 && (
        <View className={styles.noticeBanner} onClick={handleViewMatured}>
          <Text className={styles.icon}>✨</Text>
          <View className={styles.content}>
            <Text className={styles.title} style={{ color: '#2E8B57' }}>
              {maturedCount} 款香品已成熟
            </Text>
            <Text className={styles.desc} style={{ color: '#4CAF50' }}>
              陈化完成，可出窖品鉴
            </Text>
          </View>
          <Text className={styles.action}>查看 →</Text>
        </View>
      )}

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

      {/* 窖藏列表 */}
      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>窖藏香品</Text>
        </View>
      </View>

      <View className={styles.cellarList}>
        {filteredList.length > 0 ? (
          filteredList.map((item) => (
            <View
              key={item.id}
              className={classnames(
                styles.cellarCard,
                item.status === 'matured' && styles.matured,
                isExpiringSoon(item.agingDays, item.expectedAgingDays, item.status) && styles.expiring
              )}
              onClick={() => handleItemClick(item.id)}
            >
              <View className={styles.cardImage}>
                <Image
                  className={styles.img}
                  src={item.imageUrl}
                  mode="aspectFill"
                  onError={(e) => console.error('[Cellar] 图片加载失败:', e)}
                />
                <View className={styles.overlay} />
                <View className={styles.statusBadge}>
                  <StatusBadge text={getStatusText(item.status)} type={getStatusType(item.status)} />
                </View>
                <View className={styles.location}>
                  <Text className={styles.icon}>📍</Text>
                  <Text>{item.location}</Text>
                </View>
              </View>

              <View className={styles.cardContent}>
                <View className={styles.cardHeader}>
                  <View>
                    <Text className={styles.name}>{item.name}</Text>
                    <Text className={styles.batchNo}>批次：{item.batchNo}</Text>
                  </View>
                </View>

                <View className={styles.agingInfo}>
                  <View className={styles.agingDays}>
                    <Text className={styles.num}>{item.agingDays}</Text>
                    <Text className={styles.unit}>天</Text>
                    <Text className={styles.label}>已陈化</Text>
                  </View>

                  <View className={styles.agingProgress}>
                    <View className={styles.progressHeader}>
                      <Text className={styles.label}>陈化进度</Text>
                      <Text className={styles.percent}>
                        {calculateProgress(item.agingDays, item.expectedAgingDays)}%
                      </Text>
                    </View>
                    <View className={styles.progressBar}>
                      <View
                        className={classnames(
                          styles.fill,
                          item.status === 'matured' && styles.matured
                        )}
                        style={{
                          width: `${calculateProgress(item.agingDays, item.expectedAgingDays)}%`
                        }}
                      />
                    </View>
                  </View>
                </View>

                <View className={styles.cardFooter}>
                  <View className={styles.footerItem}>
                    <Text className={styles.icon}>📅</Text>
                    <Text className={styles.text}>
                      入窖：{dayjs(item.cellarDate).format('MM-DD')}
                    </Text>
                  </View>
                  <View className={styles.weightInfo}>
                    {item.weight}
                    {item.unit}
                  </View>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View className={styles.empty}>
            <Text className={styles.icon}>🏺</Text>
            <Text className={styles.text}>暂无窖藏香品</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default CellarManagePage;
