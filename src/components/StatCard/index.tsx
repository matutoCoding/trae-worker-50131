import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  highlight?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  unit,
  trend,
  trendValue,
  highlight = false
}) => {
  return (
    <View className={classnames(styles.statCard, highlight && styles.highlight)}>
      <Text className={styles.label}>{label}</Text>
      <View className={styles.valueRow}>
        <Text className={styles.value}>{value}</Text>
        {unit && <Text className={styles.unit}>{unit}</Text>}
      </View>
      {trend && trendValue && (
        <View className={classnames(styles.trend, styles[`trend${trend.charAt(0).toUpperCase() + trend.slice(1)}`])}>
          <Text className={styles.trendIcon}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
          </Text>
          <Text className={styles.trendText}>{trendValue}</Text>
        </View>
      )}
    </View>
  );
};

export default StatCard;
