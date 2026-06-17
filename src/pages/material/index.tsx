import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { materialList, materialCategories } from '@/data/materials';
import StatusBadge from '@/components/StatusBadge';

const MaterialStockPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchKeyword, setSearchKeyword] = useState('');

  const categoryMap: Record<string, string> = {
    main: '香料主材',
    resin: '树脂香料',
    flower: '花香原料',
    herb: '草本香料',
    medicine: '药用辅料',
    wood: '木本香料'
  };

  const filteredMaterials = useMemo(() => {
    let list = [...materialList];

    if (activeCategory !== 'all') {
      list = list.filter((item) => item.category === categoryMap[activeCategory]);
    }

    if (searchKeyword.trim()) {
      list = list.filter((item) =>
        item.name.includes(searchKeyword) ||
        item.origin.includes(searchKeyword)
      );
    }

    return list;
  }, [activeCategory, searchKeyword]);

  const stats = useMemo(() => {
    const lowStockCount = materialList.filter((m) => m.stock <= m.minStock).length;
    const totalValue = materialList.reduce((sum, m) => sum + m.stock, 0);
    return {
      total: materialList.length,
      totalValue: Math.round(totalValue),
      lowStock: lowStockCount
    };
  }, []);

  const isLowStock = (stock: number, minStock: number) => {
    return stock <= minStock;
  };

  const handleMaterialClick = (id: string) => {
    console.log('[Material] 点击原料:', id);
    Taro.showToast({ title: '原料详情开发中', icon: 'none' });
  };

  const handleTraceability = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    console.log('[Material] 查看溯源:', id);
    Taro.navigateTo({ url: `/pages/traceability/index?id=${id}` });
  };

  return (
    <View className={styles.page}>
      {/* 顶部区域 */}
      <View className={styles.header}>
        <Text className={styles.pageTitle}>原料库存</Text>
        <Text className={styles.pageSub}>香材管理 · 产地溯源</Text>

        <View className={styles.searchBar}>
          <Text className={styles.searchIcon}>🔍</Text>
          <Input
            className={styles.searchInput}
            placeholder="搜索原料名称、产地..."
            value={searchKeyword}
            onInput={(e) => setSearchKeyword(e.detail.value)}
          />
        </View>
      </View>

      {/* 统计概览 */}
      <View className={styles.statsSection}>
        <View className={styles.statsRow}>
          <View className={styles.statsCard}>
            <Text className={styles.num}>{stats.total}</Text>
            <Text className={styles.label}>原料种类</Text>
          </View>
          <View className={styles.statsCard}>
            <Text className={styles.num}>{stats.totalValue}</Text>
            <Text className={styles.label}>库存总量(g)</Text>
          </View>
          <View className={classnames(styles.statsCard, styles.warning)}>
            <Text className={styles.num}>{stats.lowStock}</Text>
            <Text className={styles.label}>库存预警</Text>
          </View>
        </View>
      </View>

      {/* 分类标签 */}
      <ScrollView
        className={styles.categoryScroll}
        scrollX
        showsHorizontalScrollIndicator={false}
      >
        {materialCategories.map((cat) => (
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

      {/* 原料列表 */}
      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>
            全部原料
            <Text style={{ fontSize: 24, color: '#86909C', fontWeight: 'normal', marginLeft: 8 }}>
              ({filteredMaterials.length})
            </Text>
          </Text>
        </View>
      </View>

      <View className={styles.materialList}>
        {filteredMaterials.length > 0 ? (
          filteredMaterials.map((material) => (
            <View
              key={material.id}
              className={classnames(
                styles.materialCard,
                isLowStock(material.stock, material.minStock) && styles.lowStock
              )}
              onClick={() => handleMaterialClick(material.id)}
            >
              <View className={styles.materialImage}>
                <Image
                  className={styles.img}
                  src={material.imageUrl}
                  mode="aspectFill"
                  onError={(e) => console.error('[Material] 图片加载失败:', e)}
                />
              </View>
              <View className={styles.materialInfo}>
                <View className={styles.materialHeader}>
                  <Text className={styles.name}>{material.name}</Text>
                  {isLowStock(material.stock, material.minStock) && (
                    <StatusBadge text="库存不足" type="warning" size="sm" />
                  )}
                </View>

                <View className={styles.materialMeta}>
                  <View className={styles.metaItem}>
                    <Text className={styles.icon}>📍</Text>
                    <Text>{material.origin}</Text>
                  </View>
                  <View className={styles.qualityTag}>
                    <Text className={styles.text}>{material.quality}</Text>
                  </View>
                </View>

                <View className={styles.originInfo}>
                  <Text className={styles.label}>采收期：</Text>
                  <Text className={styles.value}>{material.harvestTime}</Text>
                </View>

                <View className={styles.stockInfo}>
                  <View className={styles.stockAmount}>
                    <Text className={styles.label}>库存</Text>
                    <Text
                      className={classnames(
                        styles.num,
                        isLowStock(material.stock, material.minStock) && styles.warning
                      )}
                    >
                      {material.stock}
                    </Text>
                    <Text className={styles.unit}>{material.unit}</Text>
                  </View>
                  <View
                    className={styles.originInfo}
                    onClick={(e) => handleTraceability(e, material.id)}
                  >
                    <Text className={styles.traceLink}>查看溯源 →</Text>
                  </View>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View className={styles.empty}>
            <Text className={styles.icon}>🌿</Text>
            <Text className={styles.text}>暂无相关原料</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default MaterialStockPage;
