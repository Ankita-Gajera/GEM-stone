/**
 * Enhanced Navigation Components for Better UX
 */

import React from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface NavGroup {
  title: string;
  description: string;
  icon: React.ReactNode;
  links: {
    href: string;
    label: string;
    description: string;
    badge?: string;
    isNew?: boolean;
  }[];
}

interface EnhancedNavigationProps {
  navGroups: NavGroup[];
  className?: string;
}

export function EnhancedNavigation({ navGroups, className }: EnhancedNavigationProps) {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", className)}>
      {navGroups.map((group, index) => (
        <Card key={index} className="p-6 bg-gradient-to-br from-background to-muted/20 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="text-primary">
                {group.icon}
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{group.title}</h3>
                <p className="text-sm text-muted-foreground">{group.description}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {group.links.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div className={cn(
                    "p-3 rounded-lg transition-all duration-200 cursor-pointer group",
                    isActive(link.href) 
                      ? "bg-primary/10 border-l-2 border-primary text-primary" 
                      : "hover:bg-muted/50 text-foreground/80 hover:text-foreground"
                  )}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{link.label}</span>
                          {link.isNew && (
                            <Badge variant="secondary" className="text-xs px-1.5 py-0.5">New</Badge>
                          )}
                          {link.badge && (
                            <Badge variant="outline" className="text-xs px-1.5 py-0.5">{link.badge}</Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 group-hover:text-foreground/70 transition-colors">
                          {link.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

interface QuickActionProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href?: string;
  action?: () => void;
  variant?: 'default' | 'primary' | 'secondary';
  className?: string;
}

export function QuickAction({ 
  title, 
  description, 
  icon, 
  href, 
  action, 
  variant = 'default',
  className 
}: QuickActionProps) {
  const content = (
    <Card className={cn(
      "p-6 cursor-pointer transition-all duration-300 hover:shadow-lg group",
      variant === 'primary' && "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30 hover:border-primary/50",
      variant === 'secondary' && "bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/30 hover:border-secondary/50",
      variant === 'default' && "bg-gradient-to-br from-background to-muted/10 border-border hover:border-primary/30",
      className
    )}>
      <div className="flex items-start gap-4">
        <div className={cn(
          "p-3 rounded-lg transition-transform duration-300 group-hover:scale-110",
          variant === 'primary' && "bg-primary/20 text-primary",
          variant === 'secondary' && "bg-secondary/20 text-secondary-foreground",
          variant === 'default' && "bg-muted text-foreground"
        )}>
          {icon}
        </div>
        <div className="flex-1 space-y-1">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );

  if (href) {
    return (
      <Link href={href}>
        {content}
      </Link>
    );
  }

  return (
    <div onClick={action}>
      {content}
    </div>
  );
}