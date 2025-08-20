# Angular Integration Guide

## Quick Setup

### 1. Copy Design System Files
Copy these files to your Angular project:
```
src/plugins/real-estate-admin/design-system/tokens.css
src/plugins/real-estate-admin/design-system/components.css
```

### 2. Import Styles in Angular
Add to your `angular.json` or `styles.scss`:
```scss
@import 'path/to/tokens.css';
@import 'path/to/components.css';
```

### 3. Create Angular Components

#### Stat Card Component
```typescript
// stat-card.component.ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  template: `
    <div class="re-card re-stat-card" [ngClass]="cardClass">
      <div class="re-card__content">
        <div class="flex items-start justify-between">
          <div class="flex-1 space-y-3">
            <div class="flex items-center gap-3">
              <div class="re-stat-card__icon">
                <i [class]="iconClass"></i>
              </div>
              <div>
                <p class="re-stat-card__title">{{ title }}</p>
                <div class="flex items-baseline gap-3">
                  <h3 class="re-stat-card__value">{{ value }}</h3>
                  <div *ngIf="trend" 
                       class="re-stat-card__trend"
                       [ngClass]="trend.isPositive ? 're-stat-card__trend--positive' : 're-stat-card__trend--negative'">
                    <i [class]="trend.isPositive ? 'icon-trending-up' : 'icon-trending-down'"></i>
                    {{ trend.value }}
                  </div>
                </div>
              </div>
            </div>
            <p *ngIf="subtitle" class="text-sm text-muted-foreground font-medium pl-15">
              {{ subtitle }}
            </p>
          </div>
        </div>
        <div class="re-stat-card__footer"></div>
      </div>
    </div>
  `,
  styleUrls: ['./stat-card.component.scss']
})
export class StatCardComponent {
  @Input() title!: string;
  @Input() value!: string | number;
  @Input() subtitle?: string;
  @Input() iconClass!: string;
  @Input() trend?: { value: string; isPositive: boolean };
  @Input() variant: 'default' | 'gradient' | 'modern' = 'modern';

  get cardClass(): string {
    switch (this.variant) {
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
```typescript
// button.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-button',
  template: `
    <button 
      class="re-button"
      [ngClass]="buttonClasses"
      [disabled]="disabled"
      (click)="onClick.emit($event)">
      <ng-content></ng-content>
    </button>
  `
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() disabled = false;
  @Output() onClick = new EventEmitter<Event>();

  get buttonClasses(): string {
    return `re-button--${this.variant} re-button--${this.size}`;
  }
}
```

#### Dashboard Component
```typescript
// dashboard.component.ts
import { Component } from '@angular/core';

interface StatData {
  title: string;
  value: string | number;
  subtitle?: string;
  iconClass: string;
  trend?: { value: string; isPositive: boolean };
}

@Component({
  selector: 'app-dashboard',
  template: `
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
              <app-button variant="secondary">New Listing</app-button>
              <app-button variant="outline">View Analytics</app-button>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <app-stat-card
          *ngFor="let stat of statsData"
          [title]="stat.title"
          [value]="stat.value"
          [subtitle]="stat.subtitle"
          [iconClass]="stat.iconClass"
          [trend]="stat.trend">
        </app-stat-card>
      </div>
    </div>
  `
})
export class DashboardComponent {
  statsData: StatData[] = [
    {
      title: 'Active Listings',
      value: 24,
      subtitle: '4 new this week',
      iconClass: 'icon-home',
      trend: { value: '+12%', isPositive: true }
    },
    {
      title: 'Total Revenue',
      value: '$145,200',
      subtitle: 'This quarter',
      iconClass: 'icon-dollar-sign',
      trend: { value: '+8%', isPositive: true }
    },
    {
      title: 'Active Clients',
      value: 156,
      subtitle: '12 pending meetings',
      iconClass: 'icon-users',
      trend: { value: '+5%', isPositive: true }
    },
    {
      title: 'Closed Deals',
      value: 8,
      subtitle: 'This month',
      iconClass: 'icon-trending-up',
      trend: { value: '+15%', isPositive: true }
    }
  ];
}
```

### 4. Module Setup
```typescript
// app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { StatCardComponent } from './components/stat-card/stat-card.component';
import { ButtonComponent } from './components/button/button.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    StatCardComponent,
    ButtonComponent
  ],
  imports: [
    BrowserModule,
    CommonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

### 5. Icon Integration
For icons, you can use:
- **Angular Material Icons**: `npm install @angular/material`
- **Lucide Angular**: `npm install lucide-angular`
- **Font Awesome**: `npm install @fortawesome/angular-fontawesome`

Example with Lucide Angular:
```typescript
import { LucideAngularModule, Home, DollarSign, Users, TrendingUp } from 'lucide-angular';

@NgModule({
  imports: [
    LucideAngularModule.pick({ Home, DollarSign, Users, TrendingUp })
  ]
})
```

### 6. Responsive Grid Classes
Add Tailwind CSS or create custom responsive utilities:
```scss
// custom-grid.scss
.grid {
  display: grid;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

@media (min-width: 768px) {
  .md\:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .lg\:grid-cols-4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.gap-6 {
  gap: var(--re-space-6);
}

.space-y-6 > * + * {
  margin-top: var(--re-space-6);
}

.space-x-3 > * + * {
  margin-left: var(--re-space-3);
}
```

## Advanced Features

### Theme Switching
```typescript
// theme.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private isDark = false;

  toggleTheme(): void {
    this.isDark = !this.isDark;
    document.documentElement.setAttribute('data-theme', this.isDark ? 'dark' : 'light');
  }

  setTheme(theme: 'light' | 'dark'): void {
    this.isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  }
}
```

### Form Components
```typescript
// form-input.component.ts
@Component({
  selector: 'app-form-input',
  template: `
    <div class="space-y-2">
      <label *ngIf="label" class="block text-sm font-medium">{{ label }}</label>
      <input 
        class="re-input"
        [type]="type"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [(ngModel)]="value"
        (ngModelChange)="onValueChange.emit($event)">
    </div>
  `
})
export class FormInputComponent {
  @Input() label?: string;
  @Input() type = 'text';
  @Input() placeholder?: string;
  @Input() disabled = false;
  @Input() value = '';
  @Output() onValueChange = new EventEmitter<string>();
}
```

## Best Practices

1. **Use CSS Custom Properties**: Always use the design tokens instead of hardcoded values
2. **Component Composition**: Break down complex components into smaller, reusable pieces
3. **Type Safety**: Define interfaces for all data structures
4. **Accessibility**: Add proper ARIA labels and keyboard navigation
5. **Performance**: Use OnPush change detection strategy for better performance

```typescript
@Component({
  selector: 'app-stat-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // ... rest of component
})
```

This setup provides a complete, framework-agnostic real estate admin dashboard that works seamlessly with Angular while maintaining all the design consistency and functionality of the original React version.