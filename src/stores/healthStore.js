const { defineStore } = Pinia
const { ref, computed, onMounted, onUnmounted } = Vue

export const useHealthStore = defineStore('health', () => {
  const heartRate = ref(72)
  const steps = ref(6842)
  const sleepQuality = ref(85)
  const bloodOxygen = ref(98)
  const calories = ref(342)
  const activeMinutes = ref(45)
  
  const heartRateTrend = ref([])
  const stepsTrend = ref([])
  const sleepTrend = ref([])
  const oxygenTrend = ref([])
  
  const updateInterval = ref(null)
  
  const heartRateStatus = computed(() => {
    if (heartRate.value < 60) return '偏低'
    if (heartRate.value > 100) return '偏高'
    return '正常'
  })
  
  const bloodOxygenStatus = computed(() => {
    if (bloodOxygen.value < 95) return '偏低'
    return '正常'
  })
  
  const sleepStatus = computed(() => {
    if (sleepQuality.value < 60) return '较差'
    if (sleepQuality.value < 80) return '一般'
    return '良好'
  })
  
  const stepsProgress = computed(() => {
    return Math.min((steps.value / 10000) * 100, 100)
  })
  
  function generateMockData() {
    const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    
    heartRateTrend.value = days.map(day => ({
      name: day,
      value: Math.floor(Math.random() * 30) + 60
    }))
    
    stepsTrend.value = days.map(day => ({
      name: day,
      value: Math.floor(Math.random() * 5000) + 3000
    }))
    
    sleepTrend.value = days.map(day => ({
      name: day,
      value: Math.floor(Math.random() * 30) + 60
    }))
    
    oxygenTrend.value = days.map(day => ({
      name: day,
      value: Math.floor(Math.random() * 5) + 94
    }))
  }
  
  function updateRealTimeData() {
    heartRate.value = Math.floor(Math.random() * 20) + 65
    steps.value = steps.value + Math.floor(Math.random() * 50)
    calories.value = calories.value + Math.floor(Math.random() * 5)
    bloodOxygen.value = Math.min(Math.max(bloodOxygen.value + (Math.random() - 0.5) * 2, 94), 100)
    bloodOxygen.value = Math.round(bloodOxygen.value)
  }
  
  function startRealTimeUpdates() {
    generateMockData()
    updateInterval.value = setInterval(updateRealTimeData, 3000)
  }
  
  function stopRealTimeUpdates() {
    if (updateInterval.value) {
      clearInterval(updateInterval.value)
      updateInterval.value = null
    }
  }
  
  onMounted(() => {
    startRealTimeUpdates()
  })
  
  onUnmounted(() => {
    stopRealTimeUpdates()
  })
  
  return {
    heartRate,
    steps,
    sleepQuality,
    bloodOxygen,
    calories,
    activeMinutes,
    heartRateTrend,
    stepsTrend,
    sleepTrend,
    oxygenTrend,
    heartRateStatus,
    bloodOxygenStatus,
    sleepStatus,
    stepsProgress,
    generateMockData,
    startRealTimeUpdates,
    stopRealTimeUpdates
  }
})
