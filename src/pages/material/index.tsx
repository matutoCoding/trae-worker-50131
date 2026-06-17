import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { materialList, materialCategories } from '@/data/materials';
import StatusBadge from '@/components/StatusBadge';
import dayjs from 'dayjs';

const MaterialStockPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);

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

    if (showLowStockOnly) {
      list = list.filter((item) => item.stock <= item.minStock);
    }

    return list.sort((a, b) => {
      const aLow = a.stock <= a.minStock ? 1 : 0;
      const bLow = b.stock <= b.minStock ? 1 : 0;
      return bLow - aLow;
    });
  }, [activeCategory, searchKeyword, showLowStockOnly]);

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
    setExpandedId(expandedId === id ? null : id);
  };

  const handleTraceability = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    console.log('[Material] 查看溯源:', id);
    Taro.navigateTo({ url: `/pages/traceability/index?id=${id}` });
  };

  const getStepIcon = (step: string) => {
    const icons: Record<string, string> = {
      '采香': '🌿',
      '采伐': '🪵',
      '采脂': '💧',
      '采摘': '🌸',
      '采挖': '⛏️',
      '收割': '🌾',
      '初加工': '⚙️',
      '炮制': '🔥',
      '筛选': '🔍',
      '加工': '🔧',
      '阴干': '☀️',
      '晒干': '☀️',
      '晾晒': '☀️',
      '蒸晒': '♨️',
      '入库': '📦'
    };
    return icons[step] || '📋';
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
          <View
            className={classnames(styles.statsCard, styles.warning)}
            onClick={() => setShowLowStockOnly(!showLowStockOnly)}
          >
            <Text className={styles.num}>{stats.lowStock}</Text>
            <Text className={styles.label}>库存预警</Text>
            {showLowStockOnly && (
              <View className={styles.filterActive}>仅看低库存</View>
            )}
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
          {showLowStockOnly && (
            <Text
              className={styles.clearFilter}
              onClick={() => setShowLowStockOnly(false)}
            >
              清除筛选
            </Text>
          )}
        </View>
      </View>

      <View className={styles.materialList}>
        {filteredMaterials.length > 0 ? (
          filteredMaterials.map((material) => (
            <View
              key={material.id}
              className={classnames(
                styles.materialCard,
                isLowStock(material.stock, material.minStock) && styles.lowStock,
                expandedId === material.id && styles.expanded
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
                {isLowStock(material.stock, material.minStock) && (
                  <View className={styles.lowStockBadge}>
                    <Text>库存不足</Text>
                  </View>
                )}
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
                  <View className={styles.stockActions}>
                    <Text
                      className={styles.traceLink}
                      onClick={(e) => handleTraceability(e, material.id)}
                    >
                      查看溯源 →
                    </Text>
                    <Text className={styles.expandIcon}>
                      {expandedId === material.id ? '▲' : '▼'}
                    </Text>
                  </View>
                </View>
              </View>

              {/* 展开的溯源摘要 */}
              {expandedId === material.id && (
                <View className={styles.traceSummary}>
                  <View className={styles.traceTitle}>
                    <Text className={styles.traceTitleText}>溯源摘要</Text>
                    <Text
                      className={styles.viewDetail}
                      onClick={(e) => handleTraceability(e, material.id)}
                    >
                      查看详情 →
                    </Text>
                  </View>
                  <View className={styles.traceSteps}>
                    {material.traceability.map((trace, index) => (
                      <View key={index} className={styles.traceStep}>
                        <View className={styles.stepDot} />
                        <View className={styles.stepContent}>
                          <View className={styles.stepHeader}>
                            <Text className={styles.stepIcon}>
                              {getStepIcon(trace.step)}
                            </Text>
                            <Text className={styles.stepName}>{trace.step}</Text>
                          </View>
                          <Text className={styles.stepTime}>
                            {dayjs(trace.time).format('MM-DD')}
                          </Text>
                          <Text className={styles.stepOperator}>
                            经手人：{trace.operator}
                          </Text>
                          <Text className={styles.stepLocation}>
                            📍 {trace.location}
                          </Text>
                        </View>
                        {index < material.traceability.length - 1 && (
                          <View className={styles.stepLine} />
                        )}
                      </View>
                    ))}
                  </View>
                </View>
              )}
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
