import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { newsItems } from "./data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Latest News & Insights",
  description:
    "News and highlights from the international textile and fashion fairs represented by Moda Italia TDC, from Saudi Arabia and Morocco to Spain, Algeria, Poland and Syria.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <>
      <Header />
      <section className="max-w-content mx-auto px-4 md:px-8 py-14">
        <h1 className="font-serif text-4xl text-brand-black mb-10">
          Latest News & Insights
        </h1>
        <div className="grid md:grid-cols-3 gap-8">
          {newsItems.map((item) => (
            <div key={item.slug}>
              <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden mb-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <h2 className="font-medium text-lg mb-2">{item.title}</h2>
          
              <Link
                  href={`/news/${item.slug}`}
                  className="text-brand-orange-dark text-sm hover:underline"
                >
                  Read more<span className="sr-only"> about {item.title}</span>{" "}
                  <span aria-hidden="true">→</span>
                </Link>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}