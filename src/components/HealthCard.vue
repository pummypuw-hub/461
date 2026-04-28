<template>
  <div class="health-card" :style="{ '--accent-color': accentColor }">
    <div class="card-header">
      <div class="icon-wrapper">
        <el-icon :size="24">
          <component :is="iconComponent" />
        </el-icon>
      </div>
      <span class="card-title">{{ title }}</span>
    </div>
    
    <div class="card-body">
      <div class="value-wrapper">
        <span class="main-value">{{ value }}</span>
        <span class="unit" v-if="unit">{{ unit }}</span>
      </div>
      <div class="status-wrapper" :class="statusClass">
        <el-icon v-if="statusIcon" :size="14">
          <component :is="statusIcon" />
        </el-icon>
        <span class="status-text">{{ statusText }}</span>
      </div>
    </div>
    
    <div class="card-footer" v-if="showProgress">
      <el-progress 
        :percentage="progressValue" 
        :stroke-width="6"
        :color="progressColor"
        :show-text="false"
      />
      <span class="progress-text">{{ progressText }}</span>
    </div>
  </div>
</template>

<script setup>
const { computed } = Vue

const Heart = ElementPlusIconsVue.Heart
const Steps = ElementPlusIconsVue.Steps
const Moon = ElementPlusIconsVue.Moon
const Oxygen = ElementPlusIconsVue.Oxygen
const Check = ElementPlusIconsVue.Check
const Warning = ElementPlusIconsVue.Warning
const InfoFilled = ElementPlusIconsVue.InfoFilled

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true,
    validator: (value) => ['heart', 'steps', 'sleep', 'oxygen'].includes(value)
  },
  value: {
    type: [Number, String],
    required: true
  },
  unit: {
    type: String,
    default: ''
  },
  statusText: {
    type: String,
    default: '正常'
  },
  statusType: {
    type: String,
    default: 'success',
    validator: (value) => ['success', 'warning', 'danger', 'info'].includes(value)
  },
  accentColor: {
    type: String,
    default: '#6366f1'
  },
  showProgress: {
    type: Boolean,
    default: false
  },
  progressValue: {
    type: Number,
    default: 0
  },
  progressColor: {
    type: String,
    default: '#6366f1'
  },
  progressText: {
    type: String,
    default: ''
  }
})

const iconComponent = computed(() => {
  const iconMap = {
    heart: Heart,
    steps: Steps,
    sleep: Moon,
    oxygen: Oxygen
  }
  return iconMap[props.icon]
})

const statusIcon = computed(() => {
  const iconMap = {
    success: Check,
    warning: Warning,
    danger: Warning,
    info: InfoFilled
  }
  return iconMap[props.statusType]
})

const statusClass = computed(() => {
  return `status-${props.statusType}`
})
</script>

<style scoped>
.health-card {
  background: var(--bg-card);
  border-radius: 16px;
  padding: 24px;
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
  cursor: pointer;
}

.health-card:hover {
  background: var(--bg-card-hover);
  border-color: var(--accent-color);
  transform: translateY(-4px);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: rgba(99, 102, 241, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-color);
}

.card-title {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.card-body {
  margin-bottom: 16px;
}

.value-wrapper {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-bottom: 8px;
}

.main-value {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary);
}

.unit {
  font-size: 16px;
  color: var(--text-secondary);
}

.status-wrapper {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.status-success {
  color: var(--accent-success);
}

.status-warning {
  color: var(--accent-warning);
}

.status-danger {
  color: var(--accent-danger);
}

.status-info {
  color: var(--accent-info);
}

.card-footer {
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.progress-text {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 8px;
  display: block;
}
</style>
