import React, { useMemo } from 'react';
import { View, Text } from '@tarojs/components';
import Taro, { getCurrentInstance, useDidShow } from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
import dayjs from 'dayjs';

const OrderDetailPage: React.FC = () => {
  const { orders, updateOrderStatus } = useAppStore();
  const [orderId, setOrderId] = React.useState('');

  useDidShow(() => {
    try {
      const instance = getCurrentInstance();
      const id = instance?.router?.params?.id || '';
      if (id) setOrderId(id);
    } catch (e) {
      console.error('[OrderDetail] 获取参数失败:', e);
    }
  });

  const order = useMemo(() => {
    if (!orderId) return null;
    return orders.find((o) => o.id === orderId) || null;
  }, [orders, orderId]);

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

  const getStatusColor = (status: string) => {
    const map: Record<string, string> = {
      pending: '#E6A23C',
      confirmed: '#409EFF',
      making: '#E6A23C',
      aging: '#E6A23C',
      completed: '#67C23A',
      cancelled: '#F56C6C'
    };
    return map[status] || '#909399';
  };

  const handleConfirm = () => {
    if (!order) return;
    Taro.showModal({
      title: '确认订单',
      content: '确认接受该定制订单？',
      success: (res) => {
        if (res.confirm) {
          updateOrderStatus(order.id, 'confirmed');
          Taro.showToast({ title: '订单已确认', icon: 'success' });
        }
      }
    });
  };

  const handleCancel = () => {
    if (!order) return;
    Taro.showModal({
      title: '取消订单',
      content: '确定要取消该订单吗？',
      confirmColor: '#E53935',
      success: (res) => {
        if (res.confirm) {
          updateOrderStatus(order.id, 'cancelled');
          Taro.showToast({ title: '订单已取消', icon: 'none' });
        }
      }
    });
  };

  const handleBack = () => {
    Taro.navigateBack().catch(() => {
      Taro.switchTab({ url: '/pages/order/index' });
    });
  };

  if (!order) {
    return (
      <View className={styles.page}>
        <View className={styles.empty}>
          <Text className={styles.emptyIcon}>📋</Text>
          <Text className={styles.emptyTitle}>未找到订单</Text>
          <Text className={styles.emptyDesc}>该订单可能不存在或已被删除</Text>
          <View className={styles.backBtn} onClick={handleBack}>
            <Text>返回</Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.statusRow}>
          <Text className={styles.orderNo}>{order.orderNo}</Text>
          <View className={styles.statusBadge} style={{ background: getStatusColor(order.status) }}>
            <Text className={styles.statusText}>{getStatusText(order.status)}</Text>
          </View>
        </View>
        <Text className={styles.incenseType}>{order.incenseType}</Text>
        <Text className={styles.customer}>{order.customerName} · {order.customerPhone}</Text>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>📋</Text>
          <Text>订单信息</Text>
        </View>
        <View className={styles.detailCard}>
          <View className={styles.row}>
            <Text className={styles.label}>香品类型</Text>
            <Text className={styles.value}>{order.incenseType}</Text>
          </View>
          <View className={styles.row}>
            <Text className={styles.label}>数量</Text>
            <Text className={styles.value}>{order.quantity} {order.unit}</Text>
          </View>
          <View className={styles.row}>
            <Text className={styles.label}>下单时间</Text>
            <Text className={styles.value}>{dayjs(order.createTime).format('YYYY-MM-DD HH:mm')}</Text>
          </View>
          <View className={styles.row}>
            <Text className={styles.label}>预计交付</Text>
            <Text className={styles.value}>{order.expectDate}</Text>
          </View>
          <View className={styles.row}>
            <Text className={styles.label}>订单金额</Text>
            <Text className={styles.priceValue}>¥{order.price}</Text>
          </View>
          {order.paidAmount > 0 && (
            <View className={styles.row}>
              <Text className={styles.label}>已付金额</Text>
              <Text className={styles.paidValue}>¥{order.paidAmount}</Text>
            </View>
          )}
        </View>
      </View>

      {order.requirements && (
        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <Text className={styles.icon}>📝</Text>
            <Text>客户需求</Text>
          </View>
          <View className={styles.detailCard}>
            <Text className={styles.requirements}>{order.requirements}</Text>
          </View>
        </View>
      )}

      {order.notes && (
        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <Text className={styles.icon}>📌</Text>
            <Text>备注</Text>
          </View>
          <View className={styles.detailCard}>
            <Text className={styles.notesText}>{order.notes}</Text>
          </View>
        </View>
      )}

      {order.status === 'pending' && (
        <View className={styles.footer}>
          <View className={styles.cancelBtn} onClick={handleCancel}>
            <Text>取消订单</Text>
          </View>
          <View className={styles.confirmBtn} onClick={handleConfirm}>
            <Text>确认订单</Text>
          </View>
        </View>
      )}

      <View className={styles.backLink} onClick={handleBack}>
        <Text>← 返回</Text>
      </View>
    </View>
  );
};

export default OrderDetailPage;
