<template>
  <div class="chart-card">
    <div class="chart-header">
      <h3 class="chart-title">{{ title }}</h3>
      <div class="chart-controls">
        <el-radio-group v-model="timeRange" size="small" @change="updateChart">
          <el-radio-button label="day">日</el-radio-button>
          <el-radio-button label="week">周</el-radio-button>
        </el-radio-group>
      </div>
    </div>
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script setup>
const { ref, computed, onMounted, onUnmounted, watch } = Vue
import { useHealthStore } from '../stores/healthStore'

const props = defineProps({
  title: {
    type: String,
    default: '健康趋势'
  },
  chartType: {
    type: String,
    default: 'line',
    validator: (value) => ['line', 'bar', 'area'].includes(value)
  },
  dataKey: {
    type: String,
    default: 'heartRate',
    validator: (value) => ['heartRate', 'steps', 'sleep', 'oxygen'].includes(value)
  }
})

const chartRef = ref(null)
let chartInstance = null
const timeRange = ref('week')

const healthStore = useHealthStore()

const chartData = computed(() => {
  const dataMap = {
    heartRate: healthStore.heartRateTrend,
    steps: healthStore.stepsTrend,
    sleep: healthStore.sleepTrend,
    oxygen: healthStore.oxygenTrend
  }
  return dataMap[props.dataKey] || []
})

const chartColors = {
  heartRate: {
    primary: '#ef4444',
    secondary: 'rgba(239, 68, 68, 0.3)'
  },
  steps: {
    primary: '#10b981',
    secondary: 'rgba(16, 185, 129, 0.3)'
  },
  sleep: {
    primary: '#8b5cf6',
    secondary: 'rgba(139, 92, 246, 0.3)'
  },
  oxygen: {
    primary: '#3b82f6',
    secondary: 'rgba(59, 130, 246, 0.3)'
  }
}

const unitMap = {
  heartRate: 'bpm',
  steps: '步',
  sleep: '%',
  oxygen: '%'
}

function getOption() {
  const colors = chartColors[props.dataKey]
  const unit = unitMap[props.dataKey]
  
  const xAxisData = chartData.value.map(item => item.name)
  const seriesData = chartData.value.map(item => item.value)
  
  const baseOption = {
    backgroundColor: 'transparent',
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: props.chartType === 'bar',
      data: xAxisData,
      axisLine: {
        lineStyle: {
          color: '#2a2a38'
        }
      },
      axisLabel: {
        color: '#a0a0b0',
        fontSize: 12
      },
      axisTick: {
        show: false
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        show: false
      },
      axisLabel: {
        color: '#a0a0b0',
        fontSize: 12,
        formatter: `{value} ${unit}`
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(42, 42, 56, 0.5)',
          type: 'dashed'
        }
      }
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(26, 26, 36, 0.95)',
      borderColor: '#2a2a38',
      borderWidth: 1,
      textStyle: {
        color: '#ffffff'
      },
      formatter: function(params) {
        const data = params[0]
        return `<div style="padding: 8px;">
          <div style="font-weight: 600; margin-bottom: 4px;">${data.name}</div>
          <div style="color: ${colors.primary};">
            ${data.seriesName}: ${data.value} ${unit}
          </div>
        </div>`
      }
    },
    series: [
      {
        name: props.title,
        type: props.chartType === 'area' ? 'line' : props.chartType,
        data: seriesData,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: {
          color: colors.primary
        },
        lineStyle: {
          width: 3,
          color: colors.primary
        },
        areaStyle: props.chartType === 'area' ? {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: colors.secondary },
            { offset: 1, color: 'rgba(26, 26, 36, 0)' }
          ])
        } : undefined,
        emphasis: {
          itemStyle: {
            color: colors.primary,
            borderColor: '#ffffff',
            borderWidth: 2
          }
        }
      }
    ]
  }
  
  return baseOption
}

function initChart() {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    chartInstance.setOption(getOption())
  }
}

function updateChart() {
  if (chartInstance) {
    chartInstance.setOption(getOption(), true)
  }
}

function handleResize() {
  if (chartInstance) {
    chartInstance.resize()
  }
}

watch([chartData, () => props.chartType], () => {
  updateChart()
}, { deep: true })

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.chart-card {
  background: var(--bg-card);
  border-radius: 16px;
  padding: 24px;
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
}

.chart-card:hover {
  border-color: var(--accent-primary);
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.chart-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.chart-controls {
  display: flex;
  gap: 12px;
}

.chart-container {
  width: 100%;
  height: 300px;
}

@media (max-width: 768px) {
  .chart-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .chart-container {
    height: 250px;
  }
}
</style>
