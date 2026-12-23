import "server-only";

/** Public settings projection for the private frontend preview. Contact and social values are absent until approved. */
export const publicSettings = {
  brand: {
    name: "The Scholar",
    tagline: "Discover Your Global Future.",
  },
  contactEmail: null,
  socialLinks: [] as { label: string; url: string }[],
  adsEnabled: true,
  newsletterEnabled: true,
  /** Demonstration policy version for the newsletter consent control. Final wording depends on D10. */
  newsletterPolicyVersion: "preview",
  homepageVisibility: {
    featuredOpportunities: true,
    upcomingEvents: true,
    scholarshipHighlights: true,
    freeLearning: true,
    latestResources: true,
    globe: true,
    newsletter: true,
  },
} as const;

export const homepageLimits = {
  opportunities: 6,
  events: 4,
  scholarships: 6,
  learning: 4,
  articles: 4,
} as const;
