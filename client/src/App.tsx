import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TranslationProvider } from "@/lib/i18n";
import { translations } from "@/locales";
import ScrollToTop from "@/components/ScrollToTop";
import Home from "@/pages/Home";
import Entreprise from "@/pages/Entreprise";
import Particuliers from "@/pages/Particuliers";
import Entreprises from "@/pages/Entreprises";
import Industries from "@/pages/Industries";
import Blog from "@/pages/Blog";
import BlogArticle from "@/pages/BlogArticle";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/entreprise" component={Entreprise} />
        <Route path="/secteurs/particuliers" component={Particuliers} />
        <Route path="/secteurs/entreprises" component={Entreprises} />
        <Route path="/secteurs/industries" component={Industries} />
        <Route path="/blog/:id" component={BlogArticle} />
        <Route path="/blog" component={Blog} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TranslationProvider translations={translations}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </TranslationProvider>
    </QueryClientProvider>
  );
}

export default App;
