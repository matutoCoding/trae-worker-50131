import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { customerList } from '@/data/customers';
import dayjs from 'dayjs';

const CustomerPage: React.FC = () => {
  const [searchText] = useState('');

  const stats = useMemo(() => {
    const totalCustomers = customerList.length;
    const totalOrders = customerList.reduce((sum, c) => sum + c.totalOrders, 0);
    const customRecipeCount = customerList.reduce((sum, c) => sum + c.customRecipes.length, 0);
    return { totalCustomers, totalOrders, customRecipeCount };
  }, []);

  const filteredCustomers = useMemo(() => {
    if (!searchText) return customerList;
    return customerList.filter(
      (c) =>
        c.name.includes(searchText) ||
        c.phone.includes(searchText) ||
        c.preferenceTags.some((tag) => tag.includes(searchText))
    );
  }, [searchText]);

  const handleSearch = () => {
    console.log('[Customer] 搜索');
    Taro.showToast({ title: '搜索功能开发中', icon: 'none' });
  };

  const handleCustomerClick = (id: string) => {
    console.log('[Customer] 点击客户:', id);
    Taro.navigateTo({ url: `/pages/customer-detail/index?id=${id}` });
  };

  const getInitial = (name: string) => {
    return name.charAt(0);
  };

  return (
    <View className={styles.page}>
      {/* 搜索栏 */}
      <View className={styles.searchBar}>
        <View className={styles.searchInput} onClick={handleSearch}>
          <Text className={styles.icon}>🔍</Text>
          <Text className={styles.placeholder}>搜索客户姓名、电话...</Text>
        </View>
      </View>

      {/* 统计概览 */}
      <View className={styles.statsBar}>
        <View className={styles.statItem}>
          <Text className={styles.value}>{stats.totalCustomers}</Text>
          <Text className={styles.label}>客户总数</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.value}>{stats.totalOrders}</Text>
          <Text className={styles.label}>累计订单</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.value}>{stats.customRecipeCount}</Text>
          <Text className={styles.label}>定制香方</Text>
        </View>
      </View>

      {/* 客户列表 */}
      <ScrollView className={styles.customerList} scrollY>
        {filteredCustomers.length > 0 ? (
          filteredCustomers.map((customer) => (
            <View
              key={customer.id}
              className={styles.customerCard}
              onClick={() => handleCustomerClick(customer.id)}
            >
              {/* 头部信息 */}
              <View className={styles.cardHeader}>
                <View className={styles.avatar}>
                  {customer.avatar ? (
                    <Image className={styles.avatarImg} src={customer.avatar} mode="aspectFill" />
                  ) : (
                    <Text className={styles.avatarText}>{getInitial(customer.name)}</Text>
                  )}
                </View>
                <View className={styles.customerInfo}>
                  <Text className={styles.name}>{customer.name}</Text>
                  <Text className={styles.phone}>{customer.phone}</Text>
                </View>
                <View className={styles.orderCount}>
                  <Text className={styles.num}>{customer.totalOrders}</Text>
                  <Text className={styles.label}>订单</Text>
                </View>
              </View>

              {/* 偏好标签 */}
              {customer.preferenceTags.length > 0 && (
                <View className={styles.preferenceTags}>
                  {customer.preferenceTags.map((tag, index) => (
                    <Text key={index} className={styles.tag}>
                      {tag}
                    </Text>
                  ))}
                </View>
              )}

              {/* 收藏香方 */}
              {customer.favoriteRecipes.length > 0 && (
                <View className={styles.favoritesSection}>
                  <View className={styles.sectionLabel}>
                    <Text className={styles.icon}>❤️</Text>
                    <Text>喜爱香方</Text>
                  </View>
                  <View className={styles.favoriteList}>
                    {customer.favoriteRecipes.map((recipe, index) => (
                      <Text key={index} className={styles.favoriteItem}>
                        {recipe}
                      </Text>
                    ))}
                  </View>
                </View>
              )}

              {/* 定制香方 */}
              {customer.customRecipes.length > 0 && (
                <View className={styles.customRecipes}>
                  <View className={styles.sectionLabel}>
                    <Text className={styles.icon}>📜</Text>
                    <Text>专属香谱</Text>
                  </View>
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
              )}

              {/* 底部信息 */}
              <View className={styles.cardFooter}>
                <Text className={styles.createTime}>
                  入册时间：{dayjs(customer.createTime).format('YYYY-MM-DD')}
                </Text>
                <Text className={styles.viewBtn}>查看香谱 →</Text>
              </View>
            </View>
          ))
        ) : (
          <View className={styles.empty}>
            <Text className={styles.icon}>👥</Text>
            <Text className={styles.text}>暂无匹配的客户</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default CustomerPage;
