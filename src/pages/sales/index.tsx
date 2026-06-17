import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { saleList } from '@/data/sales';
import StatusBadge from '@/components/StatusBadge';
import dayjs from 'dayjs';

type TabType = 'sales' | 'activity';

const SalesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('sales');

  const stats = useMemo(() => {
    const totalAmount = saleList.reduce((sum, s) => sum + s.amount, 0);
    const totalOrders = saleList.length;
    const avgOrderValue = totalOrders > 0 ? Math.round(totalAmount / totalOrders) : 0;
    return { totalAmount, totalOrders, avgOrderValue };
  }, []);

  const groupedSales = useMemo(() => {
    const groups: Record<string, typeof saleList> = {};
    saleList.forEach((sale) => {
      const date = dayjs(sale.saleTime).format('YYYY-MM-DD');
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(sale);
    });
    return Object.entries(groups).sort((a, b) => (a[0] < b[0] ? 1 : -1));
  }, []);

  const activities = [
    {
      id: '1',
      name: '冬至香会 · 围炉煮香',
      time: '2024-12-22 14:00 - 17:00',
      desc: '与香友共度冬至，品鉴三款珍藏老香',
      status: 'upcoming',
      icon: '🎉'
    },
    {
      id: '2',
      name: '香道入门体验课',
      time: '2024-12-28 10:00 - 12:00',
      desc: '零基础学香道，认识传统香材与香具',
      status: 'upcoming',
      icon: '📚'
    },
    {
      id: '3',
      name: '宋代文人香品鉴会',
      time: '2024-12-15 14:30 - 16:30',
      desc: '品鉴二苏旧局、雪中春信等宋代名香',
      status: 'completed',
      icon: '✨'
    }
  ];

  const getDayTotal = (sales: typeof saleList) => {
    return sales.reduce((sum, s) => sum + s.amount, 0);
  };

  const formatDateLabel = (dateStr: string) => {
    const date = dayjs(dateStr);
    const today = dayjs().format('YYYY-MM-DD');
    const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD');

    if (dateStr === today) return `今天 · ${date.format('MM月DD日')}`;
    if (dateStr === yesterday) return `昨天 · ${date.format('MM月DD日')}`;
    return date.format('MM月DD日 dddd');
  };

  const getActivityStatusType = (status: string) => {
    return status === 'upcoming' ? 'primary' : 'success';
  };

  const getActivityStatusText = (status: string) => {
    return status === 'upcoming' ? '即将开始' : '已结束';
  };

  const handleSaleClick = (id: string) => {
    console.log('[Sales] 点击销售记录:', id);
    Taro.showToast({ title: '销售详情开发中', icon: 'none' });
  };

  const handleActivityClick = (id: string) => {
    console.log('[Sales] 点击活动:', id);
    Taro.showToast({ title: '活动详情开发中', icon: 'none' });
  };

  const tabs = [
    { id: 'sales', name: '销售记录' },
    { id: 'activity', name: '香事活动' }
  ];

  return (
    <View className={styles.page}>
      {/* 顶部统计 */}
      <View className={styles.header}>
        <Text className={styles.headerTitle}>本月销售概览</Text>
        <View className={styles.statsGrid}>
          <View className={styles.statItem}>
            <Text className={styles.value}>¥{stats.totalAmount}</Text>
            <Text className={styles.label}>总销售额</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.value}>{stats.totalOrders}</Text>
            <Text className={styles.label}>订单数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.value}>¥{stats.avgOrderValue}</Text>
            <Text className={styles.label}>客单价</Text>
          </View>
        </View>
      </View>

      {/* Tab切换 */}
      <View className={styles.tabsBar}>
        {tabs.map((tab) => (
          <View
            key={tab.id}
            className={classnames(styles.tabItem, activeTab === tab.id && styles.active)}
            onClick={() => setActiveTab(tab.id as TabType)}
          >
            <Text className={styles.name}>{tab.name}</Text>
          </View>
        ))}
      </View>

      {/* 销售记录列表 */}
      {activeTab === 'sales' && (
        <ScrollView className={styles.salesList} scrollY>
          {groupedSales.length > 0 ? (
            groupedSales.map(([date, sales]) => (
              <View key={date} className={styles.dateSection}>
                <View className={styles.dateHeader}>
                  <Text className={styles.date}>{formatDateLabel(date)}</Text>
                  <Text className={styles.dayTotal}>¥{getDayTotal(sales)}</Text>
                </View>
                {sales.map((sale) => (
                  <View
                    key={sale.id}
                    className={styles.saleCard}
                    onClick={() => handleSaleClick(sale.id)}
                  >
                    <View className={styles.saleHeader}>
                      <View className={styles.saleInfo}>
                        <Text className={styles.orderNo}>订单号：{sale.orderNo}</Text>
                        <Text className={styles.productName}>{sale.productName}</Text>
                        <Text className={styles.customer}>
                          {sale.quantity} {sale.unit} · {sale.customerName}
                        </Text>
                      </View>
                      <View className={styles.amount}>
                        <Text className={styles.value}>¥{sale.amount}</Text>
                        <Text className={styles.payMethod}>{sale.payMethod}</Text>
                      </View>
                    </View>

                    <View className={styles.saleBody}>
                      <View className={styles.infoItem}>
                        <Text className={styles.label}>销售时间</Text>
                        <Text className={styles.value}>
                          {dayjs(sale.saleTime).format('HH:mm')}
                        </Text>
                      </View>
                      <View className={styles.infoItem}>
                        <Text className={styles.label}>操作人</Text>
                        <Text className={styles.value}>{sale.operator}</Text>
                      </View>
                    </View>

                    {sale.notes && (
                      <View className={styles.notes}>
                        <Text className={styles.notesText}>备注：{sale.notes}</Text>
                      </View>
                    )}

                    <View className={styles.saleFooter}>
                      <Text className={styles.operator}>收银台</Text>
                      <Text className={styles.actionBtn}>查看详情 →</Text>
                    </View>
                  </View>
                ))}
              </View>
            ))
          ) : (
            <View className={styles.empty}>
              <Text className={styles.icon}>💰</Text>
              <Text className={styles.text}>暂无销售记录</Text>
            </View>
          )}
        </ScrollView>
      )}

      {/* 香事活动列表 */}
      {activeTab === 'activity' && (
        <View className={styles.activitySection}>
          <View className={styles.sectionTitle}>
            <Text className={styles.title}>近期活动</Text>
            <Text className={styles.more}>全部活动</Text>
          </View>
          {activities.map((activity) => (
            <View
              key={activity.id}
              className={styles.activityCard}
              onClick={() => handleActivityClick(activity.id)}
            >
              <View className={styles.activityIcon}>
                <Text>{activity.icon}</Text>
              </View>
              <View className={styles.activityInfo}>
                <Text className={styles.activityName}>{activity.name}</Text>
                <Text className={styles.activityTime}>{activity.time}</Text>
                <Text className={styles.activityDesc}>{activity.desc}</Text>
              </View>
              <View className={styles.activityStatus}>
                <StatusBadge
                  text={getActivityStatusText(activity.status)}
                  type={getActivityStatusType(activity.status)}
                  size="sm"
                />
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export default SalesPage;
