import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { useAppStore } from '@/store';
import StatusBadge from '@/components/StatusBadge';
import { customerList } from '@/data/customers';
import { recipeList } from '@/data/recipes';
import dayjs from 'dayjs';

type TabType = 'sales' | 'activity';

const productCategories = ['单方香', '古方合香', '功用香'];

const SalesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('sales');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [filterDate, setFilterDate] = useState('');
  const [filterCustomer, setFilterCustomer] = useState('');
  const [filterProduct, setFilterProduct] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const { sales, addSaleRecord } = useAppStore();

  const [form, setForm] = useState({
    productName: '',
    customerName: '',
    quantity: 1,
    unit: '盒',
    amount: 0,
    payMethod: '微信支付',
    operator: '张香师',
    notes: ''
  });

  const filteredSales = useMemo(() => {
    let list = [...sales];

    if (filterDate) {
      list = list.filter((s) => dayjs(s.saleTime).format('YYYY-MM-DD') === filterDate);
    }

    if (filterCustomer) {
      list = list.filter((s) => s.customerName.includes(filterCustomer));
    }

    if (filterCategory) {
      list = list.filter((s) => s.productCategory === filterCategory);
    }

    if (filterProduct) {
      list = list.filter((s) => s.productName.includes(filterProduct));
    }

    return list.sort((a, b) => dayjs(b.saleTime).valueOf() - dayjs(a.saleTime).valueOf());
  }, [sales, filterDate, filterCustomer, filterCategory, filterProduct]);

  const stats = useMemo(() => {
    const monthSales = filteredSales.filter((s) =>
      dayjs(s.saleTime).isSame(dayjs(), 'month')
    );
    const totalAmount = monthSales.reduce((sum, s) => sum + s.amount, 0);
    const totalOrders = monthSales.length;
    const avgOrderValue = totalOrders > 0 ? Math.round(totalAmount / totalOrders) : 0;
    const todayAmount = filteredSales
      .filter((s) => dayjs(s.saleTime).isSame(dayjs(), 'day'))
      .reduce((sum, s) => sum + s.amount, 0);
    return { totalAmount, totalOrders, avgOrderValue, todayAmount };
  }, [filteredSales]);

  const groupedSales = useMemo(() => {
    const groups: Record<string, typeof filteredSales> = {};
    filteredSales.forEach((sale) => {
      const date = dayjs(sale.saleTime).format('YYYY-MM-DD');
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(sale);
    });
    return Object.entries(groups).sort((a, b) => (a[0] < b[0] ? 1 : -1));
  }, [filteredSales]);

  const activities = [
    {
      id: '1',
      name: '冬至香会 · 围炉煮香',
      time: '2024-12-22 14:00 - 17:00',
      desc: '与香友共度冬至，品鉴三款珍藏老香',
      status: 'upcoming',
      icon: '🎉'
    },
    {
      id: '2',
      name: '香道入门体验课',
      time: '2024-12-28 10:00 - 12:00',
      desc: '零基础学香道，认识传统香材与香具',
      status: 'upcoming',
      icon: '📚'
    },
    {
      id: '3',
      name: '宋代文人香品鉴会',
      time: '2024-12-15 14:30 - 16:30',
      desc: '品鉴二苏旧局、雪中春信等宋代名香',
      status: 'completed',
      icon: '✨'
    }
  ];

  const payMethods = ['微信支付', '支付宝', '现金', '银行转账'];
  const unitOptions = ['盒', 'g', '份', '支'];

  const getDayTotal = (salesList: typeof filteredSales) => {
    return salesList.reduce((sum, s) => sum + s.amount, 0);
  };

  const formatDateLabel = (dateStr: string) => {
    const date = dayjs(dateStr);
    const today = dayjs().format('YYYY-MM-DD');
    const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD');

    if (dateStr === today) return `今天 · ${date.format('MM月DD日')}`;
    if (dateStr === yesterday) return `昨天 · ${date.format('MM月DD日')}`;
    return date.format('MM月DD日 dddd');
  };

  const getActivityStatusType = (status: string) => {
    return status === 'upcoming' ? 'primary' : 'success';
  };

  const getActivityStatusText = (status: string) => {
    return status === 'upcoming' ? '即将开始' : '已结束';
  };

  const handleSaleClick = (id: string) => {
    console.log('[Sales] 点击销售记录:', id);
    Taro.showToast({ title: '销售详情开发中', icon: 'none' });
  };

  const handleActivityClick = (id: string) => {
    console.log('[Sales] 点击活动:', id);
    Taro.showToast({ title: '活动详情开发中', icon: 'none' });
  };

  const handleFormChange = (field: string, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSelectCustomer = () => {
    const names = customerList.map((c) => c.name);
    names.push('散客');
    Taro.showActionSheet({
      itemList: names,
      success: (res) => {
        if (res.tapIndex !== undefined) {
          handleFormChange('customerName', names[res.tapIndex]);
        }
      }
    });
  };

  const handleSelectProduct = () => {
    const products = recipeList.map((r) => r.name);
    Taro.showActionSheet({
      itemList: products,
      success: (res) => {
        if (res.tapIndex !== undefined) {
          handleFormChange('productName', products[res.tapIndex]);
        }
      }
    });
  };

  const handleSelectPayMethod = () => {
    Taro.showActionSheet({
      itemList: payMethods,
      success: (res) => {
        if (res.tapIndex !== undefined) {
          handleFormChange('payMethod', payMethods[res.tapIndex]);
        }
      }
    });
  };

  const handleSelectUnit = () => {
    Taro.showActionSheet({
      itemList: unitOptions,
      success: (res) => {
        if (res.tapIndex !== undefined) {
          handleFormChange('unit', unitOptions[res.tapIndex]);
        }
      }
    });
  };

  const validateForm = () => {
    if (!form.productName.trim()) {
      Taro.showToast({ title: '请选择香品', icon: 'none' });
      return false;
    }
    if (!form.customerName.trim()) {
      Taro.showToast({ title: '请选择客户', icon: 'none' });
      return false;
    }
    if (form.amount <= 0) {
      Taro.showToast({ title: '请输入销售金额', icon: 'none' });
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    Taro.showModal({
      title: '确认提交',
      content: `确认新增销售记录？\n${form.productName} x ${form.quantity}${form.unit}\n金额：¥${form.amount}`,
      success: (res) => {
        if (res.confirm) {
          addSaleRecord({
            productName: form.productName.trim(),
            customerName: form.customerName.trim(),
            quantity: form.quantity,
            unit: form.unit,
            amount: form.amount,
            payMethod: form.payMethod,
            operator: form.operator.trim(),
            notes: form.notes.trim()
          });

          Taro.showToast({ title: '销售记录已添加', icon: 'success' });
          setShowAddForm(false);
          setForm({
            productName: '',
            customerName: '',
            quantity: 1,
            unit: '盒',
            amount: 0,
            payMethod: '微信支付',
            operator: '张香师',
            notes: ''
          });
        }
      }
    });
  };

  const handleResetFilter = () => {
    setFilterDate('');
    setFilterCustomer('');
    setFilterProduct('');
    setFilterCategory('');
  };

  const hasActiveFilter = !!(filterDate || filterCustomer || filterProduct || filterCategory);

  const handleSelectDate = () => {
    const options = [
      { label: '今天', value: dayjs().format('YYYY-MM-DD') },
      { label: '昨天', value: dayjs().subtract(1, 'day').format('YYYY-MM-DD') },
      { label: '前天', value: dayjs().subtract(2, 'day').format('YYYY-MM-DD') },
      { label: '不限', value: '' }
    ];
    Taro.showActionSheet({
      itemList: options.map((o) => o.label),
      success: (res) => {
        if (res.tapIndex !== undefined) {
          setFilterDate(options[res.tapIndex].value);
        }
      }
    });
  };

  const tabs = [
    { id: 'sales', name: '销售记录' },
    { id: 'activity', name: '香事活动' }
  ];

  return (
    <View className={styles.page}>
      {/* 顶部统计 */}
      <View className={styles.header}>
        <Text className={styles.headerTitle}>本月销售概览</Text>
        <View className={styles.statsGrid}>
          <View className={styles.statItem}>
            <Text className={styles.value}>¥{stats.totalAmount}</Text>
            <Text className={styles.label}>总销售额</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.value}>{stats.totalOrders}</Text>
            <Text className={styles.label}>订单数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.value}>¥{stats.avgOrderValue}</Text>
            <Text className={styles.label}>客单价</Text>
          </View>
        </View>
        <View className={styles.todayBar}>
          <Text className={styles.todayLabel}>今日销售</Text>
          <Text className={styles.todayAmount}>¥{stats.todayAmount}</Text>
        </View>
      </View>

      {/* Tab切换 */}
      <View className={styles.tabsBar}>
        {tabs.map((tab) => (
          <View
            key={tab.id}
            className={classnames(styles.tabItem, activeTab === tab.id && styles.active)}
            onClick={() => setActiveTab(tab.id as TabType)}
          >
            <Text className={styles.name}>{tab.name}</Text>
          </View>
        ))}
      </View>

      {/* 销售记录 */}
      {activeTab === 'sales' && (
        <>
          {/* 操作栏 */}
          <View className={styles.actionBar}>
            <View className={styles.filterBtn} onClick={() => setShowFilter(!showFilter)}>
              <Text>🔍 筛选</Text>
              {hasActiveFilter && <View className={styles.filterDot} />}
            </View>
            <View className={styles.addBtn} onClick={() => setShowAddForm(true)}>
              <Text>➕ 新增销售</Text>
            </View>
          </View>

          {/* 筛选面板 */}
          {showFilter && (
            <View className={styles.filterPanel}>
              <View className={styles.filterRow}>
                <Text className={styles.filterLabel}>日期</Text>
                <View
                  className={styles.filterValue}
                  onClick={handleSelectDate}
                >
                  <Text className={filterDate ? styles.active : ''}>
                    {filterDate || '全部日期'}
                  </Text>
                </View>
              </View>
              <View className={styles.filterRow}>
                <Text className={styles.filterLabel}>客户</Text>
                <Input
                  className={styles.filterInput}
                  placeholder="输入客户姓名"
                  value={filterCustomer}
                  onInput={(e) => setFilterCustomer(e.detail.value)}
                />
              </View>
              <View className={styles.filterRow}>
                <Text className={styles.filterLabel}>香品类型</Text>
                <View className={styles.categoryTags}>
                  <View
                    className={classnames(styles.categoryTag, !filterCategory && styles.activeTag)}
                    onClick={() => setFilterCategory('')}
                  >
                    <Text>全部</Text>
                  </View>
                  {productCategories.map((cat) => (
                    <View
                      key={cat}
                      className={classnames(styles.categoryTag, filterCategory === cat && styles.activeTag)}
                      onClick={() => setFilterCategory(cat)}
                    >
                      <Text>{cat}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <View className={styles.filterRow}>
                <Text className={styles.filterLabel}>香品名</Text>
                <Input
                  className={styles.filterInput}
                  placeholder="输入香品名称"
                  value={filterProduct}
                  onInput={(e) => setFilterProduct(e.detail.value)}
                />
              </View>
              <View className={styles.filterActions}>
                <View className={styles.resetBtn} onClick={handleResetFilter}>
                  <Text>重置</Text>
                </View>
                <View className={styles.confirmBtn} onClick={() => setShowFilter(false)}>
                  <Text>确定</Text>
                </View>
              </View>
            </View>
          )}

          {/* 新增销售表单 */}
          {showAddForm && (
            <View className={styles.addForm}>
              <View className={styles.formTitle}>
                <Text>新增销售记录</Text>
                <Text className={styles.closeBtn} onClick={() => setShowAddForm(false)}>✕</Text>
              </View>

              <View className={styles.formItem}>
                <Text className={styles.label}>香品名称</Text>
                <View className={styles.pickerWrap} onClick={handleSelectProduct}>
                  <Text className={form.productName ? styles.value : styles.placeholder}>
                    {form.productName || '点击选择香品'}
                  </Text>
                </View>
              </View>

              <View className={styles.formItem}>
                <Text className={styles.label}>客户</Text>
                <View className={styles.pickerWrap} onClick={handleSelectCustomer}>
                  <Text className={form.customerName ? styles.value : styles.placeholder}>
                    {form.customerName || '点击选择客户'}
                  </Text>
                </View>
              </View>

              <View className={styles.formRow}>
                <View className={styles.formItem}>
                  <Text className={styles.label}>数量</Text>
                  <View className={styles.quantityWrap}>
                    <View
                      className={styles.quantityBtn}
                      onClick={() => handleFormChange('quantity', Math.max(1, form.quantity - 1))}
                    >
                      <Text>-</Text>
                    </View>
                    <Text className={styles.quantityNum}>{form.quantity}</Text>
                    <View
                      className={styles.quantityBtn}
                      onClick={() => handleFormChange('quantity', Math.min(99, form.quantity + 1))}
                    >
                      <Text>+</Text>
                    </View>
                  </View>
                </View>
                <View className={styles.formItem}>
                  <Text className={styles.label}>单位</Text>
                  <View className={styles.pickerWrap} onClick={handleSelectUnit}>
                    <Text className={styles.value}>{form.unit}</Text>
                  </View>
                </View>
              </View>

              <View className={styles.formItem}>
                <Text className={styles.label}>销售金额</Text>
                <Input
                  className={styles.input}
                  type="digit"
                  placeholder="请输入金额"
                  value={form.amount.toString()}
                  onInput={(e) => handleFormChange('amount', Number(e.detail.value) || 0)}
                />
              </View>

              <View className={styles.formItem}>
                <Text className={styles.label}>支付方式</Text>
                <View className={styles.pickerWrap} onClick={handleSelectPayMethod}>
                  <Text className={styles.value}>{form.payMethod}</Text>
                </View>
              </View>

              <View className={styles.formItem}>
                <Text className={styles.label}>操作人</Text>
                <Input
                  className={styles.input}
                  placeholder="请输入操作人"
                  value={form.operator}
                  onInput={(e) => handleFormChange('operator', e.detail.value)}
                />
              </View>

              <View className={styles.formItem}>
                <Text className={styles.label}>备注</Text>
                <Input
                  className={styles.input}
                  placeholder="选填"
                  value={form.notes}
                  onInput={(e) => handleFormChange('notes', e.detail.value)}
                />
              </View>

              <View className={styles.formActions}>
                <View className={styles.cancelBtn} onClick={() => setShowAddForm(false)}>
                  <Text>取消</Text>
                </View>
                <View className={styles.submitBtn} onClick={handleSubmit}>
                  <Text>提交</Text>
                </View>
              </View>
            </View>
          )}

          {/* 销售记录列表 - 按天分组 */}
          <ScrollView className={styles.salesList} scrollY>
            {groupedSales.length > 0 ? (
              groupedSales.map(([date, salesList]) => (
                <View key={date} className={styles.dateSection}>
                  <View className={styles.dateHeader}>
                    <Text className={styles.date}>{formatDateLabel(date)}</Text>
                    <Text className={styles.dayTotal}>¥{getDayTotal(salesList)}</Text>
                  </View>
                  {salesList.map((sale) => (
                    <View
                      key={sale.id}
                      className={styles.saleCard}
                      onClick={() => handleSaleClick(sale.id)}
                    >
                      <View className={styles.saleHeader}>
                        <View className={styles.saleInfo}>
                          <Text className={styles.orderNo}>订单号：{sale.orderNo}</Text>
                          <Text className={styles.productName}>{sale.productName}</Text>
                          <View className={styles.productMeta}>
                            <Text className={styles.categoryTag}>
                              {sale.productCategory || '其他'}
                            </Text>
                            <Text className={styles.customer}>
                              {sale.quantity} {sale.unit} · {sale.customerName}
                            </Text>
                          </View>
                        </View>
                        <View className={styles.amount}>
                          <Text className={styles.value}>¥{sale.amount}</Text>
                          <Text className={styles.payMethod}>{sale.payMethod}</Text>
                        </View>
                      </View>

                      <View className={styles.saleBody}>
                        <View className={styles.infoItem}>
                          <Text className={styles.label}>销售时间</Text>
                          <Text className={styles.value}>
                            {dayjs(sale.saleTime).format('HH:mm')}
                          </Text>
                        </View>
                        <View className={styles.infoItem}>
                          <Text className={styles.label}>操作人</Text>
                          <Text className={styles.value}>{sale.operator}</Text>
                        </View>
                      </View>

                      {sale.notes && (
                        <View className={styles.notes}>
                          <Text className={styles.notesText}>备注：{sale.notes}</Text>
                        </View>
                      )}
                    </View>
                  ))}
                </View>
              ))
            ) : (
              <View className={styles.empty}>
                <Text className={styles.icon}>💰</Text>
                <Text className={styles.text}>
                  {hasActiveFilter ? '没有符合条件的记录' : '暂无销售记录'}
                </Text>
              </View>
            )}
          </ScrollView>
        </>
      )}

      {/* 香事活动列表 */}
      {activeTab === 'activity' && (
        <View className={styles.activitySection}>
          <View className={styles.sectionTitle}>
            <Text className={styles.title}>近期活动</Text>
            <Text className={styles.more}>全部活动</Text>
          </View>
          {activities.map((activity) => (
            <View
              key={activity.id}
              className={styles.activityCard}
              onClick={() => handleActivityClick(activity.id)}
            >
              <View className={styles.activityIcon}>
                <Text>{activity.icon}</Text>
              </View>
              <View className={styles.activityInfo}>
                <Text className={styles.activityName}>{activity.name}</Text>
                <Text className={styles.activityTime}>{activity.time}</Text>
                <Text className={styles.activityDesc}>{activity.desc}</Text>
              </View>
              <View className={styles.activityStatus}>
                <StatusBadge
                  text={getActivityStatusText(activity.status)}
                  type={getActivityStatusType(activity.status)}
                  size="sm"
                />
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export default SalesPage;
