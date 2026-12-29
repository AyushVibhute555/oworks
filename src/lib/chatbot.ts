import { createElement } from "react";
import type { Flow, Params, Styles } from "react-chatbotify";
import chatbotGif from "@/assets/chatbot_header.gif";
import { ChatbotActions } from "@/components/shared/ChatbotActions";
import {
    buildAgencyKnowledgePrompt,
    matchWebsiteKnowledge,
    type ChatMatchResult,
} from "@/lib/chatbot-knowledge";

// Public backend chat proxy endpoint (e.g. Hostinger Node/Serverless function).
// Private API keys (such as GROQ_API_KEY) must never be bundled in Vite frontend code.
const RAW_CHAT_ENDPOINT = (import.meta.env.VITE_CHAT_API_ENDPOINT as string | undefined)?.trim() || "";
const CHAT_API_ENDPOINT = (() => {
    if (!RAW_CHAT_ENDPOINT) return "";
    if (RAW_CHAT_ENDPOINT.startsWith("/")) return RAW_CHAT_ENDPOINT;
    try {
        const parsed = new URL(RAW_CHAT_ENDPOINT);
        return parsed.protocol === "https:" ? parsed.toString() : "";
    } catch {
        return "";
    }
})();
const MAX_CHAT_INPUT_LENGTH = 1000;

export const AGENCY_KNOWLEDGE_BASE = buildAgencyKnowledgePrompt();

let lastMatchResult: ChatMatchResult | null = null;

export const chatbotSettings = {
    general: {
        primaryColor: "#231F20",
        secondaryColor: "#FFFFFF",
        fontFamily: "inherit",
        showFooter: false,
    },
    header: {
        title: "Oworks Concierge",
        showAvatar: false,
    },
    tooltip: {
        mode: "START" as const,
        text: "Ask me anything",
    },
    chatButton: {
        icon: chatbotGif,
    },
};

export const chatbotStyles: Styles = {
    chatButtonStyle: {
        width: 64,
        height: 64,
        backgroundColor: "#FFFFFF",
        backgroundImage: "none",
        borderRadius: "50%",
        border: "1px solid rgba(35, 31, 32, 0.12)",
        boxShadow: "0 10px 28px -4px rgba(26, 26, 26, 0.22)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
    },
    chatButtonHoveredStyle: {
        backgroundColor: "#FFFFFF",
        backgroundImage: "none",
        transform: "scale(1.06) translateY(-2px)",
        boxShadow: "0 14px 32px -4px rgba(26, 26, 26, 0.28)",
    },
    chatIconStyle: {
        width: "76%",
        height: "76%",
        backgroundColor: "#FFFFFF",
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        borderRadius: "50%",
        margin: "auto",
    },
    tooltipStyle: {
        backgroundColor: "#FFFFFF",
        color: "#231F20",
        border: "1px solid rgba(26, 26, 26, 0.1)",
        boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
    },
};

// Dynamic Chatbot Flow grounded in website content (with optional API proxy)
export const chatbotFlow: Flow = {
    start: {
        message: "Hello! I am the Oworks AI concierge. Ask me about our plans and pricing, healthcare branding services, monthly hospital partnerships, our 14 client case studies, documentary films, or how to reach our team.",
        options: [
            "Plans & Pricing",
            "Our Services",
            "Healthcare Clients",
            "Monthly Partnerships",
            "Films & Video",
            "Contact Oworks",
        ],
        path: "dynamic_loop",
    },
    dynamic_loop: {
        message: async (params: Params) => {
            const userInput = typeof params.userInput === "string"
                ? params.userInput.trim().slice(0, MAX_CHAT_INPUT_LENGTH)
                : "";
            const localMatch = matchWebsiteKnowledge(userInput);
            lastMatchResult = localMatch;

            if (!userInput || !CHAT_API_ENDPOINT) {
                return localMatch.reply;
            }

            try {
                const response = await fetch(CHAT_API_ENDPOINT, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        systemPrompt: AGENCY_KNOWLEDGE_BASE,
                        userInput,
                    }),
                });
                if (!response.ok) {
                    throw new Error("Chat proxy returned an error status");
                }
                const payload = await response.json();
                const reply = typeof payload?.reply === "string" ? payload.reply.trim() : "";
                return reply || localMatch.reply;
            } catch {
                return localMatch.reply;
            }
        },
        component: (params: Params) => {
            if (!lastMatchResult) return;
            const current = lastMatchResult;
            lastMatchResult = null;
            const hasLinks = (current.suggestedLinks?.filter((l) => l.to !== "/contact").length ?? 0) > 0;
            if (!current.showContactCta && !hasLinks) return;

            return createElement(ChatbotActions, {
                showContactCta: current.showContactCta,
                contactQueryType: current.contactQueryType,
                suggestedLinks: current.suggestedLinks,
                toggleChatWindow: params.toggleChatWindow,
            });
        },
        path: "dynamic_loop",
    },
};