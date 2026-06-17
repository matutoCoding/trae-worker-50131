import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

type StatusType =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'aging'
  | 'matured'
  | 'pending'
  | 'making'
  | 'completed'
  | 'cancelled'
  | 'confirmed';

interface StatusBadgeProps {
  text: string;
  type?: StatusType;
  size?: 'sm' | 'md';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ text, type = 'default', size = 'md' }) => {
  return (
    <View className={classnames(styles.badge, styles[type], styles[size])}>
      <Text className={styles.text}>{text}</Text>
    </View>
  );
};

export default StatusBadge;
