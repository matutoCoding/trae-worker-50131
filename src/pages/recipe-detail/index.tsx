import React, { useMemo } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { recipeList } from '@/data/recipes';
import dayjs from 'dayjs';

const RecipeDetailPage: React.FC = () => {
  const router = useRouter();
  const recipeId = router.params.id;

  const recipe = useMemo(() => {
    return recipeList.find((r) => r.id === recipeId);
  }, [recipeId]);

  if (!recipe) {
    return (
      <View className={styles.page}>
        <View style={{ padding: 100, textAlign: 'center' }}>
          <Text>未找到香方信息</Text>
        </View>
      </View>
    );
  }

  const totalWeight = useMemo(() => {
    return recipe.ingredients.reduce((sum, ing) => sum + ing.weight, 0);
  }, [recipe]);

  const getDifficultyStars = (difficulty: string) => {
    const map: Record<string, number> = { easy: 1, medium: 2, hard: 3 };
    return '★'.repeat(map[difficulty] || 1);
  };

  const getDifficultyText = (difficulty: string) => {
    const map: Record<string, string> = { easy: '简单', medium: '中等', hard: '复杂' };
    return map[difficulty] || '简单';
  };

  const processSteps = useMemo(() => {
    const steps = [
      { title: '备料', desc: '按照配方比例准确称量各香材', duration: '约10分钟' },
      { title: '研磨', desc: '将香材分别研磨成细粉，过120目筛', duration: '约30分钟' },
      { title: '混合', desc: '将各香粉按比例混合均匀，可过筛多次', duration: '约15分钟' },
      { title: '和香', desc: '根据配方要求加入粘合剂（如白芨水、蜂蜜、枣泥等），揉成团', duration: '约20分钟' },
      { title: '成型', desc: '根据需要制成线香、盘香、香饼或香丸', duration: '约30分钟' },
      { title: '阴干', desc: '置于阴凉通风处自然阴干，避免阳光直射', duration: '约3-7天' }
    ];

    if (recipe.agingDays > 0) {
      steps.push({
        title: '窖藏陈化',
        desc: `将成品密封后置入陶瓷罐中，于阴凉处窖藏${recipe.agingDays}天，使香气醇厚融合`,
        duration: `${recipe.agingDays}天`
      });
    }

    return steps;
  }, [recipe]);

  const handleTrial = () => {
    console.log('[RecipeDetail] 试香');
    Taro.navigateTo({
      url: `/pages/trial/index?recipeId=${recipe.id}&recipeName=${recipe.name}`
    });
  };

  const handleBlending = () => {
    console.log('[RecipeDetail] 开始配香');
    Taro.showToast({ title: '配香功能开发中', icon: 'none' });
  };

  const handleBack = () => {
    Taro.navigateBack();
  };

  return (
    <View className={styles.page}>
      {/* 顶部大图 */}
      <View className={styles.headerImage}>
        <Image className={styles.img} src={recipe.imageUrl} mode="aspectFill" />
        <View className={styles.overlay} />
        <View className={styles.titleInfo}>
          <Text className={styles.name}>{recipe.name}</Text>
          <Text className={styles.category}>{recipe.category}</Text>
        </View>
      </View>

      {/* 基本信息 */}
      <View className={styles.basicInfo}>
        <Text className={styles.description}>{recipe.description}</Text>
        <View className={styles.infoRow}>
          <View className={styles.infoItem}>
            <Text className={styles.value}>
              <Text className={styles.difficultyStars}>{getDifficultyStars(recipe.difficulty)}</Text>
            </Text>
            <Text className={styles.label}>{getDifficultyText(recipe.difficulty)}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.value}>{recipe.agingDays > 0 ? recipe.agingDays : '无需'}</Text>
            <Text className={styles.label}>陈化天数</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.value}>{recipe.ingredients.length}</Text>
            <Text className={styles.label}>香材种类</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.value}>
              {dayjs(recipe.createTime).format('YYYY-MM')}
            </Text>
            <Text className={styles.label}>创制时间</Text>
          </View>
        </View>
      </View>

      {/* 功效 */}
      <View className={styles.efficacySection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>✨</Text>
          <Text>香方功效</Text>
        </View>
        <View className={styles.efficacyTags}>
          {recipe.efficacy.map((item, index) => (
            <Text key={index} className={styles.tag}>
              {item}
            </Text>
          ))}
        </View>
      </View>

      {/* 完整配比 */}
      <View className={styles.ingredientsSection}>
        <View className={styles.sectionTitle}>
          <View className={styles.left}>
            <Text className={styles.icon}>⚖️</Text>
            <Text>完整配比</Text>
          </View>
          <Text className={styles.totalWeight}>总量：{totalWeight}g</Text>
        </View>
        <View className={styles.ingredientsCard}>
          {recipe.ingredients.map((ingredient, index) => (
            <View key={ingredient.materialId} className={styles.ingredientItem}>
              <View className={styles.info}>
                <View className={styles.index}>{index + 1}</View>
                <Text className={styles.name}>{ingredient.materialName}</Text>
              </View>
              <Text className={styles.weight}>
                {ingredient.weight}
                <Text style={{ fontSize: 24, color: '#86909C', marginLeft: 4 }}>
                  {ingredient.unit}
                </Text>
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* 炮制方法 */}
      <View className={styles.methodSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>📜</Text>
          <Text>炮制方法</Text>
        </View>
        <View className={styles.methodCard}>
          <Text className={styles.methodText}>{recipe.method}</Text>
        </View>
      </View>

      {/* 工艺步骤 */}
      <View className={styles.processSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon">🔧</Text>
          <Text>工艺步骤</Text>
        </View>
        <View className={styles.processSteps}>
          {processSteps.map((step, index) => (
            <View key={index} className={styles.stepItem}>
              <View className={styles.stepNumber}>{index + 1}</View>
              <View className={styles.stepContent}>
                <Text className={styles.stepTitle}>{step.title}</Text>
                <Text className={styles.stepDesc}>{step.desc}</Text>
                <Text className={styles.stepDuration}>⏱️ {step.duration}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 底部操作栏 */}
      <View className={styles.footer}>
        <View className={`${styles.btn} ${styles.secondary}`} onClick={handleTrial}>
          🌸 香品试香
        </View>
        <View className={`${styles.btn} ${styles.primary}`} onClick={handleBlending}>
          🍃 开始配香
        </View>
      </View>

      {/* 返回按钮 */}
      <Text
        style={{
          textAlign: 'center',
          fontSize: 24,
          color: '#86909C',
          marginTop: 16,
          marginBottom: 100
        }}
        onClick={handleBack}
      >
        ← 返回香方库
      </Text>
    </View>
  );
};

export default RecipeDetailPage;
