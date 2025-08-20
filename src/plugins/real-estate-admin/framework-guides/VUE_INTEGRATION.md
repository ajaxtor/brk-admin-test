# Vue.js Integration Guide

## Quick Setup

### 1. Copy Design System Files
Copy these files to your Vue project:
```
src/plugins/real-estate-admin/design-system/tokens.css
src/plugins/real-estate-admin/design-system/components.css
```

### 2. Import Styles in Vue
Add to your `main.js` or `App.vue`:
```javascript
// main.js
import { createApp } from 'vue'
import './plugins/real-estate-admin/design-system/tokens.css'
import './plugins/real-estate-admin/design-system/components.css'
import App from './App.vue'

createApp(App).mount('#app')
```

### 3. Create Vue Components

#### StatCard Component
```vue
<!-- StatCard.vue -->
<template>
  <div class="re-card re-stat-card" :class="cardClass">
    <div class="re-card__content">
      <div class="flex items-start justify-between">
        <div class="flex-1 space-y-3">
          <div class="flex items-center gap-3">
            <div class="re-stat-card__icon">
              <component :is="icon" class="w-6 h-6 text-white" />
            </div>
            <div>
              <p class="re-stat-card__title">{{ title }}</p>
              <div class="flex items-baseline gap-3">
                <h3 class="re-stat-card__value">{{ value }}</h3>
                <div 
                  v-if="trend" 
                  class="re-stat-card__trend"
                  :class="trend.isPositive ? 're-stat-card__trend--positive' : 're-stat-card__trend--negative'"
                >
                  <component 
                    :is="trend.isPositive ? 'TrendingUp' : 'TrendingDown'" 
                    class="w-3 h-3" 
                  />
                  {{ trend.value }}
                </div>
              </div>
            </div>
          </div>
          <p v-if="subtitle" class="text-sm text-muted-foreground font-medium pl-15">
            {{ subtitle }}
          </p>
        </div>
      </div>
      <div class="re-stat-card__footer"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { TrendingUp, TrendingDown } from 'lucide-vue-next'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  icon: {
    type: Object,
    required: true
  },
  trend: {
    type: Object,
    default: null
  },
  variant: {
    type: String,
    default: 'modern',
    validator: (value) => ['default', 'gradient', 'modern'].includes(value)
  }
})

const cardClass = computed(() => {
  switch (props.variant) {
    case 'gradient':
      return 're-card--gradient'
    case 'modern':
      return 're-card--modern'
    default:
      return 're-card--hover'
  }
})
</script>
```

#### Button Component
```vue
<!-- Button.vue -->
<template>
  <button 
    class="re-button"
    :class="buttonClasses"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot></slot>
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline', 'ghost'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['click'])

const buttonClasses = computed(() => {
  return `re-button--${props.variant} re-button--${props.size}`
})

const handleClick = (event) => {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>
```

#### Dashboard Component
```vue
<!-- Dashboard.vue -->
<template>
  <div class="p-6 space-y-6">
    <!-- Hero Section -->
    <div class="re-card re-card--gradient">
      <div class="re-card__content">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold mb-2">Welcome back, Sarah!</h1>
            <p class="text-lg opacity-90">Here's what's happening with your real estate business today.</p>
          </div>
          <div class="space-x-3">
            <Button variant="secondary" @click="handleNewListing">New Listing</Button>
            <Button variant="outline" @click="handleViewAnalytics">View Analytics</Button>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        v-for="stat in statsData"
        :key="stat.title"
        :title="stat.title"
        :value="stat.value"
        :subtitle="stat.subtitle"
        :icon="stat.icon"
        :trend="stat.trend"
      />
    </div>

    <!-- Quick Actions -->
    <div class="re-card">
      <div class="re-card__header">
        <h2 class="re-card__title">Quick Actions</h2>
        <p class="re-card__description">Common tasks and shortcuts</p>
      </div>
      <div class="re-card__content">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button 
            v-for="action in quickActions"
            :key="action.label"
            variant="outline"
            class="h-20 flex-col gap-2"
            @click="action.handler"
          >
            <component :is="action.icon" class="w-6 h-6" />
            {{ action.label }}
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Home, DollarSign, Users, TrendingUp, Search, Calendar, Heart } from 'lucide-vue-next'
import StatCard from './StatCard.vue'
import Button from './Button.vue'

const statsData = ref([
  {
    title: 'Active Listings',
    value: 24,
    subtitle: '4 new this week',
    icon: Home,
    trend: { value: '+12%', isPositive: true }
  },
  {
    title: 'Total Revenue',
    value: '$145,200',
    subtitle: 'This quarter',
    icon: DollarSign,
    trend: { value: '+8%', isPositive: true }
  },
  {
    title: 'Active Clients',
    value: 156,
    subtitle: '12 pending meetings',
    icon: Users,
    trend: { value: '+5%', isPositive: true }
  },
  {
    title: 'Closed Deals',
    value: 8,
    subtitle: 'This month',
    icon: TrendingUp,
    trend: { value: '+15%', isPositive: true }
  }
])

const quickActions = ref([
  {
    label: 'Search Properties',
    icon: Search,
    handler: () => console.log('Search properties')
  },
  {
    label: 'Schedule Tour',
    icon: Calendar,
    handler: () => console.log('Schedule tour')
  },
  {
    label: 'Saved Properties',
    icon: Heart,
    handler: () => console.log('Saved properties')
  }
])

const handleNewListing = () => {
  console.log('New listing clicked')
}

const handleViewAnalytics = () => {
  console.log('View analytics clicked')
}
</script>
```

### 4. Composables for State Management

#### Theme Composable
```javascript
// composables/useTheme.js
import { ref, watchEffect } from 'vue'

const isDark = ref(false)

export function useTheme() {
  const toggleTheme = () => {
    isDark.value = !isDark.value
  }

  const setTheme = (theme) => {
    isDark.value = theme === 'dark'
  }

  watchEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
  })

  return {
    isDark,
    toggleTheme,
    setTheme
  }
}
```

#### API Composable
```javascript
// composables/useApi.js
import { ref } from 'vue'

export function useApi() {
  const loading = ref(false)
  const error = ref(null)

  const fetchData = async (url, options = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetch(url, options)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      return data
    } catch (err) {
      error.value = err.message
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    fetchData
  }
}
```

### 5. Vue Router Integration
```javascript
// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Listings from '../views/Listings.vue'
import Organizations from '../views/Organizations.vue'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard
  },
  {
    path: '/listings',
    name: 'Listings',
    component: Listings
  },
  {
    path: '/organizations',
    name: 'Organizations',
    component: Organizations
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
```

### 6. Sidebar Component with Router
```vue
<!-- Sidebar.vue -->
<template>
  <aside class="re-sidebar" :class="sidebarClass">
    <div class="p-4">
      <div class="flex items-center gap-3 mb-8">
        <div class="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
          <Home class="w-5 h-5 text-white" />
        </div>
        <div v-show="!collapsed">
          <h1 class="font-bold text-lg">RealEstate Pro</h1>
          <p class="text-xs text-muted-foreground">Admin Dashboard</p>
        </div>
      </div>

      <nav class="space-y-2">
        <router-link
          v-for="item in navigationItems"
          :key="item.id"
          :to="item.path"
          class="re-sidebar__nav-item"
          :class="{ 're-sidebar__nav-item--active': $route.path === item.path }"
        >
          <component :is="item.icon" class="re-sidebar__nav-icon" />
          <span v-show="!collapsed">{{ item.label }}</span>
        </router-link>
      </nav>
    </div>

    <button 
      @click="toggleSidebar"
      class="absolute top-4 right-4 p-2 rounded-md hover:bg-accent"
    >
      <ChevronLeft v-if="!collapsed" class="w-4 h-4" />
      <ChevronRight v-else class="w-4 h-4" />
    </button>
  </aside>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Home, Building, FileText, Users, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const collapsed = ref(false)

const navigationItems = ref([
  { id: 'dashboard', label: 'Dashboard', path: '/', icon: Home },
  { id: 'listings', label: 'Listings', path: '/listings', icon: Building },
  { id: 'organizations', label: 'Organizations', path: '/organizations', icon: Users },
  { id: 'transactions', label: 'Transactions', path: '/transactions', icon: FileText }
])

const sidebarClass = computed(() => {
  return collapsed.value ? 're-sidebar--collapsed' : 're-sidebar--expanded'
})

const toggleSidebar = () => {
  collapsed.value = !collapsed.value
}
</script>
```

### 7. Pinia Store (Vue 3 State Management)
```javascript
// stores/dashboard.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useDashboardStore = defineStore('dashboard', () => {
  const stats = ref([])
  const loading = ref(false)
  const error = ref(null)

  const totalRevenue = computed(() => {
    return stats.value.find(stat => stat.title === 'Total Revenue')?.value || 0
  })

  const fetchStats = async () => {
    loading.value = true
    try {
      // Simulate API call
      const response = await fetch('/api/dashboard/stats')
      stats.value = await response.json()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return {
    stats,
    loading,
    error,
    totalRevenue,
    fetchStats
  }
})
```

### 8. Form Components
```vue
<!-- FormInput.vue -->
<template>
  <div class="space-y-2">
    <label v-if="label" class="block text-sm font-medium">{{ label }}</label>
    <input 
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      class="re-input"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
    />
    <p v-if="error" class="text-sm text-red-500">{{ error }}</p>
  </div>
</template>

<script setup>
defineProps({
  modelValue: [String, Number],
  label: String,
  type: { type: String, default: 'text' },
  placeholder: String,
  disabled: Boolean,
  required: Boolean,
  error: String
})

defineEmits(['update:modelValue'])
</script>
```

## Best Practices

1. **Use Composition API**: Leverage Vue 3's Composition API for better code organization
2. **Type Safety with TypeScript**: Add TypeScript for better development experience
3. **Component Composition**: Break down complex components into smaller, reusable pieces
4. **Reactivity**: Use Vue's reactivity system effectively with `ref`, `reactive`, and `computed`
5. **Performance**: Use `v-memo` and `v-once` for optimization when needed

### TypeScript Setup
```typescript
// types/dashboard.ts
export interface StatData {
  title: string
  value: string | number
  subtitle?: string
  icon: any
  trend?: {
    value: string
    isPositive: boolean
  }
}

export interface NavigationItem {
  id: string
  label: string
  path: string
  icon: any
}
```

This Vue.js integration provides the same functionality and design as the React version while following Vue.js best practices and patterns.