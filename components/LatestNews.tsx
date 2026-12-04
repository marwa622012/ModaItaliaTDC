import Image from "next/image";
import Link from "next/link";
import { newsItems } from "@/app/news/data";

// أول 3 أخبار من نفس البيانات اللي في صفحة /news
const posts = newsItems.slice(0, 3);

export default function LatestNews() {
  return (
    <section className="max-w-content mx-auto px-4 md:px-8 py-16 md:py-20">
      <div className="flex items-end justify-between mb-10">
        <h2 className="font-serif text-3xl md:text-4xl text-brand-black">
          Latest News &amp; Insights
        </h2>
        <Link
          href="/news"
          className="text-brand-orange-dark font-medium inline-flex items-center gap-2 hover:underline whitespace-nowrap"
        >
          View all news <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid sm:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article key={post.slug}>
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden mb-4">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <p className="text-brand-orange-dark text-xs font-semibold tracking-wide mb-2">
              {post.date}
            </p>
            <h3 className="font-medium text-brand-black mb-3 leading-snug">
              {post.title}
            </h3>
            <Link
              href={`/news/${post.slug}`}
              className="text-sm font-medium text-brand-black inline-flex items-center gap-1 hover:text-brand-orange-dark transition-colors"
            >
              Read more<span className="sr-only"> about {post.title}</span>{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}