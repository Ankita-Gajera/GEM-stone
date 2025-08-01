/**
 * Professional Card Components for Enhanced UI
 */

import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ProfessionalCardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  badge?: string;
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
  className?: string;
  headerClassName?: string;
}

export function ProfessionalCard({
  children,
  title,
  subtitle,
  icon,
  badge,
  badgeVariant = 'default',
  className,
  headerClassName
}: ProfessionalCardProps) {
  return (
    <Card className={cn("bg-gradient-to-br from-background to-background/95 border border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300", className)}>
      {(title || subtitle || icon || badge) && (
        <div className={cn("p-6 border-b border-primary/10", headerClassName)}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {icon && <div className="text-primary">{icon}</div>}
              <div>
                {title && (
                  <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                )}
                {subtitle && (
                  <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
                )}
              </div>
            </div>
            {badge && (
              <Badge variant={badgeVariant} className="text-xs">
                {badge}
              </Badge>
            )}
          </div>
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </Card>
  );
}

interface StatsCardProps {
  title: string;
  value: string;
  change?: number;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
}

export function StatsCard({
  title,
  value,
  change,
  icon,
  trend = 'neutral',
  className
}: StatsCardProps) {
  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-green-500';
      case 'down': return 'text-red-500';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <Card className={cn("p-6 bg-gradient-to-br from-background to-muted/20 border border-primary/10 hover:border-primary/30 transition-all duration-300", className)}>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          {change !== undefined && (
            <p className={cn("text-xs font-medium", getTrendColor())}>
              {change > 0 ? '+' : ''}{change}%
            </p>
          )}
        </div>
        {icon && (
          <div className="text-primary opacity-70">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function FeatureCard({
  title,
  description,
  icon,
  action,
  className
}: FeatureCardProps) {
  return (
    <Card className={cn("p-6 bg-gradient-to-br from-background via-background to-muted/10 border border-primary/15 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group", className)}>
      <div className="space-y-4">
        {icon && (
          <div className="text-primary group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
        )}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
        {action && (
          <div className="pt-2">
            {action}
          </div>
        )}
      </div>
    </Card>
  );
}