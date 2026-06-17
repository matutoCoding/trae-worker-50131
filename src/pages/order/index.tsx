import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { orderList } from '@/data/orders';
import StatusBadge from '@/components/StatusBadge';
import dayjs from 'dayjs';

type StatusType = 'all' | 'pending' | 'confirmed' | 'making' | 'aging' | 'completed';

const OrderPage: React.FC = () => {
  const [activeStatus, setActiveStatus] = useState<StatusType>('all');

  const statusTabs = [
    { id: 'all', name: '全部', count: orderList.length },
    { id: 'pending', name: '待确认', count: orderList.filter((o) => o.status === 'pending').length },
    { id: 'confirmed', name: '已确认', count: orderList.filter((o) => o.status === 'confirmed').length },
    { id: 'making', name: '制作中', count: orderList.filter((o) => o.status === 'making').length },
    { id: 'aging', name: '陈化中', count: orderList.filter((o) => o.status === 'aging').length },
    { id: 'completed', name: '已完成', count: orderList.filter((o) => o.status === 'completed').length }
  ];

  const filteredOrders = useMemo(() => {
    if (activeStatus === 'all') {
      return orderList;
    }
    return orderList.filter((o) => o.status === activeStatus);
  }, [activeStatus]);

  const getStatusText = (status: string) => {
    const map: Record<string, string> = {
      pending: '待确认',
      confirmed: '已确认',
      making: '制作中',
      aging: '陈化中',
      completed: '已完成',
      cancelled: '已取消'
    };
    return map[status] || status;
  };

  const getStatusType = (status: string): any => {
    const map: Record<string, string> = {
      pending: 'warning',
      confirmed: 'info',
      making: 'warning',
      aging: 'warning',
      completed: 'success',
      cancelled: 'error'
    };
    return map[status] || 'default';
  };

  const handleOrderClick = (id: string) => {
    console.log('[Order] 点击订单:', id);
    Taro.showToast({ title: '订单详情开发中', icon: 'none' });
  };

  const handleAction = (e: React.MouseEvent, action: string, id: string) => {
    e.stopPropagation();
    console.log('[Order] 操作:', action, id);
    Taro.showToast({ title: '功能开发中', icon: 'none' });
  };

  return (
    <View className={styles.page}>
      {/* 状态标签 */}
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

      {/* 订单列表 */}
      <View className={styles.orderList}>
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <View
              key={order.id}
              className={styles.orderCard}
              onClick={() => handleOrderClick(order.id)}
            >
              <View className={styles.orderHeader}>
                <View className={styles.orderInfo}>
                  <Text className={styles.orderNo}>订单号：{order.orderNo}</Text>
                  <Text className={styles.incenseType}>{order.incenseType}</Text>
                  <Text className={styles.customer}>
                    {order.quantity} {order.unit} · {order.customerName}
                  </Text>
                </View>
                <StatusBadge text={getStatusText(order.status)} type={getStatusType(order.status)} />
              </View>

              <View className={styles.orderBody}>
                <View className={styles.orderRow}>
                  <Text className={styles.label}>下单时间</Text>
                  <Text className={styles.value}>
                    {dayjs(order.createTime).format('YYYY-MM-DD HH:mm')}
                  </Text>
                </View>
                <View className={styles.orderRow}>
                  <Text className={styles.label}>预计交付</Text>
                  <Text className={styles.value}>{order.expectDate}</Text>
                </View>
                <View className={styles.orderRow}>
                  <Text className={styles.label}>联系电话</Text>
                  <Text className={styles.value}>{order.customerPhone}</Text>
                </View>

                {order.requirements && (
                  <View className={styles.requirements}>
                    <Text className={styles.label}>客户需求</Text>
                    <Text className={styles.content}>{order.requirements}</Text>
                  </View>
                )}
              </View>

              <View className={styles.orderFooter}>
                <View className={styles.priceInfo}>
                  <Text className={styles.label}>订单金额</Text>
                  <View className={styles.price}>
                    ¥{order.price}
                    {order.paidAmount > 0 && (
                      <Text className={styles.paid}>已付¥{order.paidAmount}</Text>
                    )}
                  </View>
                </View>

                <View className={styles.actionBtns}>
                  {order.status === 'pending' && (
                    <>
                      <View
                        className={`${styles.btn} ${styles.outline}`}
                        onClick={(e) => handleAction(e, 'cancel', order.id)}
                      >
                        <Text>取消</Text>
                      </View>
                      <View
                        className={`${styles.btn} ${styles.primary}`}
                        onClick={(e) => handleAction(e, 'confirm', order.id)}
                      >
                        <Text>确认</Text>
                      </View>
                    </>
                  )}
                  {order.status !== 'pending' && order.status !== 'completed' && order.status !== 'cancelled' && (
                    <View
                      className={`${styles.btn} ${styles.primary}`}
                      onClick={(e) => handleAction(e, 'detail', order.id)}
                    >
                      <Text>查看进度</Text>
                    </View>
                  )}
                  {order.status === 'completed' && (
                    <View
                      className={`${styles.btn} ${styles.outline}`}
                      onClick={(e) => handleAction(e, 'reorder', order.id)}
                    >
                      <Text>再次定制</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          ))
        ) : (
          <View className={styles.empty}>
            <Text className={styles.icon}>📋</Text>
            <Text className={styles.text}>暂无相关订单</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default OrderPage;
