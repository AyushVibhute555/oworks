let navigatorFn: ((to: string) => void) | null = null;

export function setChatbotNavigator(fn: (to: string) => void): void {
  navigatorFn = fn;
}

export function navigateFromChatbot(to: string): void {
  if (navigatorFn) {
    navigatorFn(to);
  } else if (typeof window !== "undefined") {
    window.location.assign(to);
  }
}
