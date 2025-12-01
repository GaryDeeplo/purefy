import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TranslationProvider } from "@/lib/i18n";
import { translations } from "@/locales";
import ScrollToTop from "@/components/ScrollToTop";
import LanguageMeta from "@/components/LanguageMeta";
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
      <LanguageMeta />
      <Switch>
        {/* French routes (default, no prefix) */}
        <Route path="/" component={Home} />
        <Route path="/entreprise" component={Entreprise} />
        <Route path="/secteurs/particuliers" component={Particuliers} />
        <Route path="/secteurs/entreprises" component={Entreprises} />
        <Route path="/secteurs/industries" component={Industries} />
        <Route path="/blog/:id" component={BlogArticle} />
        <Route path="/blog" component={Blog} />
        <Route path="/contact" component={Contact} />

        {/* Portuguese routes (/pt prefix) */}
        <Route path="/pt" component={Home} />
        <Route path="/pt/entreprise" component={Entreprise} />
        <Route path="/pt/secteurs/particuliers" component={Particuliers} />
        <Route path="/pt/secteurs/entreprises" component={Entreprises} />
        <Route path="/pt/secteurs/industries" component={Industries} />
        <Route path="/pt/blog/:id" component={BlogArticle} />
        <Route path="/pt/blog" component={Blog} />
        <Route path="/pt/contact" component={Contact} />

        {/* Luxembourgish routes (/lu prefix) */}
        <Route path="/lu" component={Home} />
        <Route path="/lu/entreprise" component={Entreprise} />
        <Route path="/lu/secteurs/particuliers" component={Particuliers} />
        <Route path="/lu/secteurs/entreprises" component={Entreprises} />
        <Route path="/lu/secteurs/industries" component={Industries} />
        <Route path="/lu/blog/:id" component={BlogArticle} />
        <Route path="/lu/blog" component={Blog} />
        <Route path="/lu/contact" component={Contact} />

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
