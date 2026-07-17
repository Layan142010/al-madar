import { Route, Switch, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AppProvider } from '@/store/AppProvider';
import { MobileShell } from '@/components/layout/MobileShell';
import { BottomNav } from '@/components/layout/BottomNav';

import Welcome from '@/pages/Welcome';
import Register from '@/pages/Register';
import Verify from '@/pages/Verify';
import Connect from '@/pages/Connect';
import Consent from '@/pages/Consent';
import Redirect from '@/pages/Redirect';
import Home from '@/pages/Home';
import Solution from '@/pages/Solution';
import Accounts from '@/pages/Accounts';
import Transactions from '@/pages/Transactions';
import Advisor from '@/pages/Advisor';
import More from '@/pages/More';
import About from '@/pages/About';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

function Router() {
  return (
    <MobileShell>
      <Switch>
        <Route path="/" component={Welcome} />
        <Route path="/register" component={Register} />
        <Route path="/verify" component={Verify} />
        <Route path="/connect" component={Connect} />
        <Route path="/consent" component={Consent} />
        <Route path="/redirect" component={Redirect} />
        <Route path="/home" component={Home} />
        <Route path="/solution" component={Solution} />
        <Route path="/accounts" component={Accounts} />
        <Route path="/transactions" component={Transactions} />
        <Route path="/advisor" component={Advisor} />
        <Route path="/more" component={More} />
        <Route path="/about" component={About} />
        <Route component={NotFound} />
      </Switch>
      
      {/* Bottom Nav wrapper - only show on inner pages */}
      <Switch>
        <Route path="/home" component={BottomNav} />
        <Route path="/accounts" component={BottomNav} />
        <Route path="/transactions" component={BottomNav} />
        <Route path="/advisor" component={BottomNav} />
        <Route path="/more" component={BottomNav} />
        <Route path="/about" component={BottomNav} />
      </Switch>
    </MobileShell>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
