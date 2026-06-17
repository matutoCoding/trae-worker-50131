import React, { useMemo } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
import { cellarList } from '@/data/cellars';
import { customerList } from '@/data/customers';
import dayjs from 'dayjs';

const WorkshopPage: React.FC = () => {
  const { orders, sales } = useAppStore();

  const todayOrders = useMemo(() =>
    orders.filter((o) => dayjs(o.createTime).isSame(dayjs(), 'day')).length
  , [orders]);

  const pendingOrders = useMemo(() =>
    orders.filter((o) => o.status === 'pending' || o.status === 'confirmed').length
  , [orders]);

  const maturedCellars = cellarList.filter((c) => c.status === 'matured').length;

  const todaySales = useMemo(() =>
    sales
      .filter((s) => dayjs(s.saleTime).isSame(dayjs(), 'day'))
      .reduce((sum, s) => sum + s.amount, 0)
  , [sales]);

  const monthSales = useMemo(() =>
    sales
      .filter((s) => dayjs(s.saleTime).isSame(dayjs(), 'month'))
      .reduce((sum, s) => sum + s.amount, 0)
  , [sales]);

  const menuItems = [
    { id: 'order', name: '定制订单', icon: '📋', color: 'order', path: '/pages/order/index' },
    { id: 'customer', name: '客户香谱', icon: '👥', color: 'customer', path: '/pages/customer/index' },
    { id: 'sales', name: '销售台账', icon: '💰', color: 'sales', path: '/pages/sales/index' },
    { id: 'activity', name: '香事活动', icon: '🎉', color: 'activity', path: '' },
    { id: 'trial', name: '香品试香', icon: '🌸', color: 'trial', path: '/pages/trial/index' },
    { id: 'report', name: '经营报表', icon: '📊', color: 'report', path: '' },
    { id: 'supplier', name: '供应商', icon: '🏭', color: 'supplier', path: '' },
    { id: 'setting', name: '设置', icon: '⚙️', color: 'setting', path: '' }
  ];

  const todoList = useMemo(() => [
    {
      id: '1',
      type: 'warning',
      icon: '⏰',
      title: `${pendingOrders} 个订单待处理`,
      desc: '请及时确认客户定制订单',
      action: '去处理',
      path: '/pages/order/index'
    },
    {
      id: '2',
      type: 'success',
      icon: '✨',
      title: `${maturedCellars} 款香品已成熟`,
      desc: '陈化完成，可出窖品鉴',
      action: '去查看',
      path: '/pages/cellar/index'
    },
    {
      id: '3',
      type: 'info',
      icon: '📝',
      title: '今日香事活动',
      desc: '下午 14:00 香道体验课',
      action: '详情',
      path: ''
    }
  ], [pendingOrders, maturedCellars]);

  const handleMenuClick = (item: any) => {
    console.log('[Workshop] 点击菜单:', item.id);
    if (item.path) {
      Taro.navigateTo({ url: item.path });
    } else {
      Taro.showToast({ title: `${item.name}开发中`, icon: 'none' });
    }
  };

  const handleTodoClick = (item: any) => {
    console.log('[Workshop] 点击待办:', item.id);
    if (item.path) {
      Taro.switchTab({ url: item.path }).catch(() => {
        Taro.navigateTo({ url: item.path });
      });
    }
  };

  const handleQuickAction = (type: string) => {
    console.log('[Workshop] 快捷操作:', type);
    Taro.showToast({ title: '功能开发中', icon: 'none' });
  };

  return (
    <View className={styles.page}>
      {/* 顶部用户信息 */}
      <View className={styles.header}>
        <View className={styles.userInfo}>
          <View className={styles.avatar}>🧑‍🍳</View>
          <View className={styles.userDetail}>
            <Text className={styles.name}>张香师</Text>
            <Text className={styles.role}>制香师 · 香韵阁</Text>
          </View>
        </View>

        <Text className={styles.welcomeText}>
          今天是制作好香的好日子 ☀️
        </Text>

        {/* 今日数据 */}
        <View className={styles.statsGrid}>
          <View className={styles.statItem}>
            <Text className={styles.num}>{todayOrders}</Text>
            <Text className={styles.label}>今日订单</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.num}>¥{todaySales}</Text>
            <Text className={styles.label}>今日销售</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.num}>{customerList.length}</Text>
            <Text className={styles.label}>客户数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.num}>¥{monthSales}</Text>
            <Text className={styles.label}>本月销售</Text>
          </View>
        </View>
      </View>

      {/* 快捷操作 */}
      <View className={styles.quickSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>快捷操作</Text>
        </View>
        <View className={styles.quickActions}>
          <View className={styles.quickBtn} onClick={() => handleQuickAction('add')}>
            <Text className={styles.icon}>➕</Text>
            <Text className={styles.text}>新增配香</Text>
          </View>
          <View className={styles.quickBtn} onClick={() => handleQuickAction('inbound')}>
            <Text className={styles.icon}>📦</Text>
            <Text className={styles.text}>原料入库</Text>
          </View>
          <View className={styles.quickBtn} onClick={() => handleQuickAction('sale')}>
            <Text className={styles.icon}>🧾</Text>
            <Text className={styles.text}>快速销售</Text>
          </View>
        </View>
      </View>

      {/* 功能菜单 */}
      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>业务管理</Text>
        </View>
        <View className={styles.menuGrid}>
          {menuItems.map((item) => (
            <View
              key={item.id}
              className={styles.menuItem}
              onClick={() => handleMenuClick(item)}
            >
              <View className={`${styles.menuIcon} ${styles[item.color]}`}>
                <Text>{item.icon}</Text>
              </View>
              <Text className={styles.menuName}>{item.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 待办事项 */}
      <View className={styles.todoSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>待办提醒</Text>
          <Text className={styles.more}>全部</Text>
        </View>
        <View className={styles.todoCard}>
          {todoList.map((item) => (
            <View
              key={item.id}
              className={styles.todoItem}
              onClick={() => handleTodoClick(item)}
            >
              <View className={`${styles.todoIcon} ${styles[item.type]}`}>
                <Text>{item.icon}</Text>
              </View>
              <View className={styles.todoContent}>
                <Text className={styles.title}>{item.title}</Text>
                <Text className={styles.desc}>{item.desc}</Text>
              </View>
              <Text className={styles.todoAction}>{item.action} →</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default WorkshopPage;
