import { useId, useState } from "react";
import { CheckCircle2, Download, Loader2 } from "lucide-react";
import { z } from "zod";
import { getEnquiryEndpoint, submitToGoogleSheet } from "@/lib/enquiry";
import { trackGenerateLead } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const PORTFOLIO_VIDEO_PUBLIC_PATH = "/Oworks Updated Video Portfolio_HQ.mp4";
const PORTFOLIO_VIDEO_HREF = encodeURI(PORTFOLIO_VIDEO_PUBLIC_PATH);
const PORTFOLIO_VIDEO_DOWNLOAD_NAME = "Oworks Updated Video Portfolio_HQ.mp4";

const portfolioLeadSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(254, "Email is too long."),
});

export interface PortfolioVideoDownloadProps {
  variant?: "dark" | "light";
  className?: string;
}

function triggerVideoDownload() {
  if (typeof document === "undefined") return;
  const link = document.createElement("a");
  link.href = PORTFOLIO_VIDEO_HREF;
  link.download = PORTFOLIO_VIDEO_DOWNLOAD_NAME;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Required Name + Email form that stores lead details in Google Sheets before unlocking the full portfolio video download.
 */
export function PortfolioVideoDownload({
  variant = "dark",
  className,
}: PortfolioVideoDownloadProps) {
  const nameId = useId();
  const emailId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");

  const isDark = variant === "dark";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (honeypot.trim()) {
      setIsUnlocked(true);
      return;
    }

    const parsed = portfolioLeadSchema.safeParse({ name, email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please enter a valid name and email address.");
      return;
    }

    if (!getEnquiryEndpoint()) {
      setError("The download form is not configured yet. Please email connect@oworks.in.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      await submitToGoogleSheet({
        name: parsed.data.name,
        email: parsed.data.email,
        organisation: "Full Portfolio Video Download",
        enquiryType: "Full Portfolio Video Download",
        description: `Requested download of ${PORTFOLIO_VIDEO_DOWNLOAD_NAME}`,
        phone: "",
        location: "",
        role: "",
        desiredTiming: "",
        indicativeInvestment: "",
        referral: "Portfolio Video Gate",
      });

      setIsUnlocked(true);
      trackGenerateLead({
        enquiryType: "Full Portfolio Video Download",
      });
      triggerVideoDownload();
    } catch {
      console.error("Portfolio video lead submission failed.");
      setError("We could not save your details right now. Please try again or email connect@oworks.in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={cn(
        "p-6 sm:p-8 md:p-10 border transition-colors",
        isDark
          ? "bg-white/[0.04] border-white/15 text-cream"
          : "bg-cream-dark border-divider text-ink",
        className,
      )}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <span
            className={cn(
              "eyebrow block mb-3 uppercase tracking-widest text-xs",
              isDark ? "text-cream/70" : "text-ink-muted",
            )}
          >
            Full Portfolio Film
          </span>
          <h3
            className={cn(
              "font-serif text-2xl sm:text-3xl leading-tight mb-3",
              isDark ? "text-cream" : "text-ink",
            )}
          >
            Download the full Oworks video portfolio.
          </h3>
          <p
            className={cn(
              "text-sm sm:text-base leading-relaxed",
              isDark ? "text-cream/75" : "text-ink-light",
            )}
          >
            Enter your name and email address to receive immediate download access to the high-resolution portfolio film.
          </p>
        </div>

        <div className="lg:col-span-7">
          {isUnlocked ? (
            <div
              className={cn(
                "p-6 border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5",
                isDark
                  ? "bg-white/[0.06] border-white/20"
                  : "bg-white border-divider",
              )}
            >
              <div className="flex items-start gap-3.5">
                <CheckCircle2
                  className={cn("w-6 h-6 shrink-0 mt-0.5", isDark ? "text-cream" : "text-ink")}
                  strokeWidth={1.75}
                />
                <div>
                  <p className={cn("font-serif text-lg", isDark ? "text-cream" : "text-ink")}>
                    Thank you, {name.trim()}.
                  </p>
                  <p className={cn("text-sm", isDark ? "text-cream/75" : "text-ink-light")}>
                    Your download should begin automatically. Use the button if it does not start.
                  </p>
                </div>
              </div>

              <a
                href={PORTFOLIO_VIDEO_HREF}
                download={PORTFOLIO_VIDEO_DOWNLOAD_NAME}
                className={cn(
                  "inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium shrink-0 transition-colors",
                  isDark
                    ? "bg-white text-ink hover:bg-cream"
                    : "bg-ink text-white hover:bg-ink-light",
                )}
              >
                <Download className="w-4 h-4" strokeWidth={1.75} />
                <span>Download Portfolio Video</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={nameId}
                    className={cn(
                      "text-xs font-medium uppercase tracking-wider block mb-2",
                      isDark ? "text-cream/85" : "text-ink",
                    )}
                  >
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    name="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={120}
                    placeholder="Full name"
                    className={cn(
                      "w-full px-4 py-3 text-sm border-b bg-transparent focus:outline-none transition-colors",
                      isDark
                        ? "border-white/25 text-cream placeholder:text-white/35 focus:border-white"
                        : "border-divider text-ink placeholder:text-ink/35 focus:border-ink",
                    )}
                  />
                </div>

                <div>
                  <label
                    htmlFor={emailId}
                    className={cn(
                      "text-xs font-medium uppercase tracking-wider block mb-2",
                      isDark ? "text-cream/85" : "text-ink",
                    )}
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    maxLength={254}
                    placeholder="name@hospital.com"
                    className={cn(
                      "w-full px-4 py-3 text-sm border-b bg-transparent focus:outline-none transition-colors",
                      isDark
                        ? "border-white/25 text-cream placeholder:text-white/35 focus:border-white"
                        : "border-divider text-ink placeholder:text-ink/35 focus:border-ink",
                    )}
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className={cn("text-sm", isDark ? "text-red-300" : "text-red-600")}>
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium transition-colors disabled:opacity-60",
                    isDark
                      ? "bg-white text-ink hover:bg-cream"
                      : "bg-ink text-white hover:bg-ink-light",
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Preparing Download...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" strokeWidth={1.75} />
                      <span>Download Full Portfolio Video</span>
                    </>
                  )}
                </button>
                <span className={cn("text-xs", isDark ? "text-cream/60" : "text-ink-muted")}>
                  MP4 High Quality &middot; Required details stored securely
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
