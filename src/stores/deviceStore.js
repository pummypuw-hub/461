const { defineStore } = Pinia
const { ref, computed, onMounted, onUnmounted } = Vue

export const useDeviceStore = defineStore('device', () => {
  const batteryLevel = ref(78)
  const isConnected = ref(true)
  const lastSyncTime = ref('刚刚')
  const firmwareVersion = ref('2.4.1')
  const deviceName = ref('智能手表 Pro')
  const deviceModel = ref('SW-2024')
  
  const updateInterval = ref(null)
  
  const batteryStatus = computed(() => {
    if (batteryLevel.value <= 20) return '低电量'
    if (batteryLevel.value <= 50) return '中电量'
    return '高电量'
  })
  
  const batteryColor = computed(() => {
    if (batteryLevel.value <= 20) return '#ef4444'
    if (batteryLevel.value <= 50) return '#f59e0b'
    return '#10b981'
  })
  
  const connectionStatus = computed(() => {
    return isConnected.value ? '已连接' : '未连接'
  })
  
  function updateBatteryLevel() {
    if (Math.random() < 0.3) {
      batteryLevel.value = Math.max(batteryLevel.value - 1, 10)
    }
  }
  
  function toggleConnection() {
    isConnected.value = !isConnected.value
    lastSyncTime.value = isConnected.value ? '刚刚' : '断开连接'
  }
  
  function startUpdates() {
    updateInterval.value = setInterval(updateBatteryLevel, 60000)
  }
  
  function stopUpdates() {
    if (updateInterval.value) {
      clearInterval(updateInterval.value)
      updateInterval.value = null
    }
  }
  
  onMounted(() => {
    startUpdates()
  })
  
  onUnmounted(() => {
    stopUpdates()
  })
  
  return {
    batteryLevel,
    isConnected,
    lastSyncTime,
    firmwareVersion,
    deviceName,
    deviceModel,
    batteryStatus,
    batteryColor,
    connectionStatus,
    toggleConnection,
    startUpdates,
    stopUpdates
  }
})
