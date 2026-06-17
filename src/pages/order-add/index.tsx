import React, { useState, useMemo } from 'react';
import { View, Text, Input, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { useAppStore } from '@/store';
import { customerList } from '@/data/customers';
import dayjs from 'dayjs';

const incenseTypes = [
  '线香定制',
  '盘香定制',
  '香丸定制',
  '香饼定制',
  '香牌定制',
  '塔香定制',
  '香粉定制'
];

const OrderAddPage: React.FC = () => {
  const { addOrder } = useAppStore();

  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    incenseType: '',
    quantity: 1,
    unit: '份',
    requirements: '',
    price: 0,
    paidAmount: 0,
    expectDate: '',
    notes: ''
  });

  const estimatedPrice = useMemo(() => {
    const basePrice: Record<string, number> = {
      '线香定制': 168,
      '盘香定制': 128,
      '香丸定制': 198,
      '香饼定制': 158,
      '香牌定制': 268,
      '塔香定制': 88,
      '香粉定制': 138
    };
    return (basePrice[form.incenseType] || 100) * form.quantity;
  }, [form.incenseType, form.quantity]);

  const handleChange = (field: string, value: any) => {
    setForm((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleQuantityChange = (delta: number) => {
    const newQuantity = Math.max(1, Math.min(99, form.quantity + delta));
    handleChange('quantity', newQuantity);
  };

  const handleSelectCustomer = () => {
    const customerNames = customerList.map((c) => c.name);
    Taro.showActionSheet({
      itemList: customerNames,
      success: (res) => {
        if (res.tapIndex !== undefined) {
          const customer = customerList[res.tapIndex];
          handleChange('customerName', customer.name);
          handleChange('customerPhone', customer.phone);
        }
      }
    });
  };

  const handleSelectDate = () => {
    const minDate = dayjs().add(3, 'day').format('YYYY-MM-DD');
    const maxDate = dayjs().add(90, 'day').format('YYYY-MM-DD');

    Taro.showActionSheet({
      itemList: [
        dayjs().add(7, 'day').format('YYYY-MM-DD'),
        dayjs().add(14, 'day').format('YYYY-MM-DD'),
        dayjs().add(30, 'day').format('YYYY-MM-DD'),
        '自定义日期'
      ] as unknown as string[],
      success: (res) => {
        if (res.tapIndex !== undefined && res.tapIndex < 3) {
          const dates = [7, 14, 30];
          handleChange('expectDate', dayjs().add(dates[res.tapIndex], 'day').format('YYYY-MM-DD'));
        } else {
          Taro.showToast({ title: `请填写预计交付日期（${minDate} 至 ${maxDate}）`, icon: 'none' });
        }
      }
    });
  };

  const validate = () => {
    if (!form.customerName.trim()) {
      Taro.showToast({ title: '请填写客户姓名', icon: 'none' });
      return false;
    }
    if (!form.customerPhone.trim()) {
      Taro.showToast({ title: '请填写联系电话', icon: 'none' });
      return false;
    }
    if (!form.incenseType) {
      Taro.showToast({ title: '请选择香品类型', icon: 'none' });
      return false;
    }
    if (!form.expectDate) {
      Taro.showToast({ title: '请选择预计交付日期', icon: 'none' });
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    Taro.showModal({
      title: '确认提交',
      content: `确认提交该定制订单？\n${form.incenseType} x ${form.quantity}${form.unit}\n预计金额：¥${form.price || estimatedPrice}`,
      success: (res) => {
        if (res.confirm) {
          addOrder({
            customerName: form.customerName.trim(),
            customerPhone: form.customerPhone.trim(),
            incenseType: form.incenseType,
            quantity: form.quantity,
            unit: form.unit,
            requirements: form.requirements.trim(),
            status: 'pending',
            expectDate: form.expectDate,
            price: form.price || estimatedPrice,
            paidAmount: form.paidAmount,
            notes: form.notes.trim()
          });

          Taro.showToast({ title: '订单创建成功', icon: 'success' });
          setTimeout(() => {
            Taro.navigateBack();
          }, 1000);
        }
      }
    });
  };

  const handleReset = () => {
    Taro.showModal({
      title: '重置表单',
      content: '确定要清空所有输入吗？',
      success: (res) => {
        if (res.confirm) {
          setForm({
            customerName: '',
            customerPhone: '',
            incenseType: '',
            quantity: 1,
            unit: '份',
            requirements: '',
            price: 0,
            paidAmount: 0,
            expectDate: '',
            notes: ''
          });
        }
      }
    });
  };

  return (
    <View className={styles.page}>
      {/* 客户信息 */}
      <View className={styles.formSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>👤</Text>
          <Text>客户信息</Text>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>
            客户姓名
          </Text>
          <View className={styles.pickerWrap} onClick={handleSelectCustomer}>
            <Text className={form.customerName ? styles.value : styles.placeholder}>
              {form.customerName || '点击选择已有客户或手动输入'}
            </Text>
            <Text className={styles.arrow}>▼</Text>
          </View>
          <Input
            className={styles.input}
            style={{ marginTop: 16 }}
            placeholder="手动输入客户姓名"
            value={form.customerName}
            onInput={(e) => handleChange('customerName', e.detail.value)}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>
            联系电话
          </Text>
          <Input
            className={styles.input}
            type="number"
            placeholder="请输入联系电话"
            value={form.customerPhone}
            onInput={(e) => handleChange('customerPhone', e.detail.value)}
          />
        </View>
      </View>

      {/* 定制信息 */}
      <View className={styles.formSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>🌸</Text>
          <Text>定制信息</Text>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>
            香品类型
          </Text>
          <View className={styles.typeOptions}>
            {incenseTypes.map((type) => (
              <View
                key={type}
                className={classnames(styles.option, form.incenseType === type && styles.active)}
                onClick={() => handleChange('incenseType', type)}
              >
                <Text>{type}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>
            定制数量
          </Text>
          <View className={styles.quantityPicker}>
            <View className={styles.btn} onClick={() => handleQuantityChange(-1)}>
              <Text>−</Text>
            </View>
            <Text className={styles.value}>{form.quantity}</Text>
            <View className={styles.btn} onClick={() => handleQuantityChange(1)}>
              <Text>+</Text>
            </View>
            <Text className={styles.unit}>{form.unit}</Text>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>客户需求</Text>
          <Textarea
            className={styles.textarea}
            placeholder="请描述客户的特殊需求，如香气偏好、功效要求、包装要求等..."
            value={form.requirements}
            onInput={(e) => handleChange('requirements', e.detail.value)}
            maxlength={500}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>
            预计交付日期
          </Text>
          <View className={styles.pickerWrap} onClick={handleSelectDate}>
            <Text className={form.expectDate ? styles.value : styles.placeholder}>
              {form.expectDate || '请选择预计交付日期'}
            </Text>
            <Text className={styles.arrow}>▼</Text>
          </View>
          <Input
            className={styles.input}
            style={{ marginTop: 16 }}
            placeholder="或手动输入日期（如：2025-01-15）"
            value={form.expectDate}
            onInput={(e) => handleChange('expectDate', e.detail.value)}
          />
        </View>
      </View>

      {/* 价格信息 */}
      <View className={styles.formSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>💰</Text>
          <Text>价格信息</Text>
        </View>

        <View className={styles.formItem}>
          <View className={styles.row}>
            <View className={styles.item}>
              <Text className={styles.label}>订单金额</Text>
              <Input
                className={styles.input}
                type="digit"
                placeholder="自动计算或手动输入"
                value={form.price.toString()}
                onInput={(e) => handleChange('price', Number(e.detail.value) || 0)}
              />
            </View>
            <View className={styles.item}>
              <Text className={styles.label}>已收定金</Text>
              <Input
                className={styles.input}
                type="digit"
                placeholder="已收取的定金金额"
                value={form.paidAmount.toString()}
                onInput={(e) => handleChange('paidAmount', Number(e.detail.value) || 0)}
              />
            </View>
          </View>

          <View className={styles.pricePreview}>
            <Text className={styles.label}>预计金额</Text>
            <Text className={styles.price}>¥{form.price || estimatedPrice}</Text>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>备注</Text>
          <Textarea
            className={styles.textarea}
            placeholder="内部备注信息，客户不可见"
            value={form.notes}
            onInput={(e) => handleChange('notes', e.detail.value)}
            maxlength={200}
          />
        </View>
      </View>

      {/* 底部操作栏 */}
      <View className={styles.footer}>
        <View className={`${styles.btn} ${styles.secondary}`} onClick={handleReset}>
          重置
        </View>
        <View className={`${styles.btn} ${styles.primary}`} onClick={handleSubmit}>
          提交订单
        </View>
      </View>
    </View>
  );
};

export default OrderAddPage;
