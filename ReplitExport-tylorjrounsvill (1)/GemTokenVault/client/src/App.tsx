import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Landing from "@/pages/landing";
import Auth from "@/pages/auth";
import Dashboard from "@/pages/dashboard";
import SubmitGemstone from "@/pages/submit-gemstone";
import NFTMinting from "@/pages/nft-minting";
import Marketplace from "@/pages/marketplace";
import JewelryDesigner from "@/pages/jewelry-designer";
import Achievements from "@/pages/achievements";
import Academy from "@/pages/academy";
import Social from "@/pages/social";
import Portfolio from "@/pages/portfolio";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/auth" component={Auth} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/submit-gemstone" component={SubmitGemstone} />
      <Route path="/nft-minting" component={NFTMinting} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/jewelry-designer" component={JewelryDesigner} />
      <Route path="/achievements" component={Achievements} />
      <Route path="/academy" component={Academy} />
      <Route path="/social" component={Social} />
      <Route path="/portfolio" component={Portfolio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
