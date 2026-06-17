import React, { useMemo } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { materialList } from '@/data/materials';
import dayjs from 'dayjs';

const TraceabilityPage: React.FC = () => {
  const router = useRouter();
  const materialId = router.params.id;

  const material = useMemo(() => {
    return materialList.find((m) => m.id === materialId);
  }, [materialId]);

  if (!material) {
    return (
      <View className={styles.page}>
        <View style={{ padding: 100, textAlign: 'center' }}>
          <Text>未找到原料信息</Text>
        </View>
      </View>
    );
  }

  const handleBack = () => {
    Taro.navigateBack();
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
      {/* 顶部信息 */}
      <View className={styles.header}>
        <View className={styles.materialInfo}>
          <View className={styles.materialImage}>
            <Image
              className={styles.img}
              src={material.imageUrl}
              mode="aspectFill"
            />
          </View>
          <View className={styles.materialDetail}>
            <Text className={styles.name}>{material.name}</Text>
            <Text className={styles.origin}>📍 {material.origin}</Text>
            <Text className={styles.quality}>{material.quality}</Text>
          </View>
        </View>

        <View className={styles.infoGrid}>
          <View className={styles.infoItem}>
            <Text className={styles.value}>{material.stock}</Text>
            <Text className={styles.label}>库存({material.unit})</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.value}>{material.harvestTime}</Text>
            <Text className={styles.label}>采收期</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.value}>{material.traceability.length}</Text>
            <Text className={styles.label}>溯源节点</Text>
          </View>
        </View>
      </View>

      {/* 溯源时间线 */}
      <View className={styles.timelineSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>📜</Text>
          <Text>溯源记录</Text>
        </View>

        <View className={styles.timeline}>
          {material.traceability.map((trace, index) => (
            <View key={index} className={styles.timelineItem}>
              <View className={styles.timelineDot} />
              <View className={styles.timelineContent}>
                <View className={styles.stepHeader}>
                  <Text className={styles.stepName}>
                    {getStepIcon(trace.step)} {trace.step}
                  </Text>
                  <Text className={styles.stepTime}>
                    {dayjs(trace.time).format('YYYY-MM-DD')}
                  </Text>
                </View>
                <View className={styles.stepDetail}>
                  <Text className={styles.label}>📍 地点</Text>
                  <Text className={styles.value}>{trace.location}</Text>
                </View>
                <View className={styles.stepDetail}>
                  <Text className={styles.label}>👤 经手人</Text>
                  <Text className={styles.value}>{trace.operator}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 原料描述 */}
      <View className={styles.timelineSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>📝</Text>
          <Text>原料说明</Text>
        </View>
        <View className={styles.description}>
          <Text className={styles.descText}>{material.description}</Text>
        </View>
      </View>

      {/* 详细信息 */}
      <View className={styles.harvestInfo}>
        <View className={styles.infoRow}>
          <Text className={styles.label}>原料分类</Text>
          <Text className={styles.value}>{material.category}</Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.label}>产地</Text>
          <Text className={styles.value}>{material.origin}</Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.label}>采收期</Text>
          <Text className={styles.value}>{material.harvestTime}</Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.label}>质量等级</Text>
          <Text className={styles.value}>{material.quality}</Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.label}>当前库存</Text>
          <Text className={styles.value}>
            {material.stock} {material.unit}
          </Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.label}>安全库存</Text>
          <Text className={styles.value}>
            {material.minStock} {material.unit}
          </Text>
        </View>
      </View>

      {/* 溯源二维码 */}
      <View className={styles.qrSection}>
        <View className={styles.qrCard}>
          <View className={styles.qrCode}>
            <Text>📱</Text>
          </View>
          <Text className={styles.qrText}>扫码验证真伪</Text>
        </View>
      </View>
      <Text
        style={{
          textAlign: 'center',
          fontSize: 24,
          color: '#86909C',
          marginTop: 16
        }}
        onClick={handleBack}
      >
        ← 返回原料列表
      </Text>
    </View>
  );
};

export default TraceabilityPage;
