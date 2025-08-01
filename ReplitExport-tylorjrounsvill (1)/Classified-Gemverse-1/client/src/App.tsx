/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Marketplace from "@/pages/Marketplace";
import Metaverse from "@/pages/Metaverse";
import Certification from "@/pages/Certification";
import Charts from "@/pages/Charts";
import StakingLoans from "@/pages/StakingLoans";
import InventoryTools from "@/pages/InventoryTools";
import Courses from "@/pages/Courses";
import Auth from "@/pages/Auth";
import PricingTools from "@/pages/PricingTools";
import Settings from "@/pages/Settings";
import AppLayout from "@/components/layouts/AppLayout";
import ColorPickerTester from "@/components/debug/ColorPickerTester";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/metaverse" component={Metaverse} />
      <Route path="/certification" component={Certification} />
      <Route path="/charts" component={Charts} />
      <Route path="/staking-loans" component={StakingLoans} />
      <Route path="/inventory" component={InventoryTools} />
      <Route path="/pricing-tools" component={PricingTools} />
      <Route path="/settings" component={Settings} />
      <Route path="/courses" component={Courses} />
      <Route path="/auth" component={Auth} />
      <Route path="/debug/color-picker" component={ColorPickerTester} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AppLayout>
          <Router />
        </AppLayout>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
