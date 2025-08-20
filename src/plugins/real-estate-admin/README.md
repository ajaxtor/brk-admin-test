# Real Estate Admin Plugin

A comprehensive, framework-agnostic real estate administration dashboard that can be easily integrated into any project using React, Angular, Vue.js, or Vanilla JavaScript.

## 🚀 Features

- **Framework Agnostic**: Works with React, Angular, Vue.js, and Vanilla JavaScript
- **Modern Design System**: Beautiful, consistent UI components with design tokens
- **Responsive**: Mobile-first responsive design
- **Dark Mode**: Built-in theme switching capability
- **TypeScript Ready**: Full TypeScript support where applicable
- **Customizable**: Easy to theme and customize for your brand
- **Performance Optimized**: Minimal bundle size and optimal rendering

## 📁 Project Structure

```
src/plugins/real-estate-admin/
├── design-system/
│   ├── tokens.css           # Design tokens (colors, spacing, typography)
│   └── components.css       # Component styles
├── framework-guides/
│   ├── ANGULAR_INTEGRATION.md
│   ├── VUE_INTEGRATION.md
│   └── VANILLA_JS_INTEGRATION.md
├── components/
│   └── react/               # React-specific components
├── types/
│   └── index.ts            # TypeScript definitions
└── README.md               # This file
```

## 🎨 Design System

The plugin includes a comprehensive design system with:

- **CSS Custom Properties**: Framework-agnostic design tokens
- **Color Palette**: Semantic color system with dark mode support
- **Typography Scale**: Consistent font sizes and weights
- **Spacing System**: Logical spacing scale
- **Component Classes**: Ready-to-use component styles

### Key Design Tokens

```css
/* Colors */
--re-primary: 217 91% 60%;
--re-success: 142 76% 36%;
--re-warning: 45 93% 47%;
--re-error: 0 84% 60%;

/* Typography */
--re-text-sm: 0.875rem;
--re-text-base: 1rem;
--re-text-lg: 1.125rem;

/* Spacing */
--re-space-4: 1rem;
--re-space-6: 1.5rem;
--re-space-8: 2rem;
```

## 🚀 Quick Start

### 1. Copy Files
Copy the design system files to your project:
```
design-system/tokens.css
design-system/components.css
```

### 2. Choose Your Framework

#### React
```jsx
import StatCard from './components/StatCard';

<StatCard
  title="Active Listings"
  value={24}
  subtitle="4 new this week"
  icon={Home}
  trend={{ value: '+12%', isPositive: true }}
/>
```

#### Angular
```typescript
<app-stat-card
  title="Active Listings"
  [value]="24"
  subtitle="4 new this week"
  iconClass="icon-home"
  [trend]="{ value: '+12%', isPositive: true }">
</app-stat-card>
```

#### Vue.js
```vue
<StatCard
  title="Active Listings"
  :value="24"
  subtitle="4 new this week"
  :icon="Home"
  :trend="{ value: '+12%', isPositive: true }"
/>
```

#### Vanilla JavaScript
```javascript
new StatCard(container, {
  title: 'Active Listings',
  value: 24,
  subtitle: '4 new this week',
  iconName: 'home',
  trend: { value: '+12%', isPositive: true }
});
```

## 📚 Component Library

### StatCard
Displays key metrics with optional trend indicators.

**Props:**
- `title`: string - Card title
- `value`: string | number - Main value to display
- `subtitle`: string (optional) - Additional context
- `icon`: Component/string - Icon to display
- `trend`: object (optional) - Trend data with value and direction
- `variant`: 'default' | 'gradient' | 'modern' - Visual style

### Button
Flexible button component with multiple variants.

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost'
- `size`: 'sm' | 'md' | 'lg'
- `disabled`: boolean
- `onClick`: function

### Card
Container component for organizing content.

**Props:**
- `variant`: 'default' | 'hover' | 'modern' | 'gradient'

## 🎨 Customization

### Theme Customization
Override CSS custom properties to match your brand:

```css
:root {
  --re-primary: 240 100% 50%;  /* Your brand blue */
  --re-success: 120 60% 50%;   /* Your success green */
  /* ... other tokens */
}
```

### Component Styling
Use CSS classes to customize components:

```css
.re-stat-card {
  border-radius: 16px; /* Custom border radius */
}

.re-button--primary {
  background: linear-gradient(45deg, #your-color-1, #your-color-2);
}
```

## 🌙 Dark Mode

The plugin includes built-in dark mode support. Toggle themes by setting the `data-theme` attribute:

```javascript
// Light mode
document.documentElement.setAttribute('data-theme', 'light');

// Dark mode
document.documentElement.setAttribute('data-theme', 'dark');
```

## 📱 Responsive Design

All components are built with mobile-first responsive design:

```css
/* Mobile first */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

## 🔧 Framework-Specific Setup

### React Setup
1. Install dependencies: `npm install lucide-react`
2. Copy React components from `components/react/`
3. Import and use components

### Angular Setup
1. Install dependencies: `npm install lucide-angular`
2. Follow the Angular integration guide
3. Create Angular components using the provided templates

### Vue Setup
1. Install dependencies: `npm install lucide-vue-next`
2. Follow the Vue integration guide
3. Create Vue components using the provided templates

### Vanilla JS Setup
1. Include Lucide icons: `<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>`
2. Follow the Vanilla JS integration guide
3. Use the class-based component system

## 🧪 Testing

### React Testing
```jsx
import { render, screen } from '@testing-library/react';
import StatCard from './StatCard';

test('renders stat card', () => {
  render(<StatCard title="Test" value={100} icon={Home} />);
  expect(screen.getByText('Test')).toBeInTheDocument();
});
```

### Angular Testing
```typescript
describe('StatCardComponent', () => {
  it('should render', () => {
    const fixture = TestBed.createComponent(StatCardComponent);
    fixture.componentInstance.title = 'Test';
    fixture.componentInstance.value = 100;
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Test');
  });
});
```

## 📋 API Integration

The plugin includes interfaces for common real estate data:

```typescript
interface PropertyListing {
  id: string;
  title: string;
  price: number;
  address: string;
  type: 'house' | 'apartment' | 'condo';
  status: 'active' | 'pending' | 'sold';
  images: string[];
}

interface Organization {
  id: string;
  name: string;
  type: string;
  address: string;
  contact: string;
  email: string;
  memberCount: number;
}
```

## 🚀 Performance

- **Minimal Bundle Size**: Core CSS is ~15KB gzipped
- **Tree Shakeable**: Import only the components you need
- **Optimized Animations**: Hardware-accelerated CSS animations
- **Responsive Images**: Lazy loading support built-in

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test across all supported frameworks
5. Submit a pull request

## 📄 License

MIT License - feel free to use in commercial and personal projects.

## 🆘 Support

For framework-specific integration help, see:
- [Angular Integration Guide](./framework-guides/ANGULAR_INTEGRATION.md)
- [Vue Integration Guide](./framework-guides/VUE_INTEGRATION.md)
- [Vanilla JS Integration Guide](./framework-guides/VANILLA_JS_INTEGRATION.md)

For issues or questions, please create an issue in the repository.