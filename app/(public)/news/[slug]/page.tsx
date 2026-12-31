import type { Metadata } from "next";
import {
  ArticleDetailPage,
  articleMetadata,
  type ArticleDetailProps,
} from "@/modules/articles/presentation/article-detail";

export function generateMetadata(props: ArticleDetailProps): Promise<Metadata> {
  return articleMetadata("news", props);
}

export default function NewsDetailPage(props: ArticleDetailProps) {
  return <ArticleDetailPage section="news" {...props} />;
}
