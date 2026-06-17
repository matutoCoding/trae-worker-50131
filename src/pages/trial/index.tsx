import React, { useState, useMemo } from 'react';
import { View, Text, Input, Textarea, ScrollView } from '@tarojs/components';
import Taro, { useRouter, useDidShow } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { useAppStore } from '@/store';
import { recipeList } from '@/data/recipes';
import dayjs from 'dayjs';

const aromaOptions = [
  '沉香', '檀香', '乳香', '花香', '果香', '木香',
  '清香', '浓香', '甜香', '药香', '微苦', '甘醇'
];

const ratingFilterOptions = [
  { value: 0, label: '全部' },
  { value: 5, label: '5星' },
  { value: 4, label: '4星以上' },
  { value: 3, label: '3星以上' },
  { value: 2, label: '2星及以下' }
];

const TrialPage: React.FC = () => {
  const router = useRouter();
  const { trialRecords, addTrialRecord } = useAppStore();

  const [showForm, setShowForm] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [selectedRecipeId, setSelectedRecipeId] = useState('');
  const [selectedRating, setSelectedRating] = useState(0);
  const [keepContent, setKeepContent] = useState(false);
  const [form, setForm] = useState({
    trialPerson: '',
    recipeId: router.params.recipeId || '',
    recipeName: router.params.recipeName || '',
    rating: 0,
    feedback: '',
    aromaNotes: [] as string[]
  });

  useDidShow(() => {
    if (router.params.recipeId && !showForm) {
      setShowForm(true);
      const recipe = recipeList.find((r) => r.id === router.params.recipeId);
      if (recipe) {
        setForm((prev) => ({
          ...prev,
          recipeId: recipe.id,
          recipeName: recipe.name
        }));
      }
    }
  });

  const stats = useMemo(() => {
    const total = trialRecords.length;
    const avgRating = total > 0
      ? (trialRecords.reduce((sum, r) => sum + r.rating, 0) / total).toFixed(1)
      : '0.0';
    const thisMonth = trialRecords.filter((r) =>
      dayjs(r.trialTime).isSame(dayjs(), 'month')
    ).length;
    return { total, avgRating, thisMonth };
  }, [trialRecords]);

  const filteredRecords = useMemo(() => {
    let list = [...trialRecords];

    if (selectedRecipeId) {
      list = list.filter((r) => r.recipeId === selectedRecipeId);
    }

    if (selectedRating > 0) {
      if (selectedRating === 2) {
        list = list.filter((r) => r.rating <= 2);
      } else {
        list = list.filter((r) => r.rating >= selectedRating);
      }
    }

    return list.sort((a, b) => dayjs(b.trialTime).valueOf() - dayjs(a.trialTime).valueOf());
  }, [trialRecords, selectedRecipeId, selectedRating]);

  const handleChange = (field: string, value: any) => {
    setForm((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRatingClick = (rating: number) => {
    handleChange('rating', rating);
  };

  const handleAromaToggle = (aroma: string) => {
    const notes = form.aromaNotes.includes(aroma)
      ? form.aromaNotes.filter((a) => a !== aroma)
      : [...form.aromaNotes, aroma];
    handleChange('aromaNotes', notes);
  };

  const validate = () => {
    if (!form.trialPerson.trim()) {
      Taro.showToast({ title: '请填写试香人', icon: 'none' });
      return false;
    }
    if (!form.recipeId) {
      Taro.showToast({ title: '请选择香品', icon: 'none' });
      return false;
    }
    if (form.rating === 0) {
      Taro.showToast({ title: '请选择评分', icon: 'none' });
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    Taro.showModal({
      title: '确认提交',
      content: `确认提交试香记录？\n${form.recipeName} - ${form.rating}分`,
      success: (res) => {
        if (res.confirm) {
          addTrialRecord({
            trialPerson: form.trialPerson.trim(),
            recipeId: form.recipeId,
            recipeName: form.recipeName,
            rating: form.rating,
            feedback: form.feedback.trim(),
            aromaNotes: form.aromaNotes,
            operator: '张香师'
          });

          Taro.showToast({ title: '记录已保存', icon: 'success' });

          if (keepContent) {
            setForm((prev) => ({
              ...prev,
              rating: 0,
              feedback: '',
              aromaNotes: []
            }));
          } else {
            setShowForm(false);
            setForm({
              trialPerson: '',
              recipeId: '',
              recipeName: '',
              rating: 0,
              feedback: '',
              aromaNotes: []
            });
          }
        }
      }
    });
  };

  const handleReset = () => {
    setForm({
      trialPerson: '',
      recipeId: '',
      recipeName: '',
      rating: 0,
      feedback: '',
      aromaNotes: []
    });
  };

  const handleSelectRecipe = () => {
    const recipeNames = recipeList.map((r) => r.name);
    Taro.showActionSheet({
      itemList: recipeNames,
      success: (res) => {
        if (res.tapIndex !== undefined) {
          const recipe = recipeList[res.tapIndex];
          handleChange('recipeId', recipe.id);
          handleChange('recipeName', recipe.name);
        }
      }
    });
  };

  const handleViewRecipe = (recipeId: string) => {
    Taro.navigateTo({ url: `/pages/recipe-detail/index?id=${recipeId}` });
  };

  const handleGoToRecipe = () => {
    if (form.recipeId) {
      Taro.navigateTo({ url: `/pages/recipe-detail/index?id=${form.recipeId}` });
    }
  };

  const getRatingStars = (rating: number) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const hasActiveFilter = selectedRecipeId || selectedRating > 0;

  const clearFilter = () => {
    setSelectedRecipeId('');
    setSelectedRating(0);
  };

  return (
    <View className={styles.page}>
      {/* 顶部统计 */}
      <View className={styles.header}>
        <Text className={styles.headerTitle}>香品试香</Text>
        <Text className={styles.headerSub}>品鉴记录 · 香气评价</Text>
        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.value}>{stats.total}</Text>
            <Text className={styles.label}>总试香次数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.value}>{stats.avgRating}</Text>
            <Text className={styles.label}>平均评分</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.value}>{stats.thisMonth}</Text>
            <Text className={styles.label}>本月试香</Text>
          </View>
        </View>
      </View>

      {/* 操作栏 */}
      <View className={styles.actionBar}>
        <View className={styles.filterBtn} onClick={() => setShowFilter(!showFilter)}>
          <Text className={styles.icon}>🔍</Text>
          <Text className={styles.text}>筛选</Text>
          {hasActiveFilter && <View className={styles.dot} />}
        </View>
        <View className={styles.addBtn} onClick={() => setShowForm(!showForm)}>
          <Text className={styles.icon}>{showForm ? '−' : '+'}</Text>
          <Text className={styles.text}>{showForm ? '收起' : '新增试香'}</Text>
        </View>
      </View>

      {/* 筛选面板 */}
      {showFilter && (
        <View className={styles.filterPanel}>
          <View className={styles.filterItem}>
            <Text className={styles.filterLabel}>按香方</Text>
            <ScrollView className={styles.recipeFilter} scrollX showsHorizontalScrollIndicator={false}>
              <View
                className={classnames(
                  styles.filterTag,
                  !selectedRecipeId && styles.active
                )}
                onClick={() => setSelectedRecipeId('')}
              >
                <Text>全部</Text>
              </View>
              {recipeList.map((recipe) => (
                <View
                  key={recipe.id}
                  className={classnames(
                    styles.filterTag,
                    selectedRecipeId === recipe.id && styles.active
                  )}
                  onClick={() => setSelectedRecipeId(recipe.id)}
                >
                  <Text>{recipe.name}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          <View className={styles.filterItem}>
            <Text className={styles.filterLabel}>按评分</Text>
            <View className={styles.ratingFilter}>
              {ratingFilterOptions.map((opt) => (
                <View
                  key={opt.value}
                  className={classnames(
                    styles.filterTag,
                    selectedRating === opt.value && styles.active
                  )}
                  onClick={() => setSelectedRating(opt.value)}
                >
                  <Text>{opt.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className={styles.filterActions}>
            <View className={styles.resetBtn} onClick={clearFilter}>
              <Text>重置</Text>
            </View>
            <View className={styles.confirmBtn} onClick={() => setShowFilter(false)}>
              <Text>确定</Text>
            </View>
          </View>
        </View>
      )}

      {/* 新增试香表单 */}
      {showForm && (
        <View className={styles.formSection}>
          <View className={styles.sectionTitle}>
            <Text className={styles.icon}>📝</Text>
            <Text>试香记录</Text>
            {form.recipeId && (
              <Text className={styles.jumpLink} onClick={handleGoToRecipe}>
                查看香方 →
              </Text>
            )}
          </View>

          <View className={styles.formItem}>
            <Text className={styles.label}>
              <Text className={styles.required}>*</Text>
              试香人
            </Text>
            <Input
              className={styles.input}
              placeholder="请输入试香人姓名"
              value={form.trialPerson}
              onInput={(e) => handleChange('trialPerson', e.detail.value)}
            />
          </View>

          <View className={styles.formItem}>
            <Text className={styles.label}>
              <Text className={styles.required}>*</Text>
              选择香品
            </Text>
            <View className={styles.recipeSelector}>
              {recipeList.slice(0, 6).map((recipe) => (
                <View
                  key={recipe.id}
                  className={classnames(
                    styles.option,
                    form.recipeId === recipe.id && styles.active
                  )}
                  onClick={() => {
                    handleChange('recipeId', recipe.id);
                    handleChange('recipeName', recipe.name);
                  }}
                >
                  <Text>{recipe.name}</Text>
                </View>
              ))}
            </View>
            <Text
              style={{ fontSize: 24, color: '#86909C', marginTop: 12 }}
              onClick={handleSelectRecipe}
            >
              查看更多香方...
            </Text>
          </View>

          <View className={styles.formItem}>
            <Text className={styles.label}>
              <Text className={styles.required}>*</Text>
              香气评分
            </Text>
            <View className={styles.ratingStars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Text
                  key={star}
                  className={classnames(styles.star, form.rating >= star && styles.active)}
                  onClick={() => handleRatingClick(star)}
                >
                  {form.rating >= star ? '★' : '☆'}
                </Text>
              ))}
              <Text className={styles.ratingValue}>{form.rating > 0 ? `${form.rating}.0` : ''}</Text>
            </View>
          </View>

          <View className={styles.formItem}>
            <Text className={styles.label}>香气描述</Text>
            <View className={styles.aromaTags}>
              {aromaOptions.map((aroma) => (
                <View
                  key={aroma}
                  className={classnames(
                    styles.tag,
                    form.aromaNotes.includes(aroma) && styles.active
                  )}
                  onClick={() => handleAromaToggle(aroma)}
                >
                  <Text>{aroma}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className={styles.formItem}>
            <Text className={styles.label}>试香反馈</Text>
            <Textarea
              className={styles.textarea}
              placeholder="请记录试香感受，如香气层次、留香时间、整体评价等..."
              value={form.feedback}
              onInput={(e) => handleChange('feedback', e.detail.value)}
              maxlength={500}
            />
          </View>

          <View className={styles.formItem}>
            <View className={styles.keepContentRow} onClick={() => setKeepContent(!keepContent)}>
              <View className={classnames(styles.checkbox, keepContent && styles.checked)}>
                {keepContent && <Text className={styles.checkIcon}>✓</Text>}
              </View>
              <Text className={styles.keepLabel}>保存后保留试香人，继续记录</Text>
            </View>
          </View>

          <View className={styles.formActions}>
            <View className={`${styles.btn} ${styles.secondary}`} onClick={handleReset}>
              重置
            </View>
            <View className={`${styles.btn} ${styles.primary}`} onClick={handleSubmit}>
              保存记录
            </View>
          </View>
        </View>
      )}

      {/* 试香记录列表 */}
      <View className={styles.recordsSection}>
        <View className={styles.recordsTitle}>
          <Text className={styles.icon}>📋</Text>
          <Text>
            试香记录
            <Text style={{ fontSize: 24, color: '#86909C', fontWeight: 'normal', marginLeft: 8 }}>
              ({filteredRecords.length})
            </Text>
          </Text>
          {hasActiveFilter && (
            <Text className={styles.clearFilter} onClick={clearFilter}>
              清除筛选
            </Text>
          )}
        </View>

        <ScrollView className={styles.recordsScroll} scrollY>
          {filteredRecords.length > 0 ? (
            filteredRecords.map((record) => (
              <View key={record.id} className={styles.recordCard}>
                <View className={styles.recordHeader}>
                  <View className={styles.recipeInfo}>
                    <Text
                      className={styles.recipeName}
                      onClick={() => handleViewRecipe(record.recipeId)}
                    >
                      {record.recipeName} →
                    </Text>
                    <Text className={styles.trialPerson}>试香人：{record.trialPerson}</Text>
                  </View>
                  <View className={styles.rating}>
                    <Text className={styles.stars}>{getRatingStars(record.rating)}</Text>
                    <Text className={styles.value}>{record.rating}.0</Text>
                  </View>
                </View>

                <View className={styles.recordBody}>
                  {record.aromaNotes.length > 0 && (
                    <View className={styles.aromaSection}>
                      <Text className={styles.recordLabel}>香气描述</Text>
                      <View className={styles.tags}>
                        {record.aromaNotes.map((note, index) => (
                          <Text key={index} className={styles.tag}>
                            {note}
                          </Text>
                        ))}
                      </View>
                    </View>
                  )}

                  {record.feedback && (
                    <View className={styles.feedback}>
                      <Text className={styles.recordLabel}>试香反馈</Text>
                      <Text className={styles.text}>{record.feedback}</Text>
                    </View>
                  )}
                </View>

                <View className={styles.recordFooter}>
                  <Text className={styles.time}>
                    {dayjs(record.trialTime).format('MM-DD HH:mm')}
                  </Text>
                  <Text className={styles.operator}>记录人：{record.operator}</Text>
                </View>
              </View>
            ))
          ) : (
            <View className={styles.empty}>
              <Text className={styles.emptyIcon}>🌸</Text>
              <Text className={styles.emptyText}>
                {hasActiveFilter ? '没有符合条件的记录' : '暂无试香记录'}
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
};

export default TrialPage;
