export type Article = {
  id: string;
  title: string;
  category: string;
  status: "Published" | "Draft";
  content: string;
  updatedAt: string;
};

export type Conversation = {
  id: string;
  customer: string;
  email: string;
  topic: string;
  status: "Open" | "Resolved" | "Escalated";
  confidence: number;
  lastMessage: string;
};

export const articles: Article[] = [
  {
    id: "art-101",
    title: "Refund and return policy",
    category: "Billing",
    status: "Published",
    updatedAt: "May 18, 2026",
    content:
      "Customers can request a refund within 14 days of purchase if the product has not been used extensively. Refunds are processed to the original payment method within 5 to 7 business days."
  },
  {
    id: "art-102",
    title: "Account password reset",
    category: "Accounts",
    status: "Published",
    updatedAt: "May 19, 2026",
    content:
      "Customers can reset their password from the sign-in page by selecting Forgot password. A secure reset link is sent to the email address on the account."
  },
  {
    id: "art-103",
    title: "Business support hours",
    category: "Support",
    status: "Published",
    updatedAt: "May 20, 2026",
    content:
      "Live support is available Monday to Friday from 8:00 AM to 6:00 PM. AI support is available 24/7 and escalates urgent billing or account access issues to a human agent."
  },
  {
    id: "art-104",
    title: "Subscription plan changes",
    category: "Billing",
    status: "Draft",
    updatedAt: "May 21, 2026",
    content:
      "Customers can upgrade or downgrade from the billing page. Upgrades apply immediately while downgrades apply at the end of the current billing cycle."
  }
];

export const conversations: Conversation[] = [
  {
    id: "conv-501",
    customer: "Grace Miller",
    email: "grace@example.com",
    topic: "Refund request",
    status: "Resolved",
    confidence: 92,
    lastMessage: "Thanks, I understand the refund timeline now."
  },
  {
    id: "conv-502",
    customer: "Daniel Kim",
    email: "daniel@example.com",
    topic: "Cannot access account",
    status: "Escalated",
    confidence: 48,
    lastMessage: "The reset email is not arriving."
  },
  {
    id: "conv-503",
    customer: "Ruth Adams",
    email: "ruth@example.com",
    topic: "Support hours",
    status: "Open",
    confidence: 86,
    lastMessage: "Can I get help outside business hours?"
  }
];

export function findRelevantArticles(question: string) {
  const terms = question
    .toLowerCase()
    .split(/\W+/)
    .filter((term) => term.length > 2);

  return articles
    .filter((article) => article.status === "Published")
    .map((article) => {
      const haystack = `${article.title} ${article.category} ${article.content}`.toLowerCase();
      const score = terms.reduce((total, term) => total + (haystack.includes(term) ? 1 : 0), 0);
      return { article, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((result) => result.article);
}
