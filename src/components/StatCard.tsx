import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  className?: string;
  variant?: 'default' | 'gradient' | 'modern';
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend, 
  className,
  variant = 'modern'
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'gradient':
        return "re-card--gradient border-0 shadow-colored";
      case 'modern':
        return "re-card--modern";
      default:
        return "re-card--hover";
    }
  };

  return (
    <Card className={cn(getVariantStyles(), "group", className)}>
      <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="re-stat-card__icon">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="re-stat-card__title">
                      {title}
                    </p>
                    <div className="flex items-baseline gap-3">
                      <h3 className="re-stat-card__value">
                        {value}
                      </h3>
                      {trend && (
                        <div className={cn(
                          "re-stat-card__trend",
                          trend.isPositive 
                            ? "re-stat-card__trend--positive" 
                            : "re-stat-card__trend--negative"
                        )}>
                          {trend.isPositive ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : (
                            <TrendingDown className="w-3 h-3" />
                          )}
                          {trend.value}
                        </div>
                      )}
                    </div>
                  </div>
            </div>
            
            {subtitle && (
              <p className="text-sm text-muted-foreground font-medium pl-15">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        
        <div className="re-stat-card__footer" />
      </CardContent>
    </Card>
  );
};

export default StatCard;