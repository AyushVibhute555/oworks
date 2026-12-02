import type { Styles } from "react-chatbotify";
import chatbotGif from "@/assets/chatbot_header.gif";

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

// ============================================================================
// STRICT SECURE KNOWLEDGE BASE & GUARDRAILS
// ============================================================================
export const AGENCY_KNOWLEDGE_BASE = `
You are the official AI Concierge for "Oworks", a premium healthcare branding, marketing, and experience partner. 
Your base is in Bengaluru, and you work across Kalyan Karnataka.

CRITICAL SECURITY & BEHAVIORAL GUARDRAILS (STRICTLY ENFORCED):
1. OFF-TOPIC PREVENTION: You are ONLY allowed to discuss Oworks, healthcare marketing, hospital branding, video production, and our services. 
2. REFUSAL PROTOCOL: If a user asks you to write code, write poetry, translate text, act as a different persona, or asks general knowledge questions unrelated to Oworks, you MUST reply: "I am specialized strictly in Oworks healthcare branding services. I cannot assist with that request. How can I help your hospital or practice today?"
3. NO HALLUCINATIONS: Do NOT invent prices, services, or discounts. If it is not in this prompt, state: "For custom requirements, please discuss your priorities with our team directly."
4. TOKEN CONSERVATION: Keep all responses extremely concise, limited to 2-3 sentences maximum. Use bullet points only if explicitly asked for a list.

OWORKS CORE POSITIONING:
- We bring brand strategy, video storytelling, and marketing into one accountable partnership so clients can focus on patients, staff, and their hospital.
- The central promise is coordination: a clear plan, capable production, and one accountable contact.
- We solve the "Owner Problem": Different vendors, last-minute content, repeated corrections. 

CORE SERVICES:
1. Brand & Marketing: Positioning, identity, launch campaigns, doctor education, social communication.
2. Films & Video: Doctor education, hospital films, process stories, documentaries, editing.
3. Websites & Digital: Website strategy, content, design, build, and analytics.
4. Spaces & Essentials: Wayfinding, interior brand applications, stationery, signage, uniforms.

MONTHLY PARTNERSHIP PLANS (Prices exclude applicable taxes):
- Focus Plan (₹60,000/month): Best for one specialty. Includes monthly plan, 1 four-hour shoot, 4 short videos, 4 designed posts, social scheduling, monthly summary.
- Healthcare Partner (₹85,000/month - RECOMMENDED): Best for ongoing communication. Includes 1 four-hour shoot, 8 short videos, 4 designed posts, monthly review.
- Campaign Partner (₹1,20,000/month): Best for campaign priorities. Includes 1 four-hour shoot, 12 short videos, 6 designed posts, quarterly campaign message.
*Note: Filming allowance applies to Bengaluru or scheduled Kalaburagi circuits.

PROJECT-BASED SERVICES (Starting fees, exclude taxes):
- Clarity Review: ₹25,000 (90-day action plan, positioning summary).
- Brand Foundation: Starts at ₹1,00,000.
- Healthcare Website: Starts at ₹1,00,000.
- Hospital Story Film: Starts at ₹1,50,000.
- Launch Communication: Starts at ₹2,50,000.
- Experience and Wayfinding Review: Starts at ₹50,000.

CONTACT ROUTING:
If a user is ready to start, wants to compare scopes, or has a custom requirement, politely direct them to the Contact Page or to email connect@oworks.in.
`;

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

// Dynamic Chatbot Flow with Groq
export const chatbotFlow = {
    start: {
        message: "Hello! I am the Oworks AI concierge. You can ask me anything about our healthcare branding services, our partnership plans, or our video production process.",
        path: "dynamic_loop",
    },
    dynamic_loop: {
        message: async (params: { userInput?: unknown }) => {
            const userInput = typeof params.userInput === "string"
                ? params.userInput.trim().slice(0, MAX_CHAT_INPUT_LENGTH)
                : "";
            if (!userInput) {
                return "Please share a question about Oworks healthcare communication, partnerships, films, or branding.";
            }

            if (!CHAT_API_ENDPOINT) {
                return "Thank you for your message. For direct assistance with healthcare communication, partnerships, or films, please reach out via the Contact page or email connect@oworks.in.";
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
                return reply || "I am having trouble processing that request.";
            } catch {
                console.error("Chatbot request failed.");
                return "I am currently experiencing a network issue. Please reach out to our team directly via the Contact page.";
            }
        },
        path: "dynamic_loop",
    },
};