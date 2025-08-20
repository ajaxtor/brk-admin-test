# Vanilla JavaScript Integration Guide

## Quick Setup

### 1. Copy Design System Files
Copy these files to your project:
```
src/plugins/real-estate-admin/design-system/tokens.css
src/plugins/real-estate-admin/design-system/components.css
```

### 2. Include Styles in HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Real Estate Admin</title>
    <link rel="stylesheet" href="design-system/tokens.css">
    <link rel="stylesheet" href="design-system/components.css">
    <link rel="stylesheet" href="https://unpkg.com/lucide@latest/dist/umd/lucide.js">
</head>
<body>
    <div id="app"></div>
    <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
    <script src="js/app.js"></script>
</body>
</html>
```

### 3. Create JavaScript Components

#### Component Base Class
```javascript
// js/components/Component.js
class Component {
  constructor(selector, props = {}) {
    this.element = typeof selector === 'string' ? document.querySelector(selector) : selector;
    this.props = props;
    this.state = {};
    this.init();
  }

  init() {
    this.render();
    this.bindEvents();
  }

  render() {
    // Override in child classes
  }

  bindEvents() {
    // Override in child classes
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.render();
  }

  createElement(tag, className = '', innerHTML = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (innerHTML) element.innerHTML = innerHTML;
    return element;
  }
}
```

#### StatCard Component
```javascript
// js/components/StatCard.js
class StatCard extends Component {
  constructor(container, props) {
    super(container, props);
  }

  render() {
    const { title, value, subtitle, iconName, trend, variant = 'modern' } = this.props;
    
    const cardClass = this.getCardClass(variant);
    const trendClass = trend ? (trend.isPositive ? 're-stat-card__trend--positive' : 're-stat-card__trend--negative') : '';
    
    this.element.innerHTML = `
      <div class="re-card re-stat-card ${cardClass}">
        <div class="re-card__content">
          <div class="flex items-start justify-between">
            <div class="flex-1 space-y-3">
              <div class="flex items-center gap-3">
                <div class="re-stat-card__icon">
                  <i data-lucide="${iconName}" class="w-6 h-6 text-white"></i>
                </div>
                <div>
                  <p class="re-stat-card__title">${title}</p>
                  <div class="flex items-baseline gap-3">
                    <h3 class="re-stat-card__value">${value}</h3>
                    ${trend ? `
                      <div class="re-stat-card__trend ${trendClass}">
                        <i data-lucide="${trend.isPositive ? 'trending-up' : 'trending-down'}" class="w-3 h-3"></i>
                        ${trend.value}
                      </div>
                    ` : ''}
                  </div>
                </div>
              </div>
              ${subtitle ? `<p class="text-sm text-muted-foreground font-medium pl-15">${subtitle}</p>` : ''}
            </div>
          </div>
          <div class="re-stat-card__footer"></div>
        </div>
      </div>
    `;

    // Initialize Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  getCardClass(variant) {
    switch (variant) {
      case 'gradient':
        return 're-card--gradient';
      case 'modern':
        return 're-card--modern';
      default:
        return 're-card--hover';
    }
  }
}
```

#### Button Component
```javascript
// js/components/Button.js
class Button extends Component {
  constructor(container, props) {
    super(container, props);
  }

  render() {
    const { text, variant = 'primary', size = 'md', disabled = false, onClick } = this.props;
    const buttonClass = `re-button re-button--${variant} re-button--${size}`;
    
    this.element.innerHTML = `
      <button class="${buttonClass}" ${disabled ? 'disabled' : ''}>${text}</button>
    `;

    if (onClick && !disabled) {
      this.element.querySelector('button').addEventListener('click', onClick);
    }
  }
}
```

#### Dashboard Component
```javascript
// js/components/Dashboard.js
class Dashboard extends Component {
  constructor(container) {
    super(container);
    this.statsData = [
      {
        title: 'Active Listings',
        value: 24,
        subtitle: '4 new this week',
        iconName: 'home',
        trend: { value: '+12%', isPositive: true }
      },
      {
        title: 'Total Revenue',
        value: '$145,200',
        subtitle: 'This quarter',
        iconName: 'dollar-sign',
        trend: { value: '+8%', isPositive: true }
      },
      {
        title: 'Active Clients',
        value: 156,
        subtitle: '12 pending meetings',
        iconName: 'users',
        trend: { value: '+5%', isPositive: true }
      },
      {
        title: 'Closed Deals',
        value: 8,
        subtitle: 'This month',
        iconName: 'trending-up',
        trend: { value: '+15%', isPositive: true }
      }
    ];
  }

  render() {
    this.element.innerHTML = `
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
                <button class="re-button re-button--secondary re-button--md" id="new-listing-btn">New Listing</button>
                <button class="re-button re-button--outline re-button--md" id="view-analytics-btn">View Analytics</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="stats-grid">
        </div>

        <!-- Quick Actions -->
        <div class="re-card">
          <div class="re-card__header">
            <h2 class="re-card__title">Quick Actions</h2>
            <p class="re-card__description">Common tasks and shortcuts</p>
          </div>
          <div class="re-card__content">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4" id="quick-actions">
              <button class="re-button re-button--outline h-20 flex flex-col items-center justify-center gap-2">
                <i data-lucide="search" class="w-6 h-6"></i>
                Search Properties
              </button>
              <button class="re-button re-button--outline h-20 flex flex-col items-center justify-center gap-2">
                <i data-lucide="calendar" class="w-6 h-6"></i>
                Schedule Tour
              </button>
              <button class="re-button re-button--outline h-20 flex flex-col items-center justify-center gap-2">
                <i data-lucide="heart" class="w-6 h-6"></i>
                Saved Properties
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.renderStats();
    this.bindEvents();

    // Initialize Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  renderStats() {
    const statsGrid = this.element.querySelector('#stats-grid');
    
    this.statsData.forEach(stat => {
      const statContainer = document.createElement('div');
      statsGrid.appendChild(statContainer);
      new StatCard(statContainer, stat);
    });
  }

  bindEvents() {
    const newListingBtn = this.element.querySelector('#new-listing-btn');
    const viewAnalyticsBtn = this.element.querySelector('#view-analytics-btn');

    if (newListingBtn) {
      newListingBtn.addEventListener('click', () => {
        console.log('New listing clicked');
        this.showNotification('New listing form opened', 'success');
      });
    }

    if (viewAnalyticsBtn) {
      viewAnalyticsBtn.addEventListener('click', () => {
        console.log('View analytics clicked');
        this.showNotification('Analytics dashboard opened', 'info');
      });
    }
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
      <div class="flex items-center gap-3 p-4 rounded-lg border">
        <i data-lucide="${type === 'success' ? 'check-circle' : 'info'}" class="w-5 h-5"></i>
        <span>${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
}
```

#### Sidebar Component
```javascript
// js/components/Sidebar.js
class Sidebar extends Component {
  constructor(container) {
    super(container);
    this.state = { collapsed: false, activeItem: 'dashboard' };
    this.navigationItems = [
      { id: 'dashboard', label: 'Dashboard', iconName: 'home' },
      { id: 'listings', label: 'Listings', iconName: 'building' },
      { id: 'organizations', label: 'Organizations', iconName: 'users' },
      { id: 'transactions', label: 'Transactions', iconName: 'file-text' }
    ];
  }

  render() {
    const { collapsed, activeItem } = this.state;
    const sidebarClass = collapsed ? 're-sidebar--collapsed' : 're-sidebar--expanded';

    this.element.innerHTML = `
      <aside class="re-sidebar ${sidebarClass}">
        <div class="p-4">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <i data-lucide="home" class="w-5 h-5 text-white"></i>
            </div>
            ${!collapsed ? `
              <div>
                <h1 class="font-bold text-lg">RealEstate Pro</h1>
                <p class="text-xs text-muted-foreground">Admin Dashboard</p>
              </div>
            ` : ''}
          </div>

          <nav class="space-y-2" id="navigation">
            ${this.navigationItems.map(item => `
              <a href="#" 
                 class="re-sidebar__nav-item ${activeItem === item.id ? 're-sidebar__nav-item--active' : ''}"
                 data-item-id="${item.id}">
                <i data-lucide="${item.iconName}" class="re-sidebar__nav-icon"></i>
                ${!collapsed ? `<span>${item.label}</span>` : ''}
              </a>
            `).join('')}
          </nav>
        </div>

        <button id="toggle-sidebar" class="absolute top-4 right-4 p-2 rounded-md hover:bg-accent">
          <i data-lucide="${collapsed ? 'chevron-right' : 'chevron-left'}" class="w-4 h-4"></i>
        </button>
      </aside>
    `;

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  bindEvents() {
    const toggleBtn = this.element.querySelector('#toggle-sidebar');
    const navItems = this.element.querySelectorAll('[data-item-id]');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        this.setState({ collapsed: !this.state.collapsed });
      });
    }

    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const itemId = item.dataset.itemId;
        this.setState({ activeItem: itemId });
        
        // Emit custom event for route change
        const event = new CustomEvent('navigate', { detail: { section: itemId } });
        document.dispatchEvent(event);
      });
    });
  }
}
```

### 4. Main Application
```javascript
// js/app.js
class RealEstateApp {
  constructor() {
    this.currentSection = 'dashboard';
    this.init();
  }

  init() {
    this.createLayout();
    this.initializeComponents();
    this.bindGlobalEvents();
    this.initializeTheme();
  }

  createLayout() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="min-h-screen bg-background flex">
        <div id="sidebar"></div>
        <div class="flex-1 flex flex-col">
          <header id="header" class="border-b bg-card p-4">
            <div class="flex items-center justify-between">
              <h1 class="text-xl font-semibold">Real Estate Admin</h1>
              <div class="flex items-center gap-4">
                <button id="theme-toggle" class="re-button re-button--ghost re-button--sm">
                  <i data-lucide="sun" class="w-4 h-4"></i>
                </button>
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 bg-gradient-primary rounded-full"></div>
                  <span class="text-sm font-medium">Sarah Johnson</span>
                </div>
              </div>
            </div>
          </header>
          <main id="main-content" class="flex-1 overflow-y-auto">
          </main>
        </div>
      </div>
    `;
  }

  initializeComponents() {
    // Initialize sidebar
    this.sidebar = new Sidebar(document.getElementById('sidebar'));
    
    // Initialize main content
    this.loadSection(this.currentSection);

    // Initialize Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  bindGlobalEvents() {
    // Listen for navigation events
    document.addEventListener('navigate', (e) => {
      this.loadSection(e.detail.section);
    });

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        this.toggleTheme();
      });
    }
  }

  loadSection(section) {
    this.currentSection = section;
    const mainContent = document.getElementById('main-content');
    
    switch (section) {
      case 'dashboard':
        new Dashboard(mainContent);
        break;
      case 'listings':
        this.loadListings(mainContent);
        break;
      case 'organizations':
        this.loadOrganizations(mainContent);
        break;
      case 'transactions':
        this.loadTransactions(mainContent);
        break;
      default:
        new Dashboard(mainContent);
    }
  }

  loadListings(container) {
    container.innerHTML = `
      <div class="p-6">
        <h1 class="text-2xl font-bold mb-6">Property Listings</h1>
        <div class="re-card">
          <div class="re-card__content">
            <p>Listings content will be loaded here...</p>
          </div>
        </div>
      </div>
    `;
  }

  loadOrganizations(container) {
    container.innerHTML = `
      <div class="p-6">
        <h1 class="text-2xl font-bold mb-6">Organizations</h1>
        <div class="re-card">
          <div class="re-card__content">
            <p>Organizations content will be loaded here...</p>
          </div>
        </div>
      </div>
    `;
  }

  loadTransactions(container) {
    container.innerHTML = `
      <div class="p-6">
        <h1 class="text-2xl font-bold mb-6">Transactions</h1>
        <div class="re-card">
          <div class="re-card__content">
            <p>Transactions content will be loaded here...</p>
          </div>
        </div>
      </div>
    `;
  }

  initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update theme toggle icon
    const themeIcon = document.querySelector('#theme-toggle i');
    if (themeIcon) {
      themeIcon.setAttribute('data-lucide', newTheme === 'dark' ? 'moon' : 'sun');
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new RealEstateApp();
});
```

### 5. Additional Utilities
```javascript
// js/utils/api.js
class ApiClient {
  constructor(baseUrl = '/api') {
    this.baseUrl = baseUrl;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  get(endpoint) {
    return this.request(endpoint);
  }

  post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE',
    });
  }
}

// Usage
const api = new ApiClient();
```

### 6. CSS Grid Utilities
```css
/* css/utilities.css */
.grid {
  display: grid;
}

.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }

@media (min-width: 768px) {
  .md\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .md\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (min-width: 1024px) {
  .lg\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

.gap-4 { gap: var(--re-space-4); }
.gap-6 { gap: var(--re-space-6); }

.space-y-6 > * + * { margin-top: var(--re-space-6); }
.space-x-3 > * + * { margin-left: var(--re-space-3); }

.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.justify-center { justify-content: center; }

.p-4 { padding: var(--re-space-4); }
.p-6 { padding: var(--re-space-6); }
.mb-2 { margin-bottom: var(--re-space-2); }
.mb-6 { margin-bottom: var(--re-space-6); }
.mb-8 { margin-bottom: var(--re-space-8); }

.text-xs { font-size: var(--re-text-xs); }
.text-sm { font-size: var(--re-text-sm); }
.text-lg { font-size: var(--re-text-lg); }
.text-xl { font-size: var(--re-text-xl); }
.text-2xl { font-size: var(--re-text-2xl); }
.text-3xl { font-size: var(--re-text-3xl); }

.font-medium { font-weight: var(--re-font-medium); }
.font-semibold { font-weight: var(--re-font-semibold); }
.font-bold { font-weight: var(--re-font-bold); }
```

This vanilla JavaScript implementation provides the same functionality as the React and Vue versions while using only standard web technologies. It's perfect for projects that need to avoid framework dependencies or integrate with existing vanilla JavaScript applications.