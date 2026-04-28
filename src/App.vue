<template>
  <div class="app-container">
    <header class="app-header">
      <div class="header-left">
        <div class="logo">
          <el-icon :size="32"><Watch /></el-icon>
        </div>
        <div class="header-text">
          <h1 class="app-title">智能穿戴设备控制中心</h1>
          <p class="app-subtitle">实时监控您的健康数据</p>
        </div>
      </div>
      <div class="header-right">
        <div class="time-display">
          <span class="current-time">{{ currentTime }}</span>
          <span class="current-date">{{ currentDate }}</span>
        </div>
        <el-button type="primary" :icon="Bell" class="notification-btn" circle />
      </div>
    </header>
    
    <main class="main-content">
      <transition-group name="fade" tag="div">
        <section class="device-section" key="device">
          <DeviceStatus />
        </section>
        
        <section class="health-cards-section" key="health-cards">
          <div class="cards-grid">
            <HealthCard
              title="心率"
              icon="heart"
              :value="healthStore.heartRate"
              unit="bpm"
              :status-text="healthStore.heartRateStatus"
              :status-type="heartRateStatusType"
              accent-color="#ef4444"
            />
            
            <HealthCard
              title="步数"
              icon="steps"
              :value="healthStore.steps.toLocaleString()"
              :show-progress="true"
              :progress-value="healthStore.stepsProgress"
              :progress-text="`目标: 10000步 (${Math.floor(healthStore.stepsProgress)}%)`"
              accent-color="#10b981"
              progress-color="#10b981"
            />
            
            <HealthCard
              title="睡眠质量"
              icon="sleep"
              :value="healthStore.sleepQuality"
              unit="%"
              :status-text="healthStore.sleepStatus"
              accent-color="#8b5cf6"
            />
            
            <HealthCard
              title="血氧饱和度"
              icon="oxygen"
              :value="healthStore.bloodOxygen"
              unit="%"
              :status-text="healthStore.bloodOxygenStatus"
              :status-type="oxygenStatusType"
              accent-color="#3b82f6"
            />
          </div>
          
          <div class="stats-cards-grid" v-if="showAdditionalStats">
            <div class="stat-card">
              <div class="stat-card-icon" style="background: rgba(245, 158, 11, 0.15); color: #f59e0b;">
                <el-icon :size="24"><Fire /></el-icon>
              </div>
              <div class="stat-card-info">
                <span class="stat-card-label">消耗卡路里</span>
                <span class="stat-card-value">{{ healthStore.calories }} kcal</span>
              </div>
            </div>
            
            <div class="stat-card">
              <div class="stat-card-icon" style="background: rgba(99, 102, 241, 0.15); color: #6366f1;">
                <el-icon :size="24"><Timer /></el-icon>
              </div>
              <div class="stat-card-info">
                <span class="stat-card-label">活动时长</span>
                <span class="stat-card-value">{{ healthStore.activeMinutes }} 分钟</span>
              </div>
            </div>
          </div>
        </section>
        
        <section class="charts-section" key="charts">
          <div class="charts-grid">
            <HealthChart
              title="心率趋势"
              chart-type="area"
              data-key="heartRate"
            />
            
            <HealthChart
              title="步数趋势"
              chart-type="bar"
              data-key="steps"
            />
          </div>
          
          <div class="charts-grid">
            <HealthChart
              title="睡眠质量趋势"
              chart-type="line"
              data-key="sleep"
            />
            
            <HealthChart
              title="血氧饱和度趋势"
              chart-type="line"
              data-key="oxygen"
            />
          </div>
        </section>
      </transition-group>
    </main>
    
    <footer class="app-footer">
      <p>智能穿戴设备控制中心 © 2024 | 实时数据每3秒更新一次</p>
    </footer>
  </div>
</template>

<script setup>
const { ref, computed, onMounted, onUnmounted } = Vue
import { useHealthStore } from './stores/healthStore'
import HealthCard from './components/HealthCard.vue'
import DeviceStatus from './components/DeviceStatus.vue'
import HealthChart from './components/HealthChart.vue'

const Watch = ElementPlusIconsVue.Watch
const Bell = ElementPlusIconsVue.Bell
const Fire = ElementPlusIconsVue.Fire
const Timer = ElementPlusIconsVue.Timer

const healthStore = useHealthStore()

const currentTime = ref('')
const currentDate = ref('')
const showAdditionalStats = ref(true)

const heartRateStatusType = computed(() => {
  if (healthStore.heartRate < 60 || healthStore.heartRate > 100) {
    return 'warning'
  }
  return 'success'
})

const oxygenStatusType = computed(() => {
  if (healthStore.bloodOxygen < 95) {
    return 'warning'
  }
  return 'success'
})

function updateTime() {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
  currentDate.value = now.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
}

let timeInterval = null

onMounted(() => {
  updateTime()
  timeInterval = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timeInterval) {
    clearInterval(timeInterval)
  }
})
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  background: var(--bg-primary);
  display: flex;
  flex-direction: column;
}

.app-header {
  padding: 20px 32px;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
  background: rgba(18, 18, 26, 0.95);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.header-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.app-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.app-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.time-display {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.current-time {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
}

.current-date {
  font-size: 13px;
  color: var(--text-secondary);
}

.notification-btn {
  width: 40px;
  height: 40px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
}

.main-content {
  flex: 1;
  padding: 24px 32px;
  max-width: 1600px;
  margin: 0 auto;
  width: 100%;
}

.device-section {
  margin-bottom: 24px;
}

.health-cards-section {
  margin-bottom: 24px;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.stats-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.stat-card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  background: var(--bg-card-hover);
  border-color: var(--accent-primary);
  transform: translateY(-2px);
}

.stat-card-icon {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-card-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-card-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.stat-card-value {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
}

.charts-section {
  margin-bottom: 24px;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.charts-grid:last-child {
  margin-bottom: 0;
}

.app-footer {
  padding: 16px 32px;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  text-align: center;
  color: var(--text-secondary);
  font-size: 13px;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.4s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

@media (max-width: 1200px) {
  .cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .charts-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .app-header {
    padding: 16px 20px;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .header-right {
    width: 100%;
    justify-content: space-between;
  }
  
  .main-content {
    padding: 16px 20px;
  }
  
  .cards-grid {
    grid-template-columns: 1fr;
  }
  
  .stats-cards-grid {
    grid-template-columns: 1fr;
  }
  
  .charts-grid {
    grid-template-columns: 1fr;
  }
  
  .app-footer {
    padding: 12px 20px;
  }
}

@media (max-width: 480px) {
  .app-title {
    font-size: 20px;
  }
  
  .current-time {
    font-size: 18px;
  }
}
</style>
