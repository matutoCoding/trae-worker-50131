import React, { useMemo } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
import { customerList } from '@/data/customers';
import { recipeList } from '@/data/recipes';
import dayjs from 'dayjs';

const CustomerDetailPage: React.FC = () => {
  const router = useRouter();
  const customerId = router.params.id;
  const { orders, trialRecords, sales } = useAppStore();

  const customer = useMemo(() => {
    return customerList.find((c) => c.id === customerId);
  }, [customerId]);

  const customerOrders = useMemo(() => {
    if (!customer) return [];
    return orders.filter((o) => o.customerName === customer.name);
  }, [orders, customer]);

  const customerTrials = useMemo(() => {
    if (!customer) return [];
    const trialPerson = customer.name.slice(0, 1) + (customer.name.length > 1 ? customer.name.slice(-1) : '');
    return trialRecords.filter((r) =>
      r.trialPerson.includes(trialPerson) || r.trialPerson === customer.name
    );
  }, [trialRecords, customer]);

  const customerSales = useMemo(() => {
    if (!customer) return [];
    return sales.filter((s) => s.customerName === customer.name);
  }, [sales, customer]);

  const stats = useMemo(() => {
    if (!customer) return { totalOrders: 0, totalSpent: 0, trialCount: 0 };
    const totalOrders = customerOrders.length + customerSales.length;
    const totalSpent = customerSales.reduce((sum, s) => sum + s.amount, 0) +
      customerOrders.reduce((sum, o) => sum + o.price, 0);
    return {
      totalOrders: customer?.totalOrders || totalOrders,
      totalSpent,
      trialCount: customerTrials.length
    };
  }, [customer, customerOrders, customerSales, customerTrials]);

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

  const handleBack = () => {
    Taro.navigateBack();
  };

  const handleOrderClick = (orderId: string, orderStatus: string) => {
    console.log('[CustomerDetail] 点击订单:', orderId, '状态:', orderStatus);
    Taro.navigateTo({
      url: `/pages/order-detail/index?id=${orderId}`
    });
  };

  const handleRecipeClick = (recipeName: string) => {
    const recipe = recipeList.find((r) => r.name === recipeName);
    if (recipe) {
      Taro.navigateTo({ url: `/pages/recipe-detail/index?id=${recipe.id}` });
    } else {
      Taro.showToast({ title: '香方详情开发中', icon: 'none' });
    }
  };

  const handleTrialClick = (recipeId: string) => {
    if (recipeId) {
      Taro.navigateTo({ url: `/pages/recipe-detail/index?id=${recipeId}` });
    }
  };

  if (!customer) {
    return (
      <View className={styles.page}>
        <View className={styles.emptyState}>
          <Text className={styles.icon}>👤</Text>
          <Text className={styles.text}>未找到客户信息</Text>
        </View>
        <Text className={styles.backBtn} onClick={handleBack}>← 返回客户列表</Text>
      </View>
    );
  }

  return (
    <View className={styles.page}>
      {/* 顶部信息 */}
      <View className={styles.header}>
        <View className={styles.customerInfo}>
          <View className={styles.avatar}>
            {customer.avatar ? (
              <Image className={styles.avatarImg} src={customer.avatar} mode="aspectFill" />
            ) : (
              <Text className={styles.avatarText}>{customer.name.charAt(0)}</Text>
            )}
          </View>
          <View className={styles.info}>
            <Text className={styles.name}>{customer.name}</Text>
            <Text className={styles.phone}>{customer.phone}</Text>
            <Text className={styles.createTime}>入册时间：{dayjs(customer.createTime).format('YYYY-MM-DD')}</Text>
          </View>
        </View>

        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.num}>{stats.totalOrders}</Text>
            <Text className={styles.label}>累计订单</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.num}>¥{stats.totalSpent}</Text>
            <Text className={styles.label}>消费总额</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.num}>{stats.trialCount}</Text>
            <Text className={styles.label}>试香次数</Text>
          </View>
        </View>
      </View>

      {/* 偏好标签 */}
      {customer.preferenceTags.length > 0 && (
        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <View className={styles.left}>
              <Text className={styles.icon}>🏷️</Text>
              <Text className={styles.title}>香气偏好</Text>
            </View>
          </View>
          <View className={styles.tags}>
            {customer.preferenceTags.map((tag, index) => (
              <Text key={index} className={styles.tag}>{tag}</Text>
            ))}
          </View>
        </View>
      )}

      {/* 常买香方 */}
      {customer.favoriteRecipes.length > 0 && (
        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <View className={styles.left}>
              <Text className={styles.icon}>❤️</Text>
              <Text className={styles.title}>常买香方</Text>
            </View>
            <Text className={styles.more}>共{customer.favoriteRecipes.length}款</Text>
          </View>
          <View className={styles.favoriteList}>
            {customer.favoriteRecipes.map((recipeName, index) => (
              <Text
                key={index}
                className={styles.favoriteItem}
                onClick={() => handleRecipeClick(recipeName)}
              >
                {recipeName}
              </Text>
            ))}
          </View>
        </View>
      )}

      {/* 专属香方 */}
      {customer.customRecipes.length > 0 && (
        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <View className={styles.left}>
              <Text className={styles.icon}>📜</Text>
              <Text className={styles.title}>专属定制香方</Text>
            </View>
          </View>
          <View className={styles.customRecipes}>
            {customer.customRecipes.map((recipe) => (
              <View key={recipe.id} className={styles.recipeItem}>
                <View className={styles.recipeInfo}>
                  <Text className={styles.recipeName}>{recipe.name}</Text>
                  <Text className={styles.recipeDesc}>{recipe.description}</Text>
                </View>
                <Text className={styles.recipeDate}>
                  {dayjs(recipe.createTime).format('MM-DD')}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* 定制订单 */}
      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <View className={styles.left}>
            <Text className={styles.icon}>📋</Text>
            <Text className={styles.title}>定制订单</Text>
          </View>
          <Text className={styles.more} onClick={() => Taro.switchTab({ url: '/pages/order/index' })}>
            全部 →
          </Text>
        </View>
        {customerOrders.length > 0 ? (
          <View className={styles.orderList}>
            {customerOrders.slice(0, 3).map((order) => (
              <View
                key={order.id}
                className={styles.orderItem}
                onClick={() => handleOrderClick(order.id, order.status)}
              >
                <View className={styles.orderHeader}>
                  <Text className={styles.orderNo}>订单号：{order.orderNo}</Text>
                  <Text className={styles.status}>{getStatusText(order.status)}</Text>
                </View>
                <View className={styles.orderInfo}>
                  <View className={styles.left}>
                    <Text className={styles.type}>{order.incenseType}</Text>
                    <Text className={styles.date}>
                      {dayjs(order.createTime).format('YYYY-MM-DD HH:mm')}
                    </Text>
                  </View>
                  <Text className={styles.price}>¥{order.price}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.icon}>📋</Text>
            <Text className={styles.text}>暂无定制订单</Text>
          </View>
        )}
      </View>

      {/* 试香反馈 */}
      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <View className={styles.left}>
            <Text className={styles.icon}>🌸</Text>
            <Text className={styles.title}>试香反馈</Text>
          </View>
          <Text className={styles.more} onClick={() => Taro.navigateTo({ url: '/pages/trial/index' })}>
            全部 →
          </Text>
        </View>
        {customerTrials.length > 0 ? (
          <View className={styles.trialList}>
            {customerTrials.slice(0, 3).map((trial) => (
              <View
                key={trial.id}
                className={styles.trialItem}
                onClick={() => handleTrialClick(trial.recipeId)}
              >
                <View className={styles.trialHeader}>
                  <Text className={styles.recipeName}>{trial.recipeName}</Text>
                  <Text className={styles.rating}>
                    {'★'.repeat(trial.rating)}{'☆'.repeat(5 - trial.rating)}
                  </Text>
                </View>
                {trial.aromaNotes.length > 0 && (
                  <View className={styles.aromaTags}>
                    {trial.aromaNotes.map((note, index) => (
                      <Text key={index} className={styles.aromaTag}>{note}</Text>
                    ))}
                  </View>
                )}
                <Text className={styles.feedback}>{trial.feedback}</Text>
                <Text className={styles.trialTime}>
                  {trial.trialTime} · {trial.operator}
                </Text>
              </View>
            ))}
          </View>
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.icon}>🌸</Text>
            <Text className={styles.text}>暂无试香记录</Text>
          </View>
        )}
      </View>

      {/* 客户备注 */}
      {customer.notes && (
        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <View className={styles.left}>
              <Text className={styles.icon}>📝</Text>
              <Text className={styles.title}>客户备注</Text>
            </View>
          </View>
          <View className={styles.notesSection}>
            <Text className={styles.notesText}>{customer.notes}</Text>
          </View>
        </View>
      )}

      <Text className={styles.backBtn} onClick={handleBack}>← 返回客户列表</Text>
    </View>
  );
};

export default CustomerDetailPage;
