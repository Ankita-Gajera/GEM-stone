/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface LuxuryCardProps extends React.ComponentPropsWithoutRef<typeof Card> {
  variant?: "default" | "premium" | "accent";
  children: React.ReactNode;
}

export function LuxuryCard({
  className,
  variant = "default",
  children,
  ...props
}: LuxuryCardProps) {
  return (
    <Card
      className={cn(
        "overflow-hidden transition-all duration-300",
        variant === "premium" && "border border-primary/30 luxury-shadow",
        variant === "accent" && "border border-accent/30",
        className
      )}
      {...props}
    >
      {children}
    </Card>
  );
}

export function LuxuryCardHeader({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CardHeader>) {
  return <CardHeader className={cn("px-6", className)} {...props} />;
}

export function LuxuryCardTitle({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CardTitle>) {
  return <CardTitle className={cn("text-xl tracking-tight", className)} {...props} />;
}

export function LuxuryCardDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CardDescription>) {
  return <CardDescription className={cn("text-sm", className)} {...props} />;
}

export function LuxuryCardContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CardContent>) {
  return <CardContent className={cn("px-6", className)} {...props} />;
}

export function LuxuryCardFooter({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CardFooter>) {
  return (
    <CardFooter
      className={cn("flex items-center justify-between px-6 py-4 border-t border-border/40", className)}
      {...props}
    />
  );
}