import { articles } from "@/data/news";
import ArticleContent from "./ArticleContent";

export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }));
}

export default function ArticlePage() {
  return <ArticleContent />;
}
