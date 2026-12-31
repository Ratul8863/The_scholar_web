import type { Metadata } from "next";
import {
  ArticleDetailPage,
  articleMetadata,
  type ArticleDetailProps,
} from "@/modules/articles/presentation/article-detail";

export function generateMetadata(props: ArticleDetailProps): Promise<Metadata> {
  return articleMetadata("resources", props);
}

export default function ResourceDetailPage(props: ArticleDetailProps) {
  return <ArticleDetailPage section="resources" {...props} />;
}
