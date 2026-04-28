<template>
  <div class="device-status-card">
    <div class="device-header">
      <div class="device-info">
        <div class="device-icon">
          <el-icon :size="32"><Watch /></el-icon>
        </div>
        <div class="device-details">
          <h3 class="device-name">{{ deviceStore.deviceName }}</h3>
          <span class="device-model">{{ deviceStore.deviceModel }}</span>
        </div>
      </div>
      <div class="connection-status" :class="{ connected: deviceStore.isConnected }">
        <span class="status-dot"></span>
        <span class="status-text">{{ deviceStore.connectionStatus }}</span>
      </div>
    </div>
    
    <div class="device-stats">
      <div class="stat-item battery-stat">
        <div class="stat-label">
          <el-icon :size="18"><Battery /></el-icon>
          <span>电量</span>
        </div>
        <div class="stat-value">
          <div class="battery-display">
            <div 
              class="battery-level" 
              :style="{ 
                width: deviceStore.batteryLevel + '%',
                background: deviceStore.batteryColor
              }"
            ></div>
          </div>
          <span class="battery-percentage">{{ deviceStore.batteryLevel }}%</span>
        </div>
        <span class="stat-status" :style="{ color: deviceStore.batteryColor }">
          {{ deviceStore.batteryStatus }}
        </span>
      </div>
      
      <div class="stat-item">
        <div class="stat-label">
          <el-icon :size="18"><Refresh /></el-icon>
          <span>上次同步</span>
        </div>
        <div class="stat-value">{{ deviceStore.lastSyncTime }}</div>
      </div>
      
      <div class="stat-item">
        <div class="stat-label">
          <el-icon :size="18"><Cpu /></el-icon>
          <span>固件版本</span>
        </div>
        <div class="stat-value">{{ deviceStore.firmwareVersion }}</div>
      </div>
    </div>
    
    <div class="device-actions">
      <el-button 
        type="primary" 
        :icon="deviceStore.isConnected ? Disconnect : Connection"
        @click="deviceStore.toggleConnection"
        class="action-btn"
      >
        {{ deviceStore.isConnected ? '断开连接' : '连接设备' }}
      </el-button>
      <el-button type="default" :icon="Refresh" class="action-btn">
        同步数据
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { useDeviceStore } from '../stores/deviceStore'

const Watch = ElementPlusIconsVue.Watch
const Battery = ElementPlusIconsVue.Battery
const Refresh = ElementPlusIconsVue.Refresh
const Cpu = ElementPlusIconsVue.Cpu
const Connection = ElementPlusIconsVue.Connection
const Disconnect = ElementPlusIconsVue.Disconnect

const deviceStore = useDeviceStore()
</script>

<style scoped>
.device-status-card {
  background: var(--bg-card);
  border-radius: 16px;
  padding: 24px;
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
}

.device-status-card:hover {
  border-color: var(--accent-primary);
}

.device-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.device-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.device-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.device-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.device-name {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.device-model {
  font-size: 13px;
  color: var(--text-secondary);
}

.connection-status {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 20px;
  background: rgba(239, 68, 68, 0.1);
  color: var(--accent-danger);
  font-size: 14px;
  font-weight: 500;
}

.connection-status.connected {
  background: rgba(16, 185, 129, 0.1);
  color: var(--accent-success);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}

.status-dot.connected {
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
  }
  50% {
    opacity: 0.8;
    box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);
  }
}

.device-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-item {
  background: var(--bg-secondary);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--text-secondary);
}

.stat-value {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.stat-status {
  font-size: 12px;
  font-weight: 500;
}

.battery-display {
  width: 100%;
  height: 8px;
  background: var(--border-color);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.battery-level {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease, background 0.3s ease;
}

.battery-percentage {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.device-actions {
  display: flex;
  gap: 12px;
}

.action-btn {
  flex: 1;
  padding: 12px;
  font-weight: 500;
}

@media (max-width: 768px) {
  .device-stats {
    grid-template-columns: 1fr;
  }
  
  .device-header {
    flex-direction: column;
    gap: 16px;
  }
  
  .device-actions {
    flex-direction: column;
  }
}
</style>
