import "server-only";
import type {
  ListResult,
  PublicContentQueries,
  SlugResult,
} from "@/modules/catalog/application/public-queries";
import { fallbackHero } from "@/modules/hero/mock/hero-data";

/**
 * Provider used when mock content is not allowed.
 * It returns no synthetic records, so staging and production cannot display
 * development content. Production content services replace this provider later.
 */
const unavailableList = async <T>(): Promise<ListResult<T>> => ({ state: "unavailable" });
const notFound = async <T>(): Promise<SlugResult<T>> => ({ state: "not-found" });

export const unavailablePublicContentQueries: PublicContentQueries = {
  async getHomepage() {
    return {
      heroSlides: [],
      fallbackHero,
      opportunities: [],
      events: [],
      scholarships: [],
      learning: [],
      articles: [],
      globe: { countries: [], asOf: new Date(0).toISOString() },
      advertisements: { banner: null, secondary: null },
      newsletterEnabled: false,
      newsletterPolicyVersion: "",
      visibility: {},
    };
  },
  listScholarships: unavailableList,
  getScholarshipBySlug: notFound,
  listOpportunities: unavailableList,
  getOpportunityBySlug: notFound,
  listEvents: unavailableList,
  getEventBySlug: notFound,
  listLearning: unavailableList,
  getLearningBySlug: notFound,
  listArticles: unavailableList,
  getArticleBySlug: notFound,
  async searchPublicContent() {
    return { state: "unavailable" };
  },
  async getGlobeCountries() {
    return { countries: [], asOf: new Date(0).toISOString() };
  },
  async getAdvertisement() {
    return null;
  },
};
