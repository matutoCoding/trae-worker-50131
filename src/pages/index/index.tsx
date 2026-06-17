import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { recipeList, recipeCategories } from '@/data/recipes';
import StatusBadge from '@/components/StatusBadge';
import dayjs from 'dayjs';

const RecipeLibraryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchKeyword, setSearchKeyword] = useState('');

  const filteredRecipes = useMemo(() => {
    let list = [...recipeList];

    if (activeCategory !== 'all') {
      const categoryMap: Record<string, string> = {
        single: '单方香',
        ancient: '古方合香',
        functional: '功用香'
      };
      list = list.filter((item) => item.category === categoryMap[activeCategory]);
    }

    if (searchKeyword.trim()) {
      list = list.filter((item) =>
        item.name.includes(searchKeyword) ||
        item.description.includes(searchKeyword)
      );
    }

    return list;
  }, [activeCategory, searchKeyword]);

  const stats = useMemo(() => {
    return {
      total: recipeList.length,
      ancient: recipeList.filter((r) => r.category === '古方合香').length,
      easy: recipeList.filter((r) => r.difficulty === 'easy').length
    };
  }, []);

  const getDifficultyStars = (difficulty: string) => {
    const map: Record<string, number> = {
      easy: 1,
      medium: 2,
      hard: 3
    };
    return '★'.repeat(map[difficulty] || 1);
  };

  const getDifficultyText = (difficulty: string) => {
    const map: Record<string, string> = {
      easy: '简单',
      medium: '中等',
      hard: '复杂'
    };
    return map[difficulty] || '简单';
  };

  const handleRecipeClick = (id: string) => {
    console.log('[Recipes] 点击香方:', id);
    Taro.navigateTo({ url: `/pages/recipe-detail/index?id=${id}` });
  };

  const handleRefresh = () => {
    console.log('[Recipes] 下拉刷新');
    setTimeout(() => {
      Taro.stopPullDownRefresh();
    }, 1000);
  };

  const today = dayjs().format('MM月DD日');
  const weekDay = ['日', '一', '二', '三', '四', '五', '六'][dayjs().day()];

  return (
    <View className={styles.page}>
      {/* 顶部区域 */}
      <View className={styles.header}>
        <View className={styles.welcome}>
          <View className={styles.greeting}>
            <Text className={styles.hello}>香韵阁</Text>
            <Text className={styles.sub}>传统香道 · 古法炮制</Text>
          </View>
          <View className={styles.dayInfo}>
            <Text className={styles.date}>{today}</Text>
            <Text className={styles.lunar}>星期{weekDay}</Text>
          </View>
        </View>

        <View className={styles.searchBar}>
          <Text className={styles.searchIcon}>🔍</Text>
          <Input
            className={styles.searchInput}
            placeholder="搜索香方..."
            placeholderClass={styles.inputPlaceholder}
            value={searchKeyword}
            onInput={(e) => setSearchKeyword(e.detail.value)}
          />
        </View>
      </View>

      {/* 统计概览 */}
      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>香方概览</Text>
        </View>
        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.num}>{stats.total}</Text>
            <Text className={styles.label}>香方总数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.num}>{stats.ancient}</Text>
            <Text className={styles.label}>古方合香</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.num}>{stats.easy}</Text>
            <Text className={styles.label}>简易香方</Text>
          </View>
        </View>
      </View>

      {/* 分类标签 */}
      <ScrollView
        className={styles.categoryScroll}
        scrollX
        showsHorizontalScrollIndicator={false}
      >
        {recipeCategories.map((cat) => (
          <View
            key={cat.id}
            className={classnames(styles.categoryItem, activeCategory === cat.id && styles.active)}
            onClick={() => setActiveCategory(cat.id)}
          >
            <Text className={styles.name}>{cat.name}</Text>
            <Text className={styles.count}>{cat.count}</Text>
          </View>
        ))}
      </ScrollView>

      {/* 香方列表 */}
      <View className={styles.recipeList}>
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((recipe) => (
            <View
              key={recipe.id}
              className={styles.recipeCard}
              onClick={() => handleRecipeClick(recipe.id)}
            >
              <View className={styles.recipeImage}>
                <Image
                  className={styles.img}
                  src={recipe.imageUrl}
                  mode="aspectFill"
                  onError={(e) => console.error('[Recipes] 图片加载失败:', e)}
                />
              </View>
              <View className={styles.recipeInfo}>
                <View>
                  <View className={styles.recipeHeader}>
                    <Text className={styles.name}>{recipe.name}</Text>
                    <StatusBadge text={recipe.category} type="primary" size="sm" />
                  </View>
                  <Text className={styles.recipeDesc}>{recipe.description}</Text>
                </View>
                <View className={styles.recipeFooter}>
                  <View className={styles.difficulty}>
                    <Text className={styles.label}>难度</Text>
                    <Text className={styles.stars}>{getDifficultyStars(recipe.difficulty)}</Text>
                    <Text className={styles.label}>{getDifficultyText(recipe.difficulty)}</Text>
                  </View>
                  {recipe.agingDays > 0 && (
                    <View className={styles.agingDays}>
                      <Text>陈化 </Text>
                      <Text className={styles.num}>{recipe.agingDays}</Text>
                      <Text> 天</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          ))
        ) : (
          <View className={styles.empty}>
            <Text className={styles.icon}>🍂</Text>
            <Text className={styles.text}>暂无相关香方</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default RecipeLibraryPage;
