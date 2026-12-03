import type { ReactElement } from "react";
import { ArrowRight, Mail } from "lucide-react";
import type { ChatActionLink, ContactEnquiryType } from "@/lib/chatbot-knowledge";
import { navigateFromChatbot } from "@/lib/chatbot-navigation";
import { company } from "@/data/site";

export interface ChatbotActionsProps {
  showContactCta: boolean;
  contactQueryType?: ContactEnquiryType;
  suggestedLinks?: ChatActionLink[];
  toggleChatWindow?: (isOpen?: boolean) => void;
}

export function ChatbotActions({
  showContactCta,
  contactQueryType,
  suggestedLinks,
  toggleChatWindow,
}: ChatbotActionsProps): ReactElement | null {
  const visibleLinks = (suggestedLinks ?? []).filter((link) => link.to !== "/contact").slice(0, 2);

  if (!showContactCta && visibleLinks.length === 0) {
    return null;
  }

  const contactPath = contactQueryType ? `/contact?type=${contactQueryType}` : "/contact";

  const handleNavigate = (to: string) => {
    navigateFromChatbot(to);
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      toggleChatWindow?.(false);
    }
  };

  return (
    <div
      className="rcb-bot-message"
      style={{
        marginTop: 4,
        marginLeft: 16,
        marginRight: 16,
        marginBottom: 8,
        padding: "10px 12px",
        maxWidth: "85%",
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        alignItems: "center",
      }}
    >
      {showContactCta && (
        <>
          <button
            type="button"
            onClick={() => handleNavigate(contactPath)}
            aria-label="Open Contact page"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 12px",
              borderRadius: 999,
              backgroundColor: "#231F20",
              color: "#FFFFFF",
              fontSize: 12,
              fontWeight: 500,
              border: "1px solid #231F20",
              cursor: "pointer",
              lineHeight: 1.2,
            }}
          >
            <span>Contact Page</span>
            <ArrowRight size={13} strokeWidth={1.8} />
          </button>

          <a
            href={`mailto:${company.email}`}
            aria-label={`Email ${company.email}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 12px",
              borderRadius: 999,
              backgroundColor: "#F5F2EB",
              color: "#231F20",
              fontSize: 12,
              fontWeight: 500,
              border: "1px solid rgba(35, 31, 32, 0.22)",
              textDecoration: "none",
              lineHeight: 1.2,
            }}
          >
            <Mail size={13} strokeWidth={1.8} />
            <span>{company.email}</span>
          </a>
        </>
      )}

      {visibleLinks.map((link) => (
        <button
          key={link.to}
          type="button"
          onClick={() => handleNavigate(link.to)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            padding: "6px 11px",
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            color: "#231F20",
            fontSize: 12,
            fontWeight: 500,
            border: "1px solid rgba(35, 31, 32, 0.18)",
            cursor: "pointer",
            lineHeight: 1.2,
          }}
        >
          <span>{link.label}</span>
          <ArrowRight size={12} strokeWidth={1.8} />
        </button>
      ))}
    </div>
  );
}

