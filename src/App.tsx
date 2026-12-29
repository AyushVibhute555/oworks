import { useEffect, useRef, useState, type ComponentType } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScrollToTop } from "./components/shared/ScrollToTop";
import { SmoothScrollProvider } from "./components/shared/SmoothScrollProvider";
import { initAnalytics, setupInteractionTracking, trackPageView } from "./lib/analytics";
import { setChatbotNavigator } from "./lib/chatbot-navigation";

type ChatBotModule = {
  ChatBot: ComponentType<{ settings: unknown; styles: unknown; flow: unknown }>;
  chatbotSettings: unknown;
  chatbotStyles: unknown;
  chatbotFlow: unknown;
};

function ClientChatBot() {
  const [botModule, setBotModule] = useState<ChatBotModule | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadChatBot = async () => {
      try {
        const [{ default: ChatBot }, { chatbotSettings, chatbotStyles, chatbotFlow }] =
          await Promise.all([import("react-chatbotify"), import("@/lib/chatbot")]);
        if (!cancelled) {
          setBotModule({ ChatBot, chatbotSettings, chatbotStyles, chatbotFlow });
        }
      } catch {
        // Ignore non-critical chatbot load failure
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(() => void loadChatBot(), { timeout: 2500 });
    } else {
      timeoutId = setTimeout(() => void loadChatBot(), 1200);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  if (!botModule) return null;
  const { ChatBot, chatbotSettings, chatbotStyles, chatbotFlow } = botModule;
  return <ChatBot settings={chatbotSettings} styles={chatbotStyles} flow={chatbotFlow} />;
}

export function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());
  const location = useLocation();
  const navigate = useNavigate();
  const isFirstRender = useRef(true);

  useEffect(() => {
    setChatbotNavigator((to) => navigate(to));
  }, [navigate]);

  useEffect(() => {
    initAnalytics();
    return setupInteractionTracking();
  }, []);

  useEffect(() => {
    const delay = isFirstRender.current ? 0 : 60;
    isFirstRender.current = false;
    const timer = window.setTimeout(() => {
      trackPageView(`${location.pathname}${location.search}`);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <SmoothScrollProvider>
          <ScrollToTop />
          <Outlet />
          <ClientChatBot />
        </SmoothScrollProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default RootLayout;
