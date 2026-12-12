export interface ChatbotCopy {
  launcher: {
    label: string;
    ariaLabel: string;
  };
  panel: {
    title: string;
    subtitle: string;
    closeLabel: string;
    clearLabel: string;
    greeting: string;
    dialogLabel: string;
  };
  quickReplies: readonly string[];
  composer: {
    placeholder: string;
    inputLabel: string;
    sendLabel: string;
    stopLabel: string;
    maxLength: number;
    counterThreshold: number;
    disclaimer: string;
  };
  errors: {
    rateLimit: string;
    generic: string;
    empty: string;
    invalid: string;
    retryLabel: string;
    contactLabel: string;
    whatsappFallbackLabel: string;
  };
  whatsapp: {
    heading: string;
    body: string;
    buttonLabel: string;
    dismissLabel: string;
    prefillMessage: string;
  };
}

export const chatbot: ChatbotCopy = {
  launcher: {
    label: "Ask About My Services",
    ariaLabel: "Open AI assistant",
  },
  panel: {
    title: "AI Assistant",
    subtitle: "Services, process & project fit",
    closeLabel: "Close AI assistant",
    clearLabel: "Clear chat",
    greeting:
      "Hi! I’m Aazib’s website assistant. Ask me about his web, mobile, or AI services, how his process works, or how to start a project.",
    dialogLabel: "AI Assistant chat",
  },
  quickReplies: [
    "What services does Aazib offer?",
    "How does your process work?",
    "Can you build an AI chatbot?",
    "How do I start a project?",
  ],
  composer: {
    placeholder: "Ask about services, process, or fit…",
    inputLabel: "Message",
    sendLabel: "Send",
    stopLabel: "Stop",
    maxLength: 500,
    counterThreshold: 400,
    disclaimer: "AI can make mistakes. For quotes, contact Aazib directly.",
  },
  errors: {
    rateLimit:
      "Too many messages right now. Please wait a minute or reach out directly.",
    generic:
      "Something went wrong. Please try again or contact Aazib directly.",
    empty:
      "I didn’t receive a reply. Please try again or contact Aazib directly.",
    invalid: "Please enter a message up to 500 characters.",
    retryLabel: "Try Again",
    contactLabel: "Contact Form",
    whatsappFallbackLabel: "Chat On WhatsApp",
  },
  whatsapp: {
    heading: "Prefer a Quick Chat?",
    body: "Message Aazib directly on WhatsApp.",
    buttonLabel: "Chat On WhatsApp",
    dismissLabel: "Dismiss WhatsApp card",
    prefillMessage:
      "Hi Aazib, I’m reaching out from your portfolio website about a project.",
  },
};
