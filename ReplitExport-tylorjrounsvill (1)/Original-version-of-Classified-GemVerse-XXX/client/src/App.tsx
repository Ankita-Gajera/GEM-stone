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

import Certification from "@/pages/Certification";
import Charts from "@/pages/Charts";
import Staking from "@/pages/Staking";
import Metaverse from "@/pages/Metaverse";
import Loans from "@/pages/Loans";
import JewelryDesigner from "@/pages/JewelryDesigner";
import CustomStores from "@/pages/CustomStores";
import PrivateInventory from "@/pages/PrivateInventory";
import ProTools from "@/pages/ProTools";
import AppLayout from "@/components/layouts/AppLayout";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/certification" component={Certification} />
      <Route path="/inventory" component={PrivateInventory} />
      <Route path="/staking" component={Staking} />
      <Route path="/metaverse" component={Metaverse} />
      <Route path="/jewelry-designer" component={JewelryDesigner} />
      <Route path="/stores" component={CustomStores} />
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
