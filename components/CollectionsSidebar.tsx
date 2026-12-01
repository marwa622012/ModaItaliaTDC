
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shirt,
  Footprints,
  Briefcase,
  Scissors,
  User,
  PersonStanding,
  Baby,
  Dumbbell,
  Palette,
  Gem,
  X,
  Menu,
} from "lucide-react";
const categories = [
  { slug: "shirts", name: "Shirts", icon: Shirt },
  { slug: "trousers", name: "Trousers", icon: Footprints },
  { slug: "suits", name: "Suits", icon: Briefcase },
  { slug: "knitting", name: "Knitting", icon: Scissors },
  { slug: "womenswear", name: "Womenswear", icon: User },
  { slug: "menswear", name: "Menswear", icon: PersonStanding },
  { slug: "kidswear", name: "Kidswear", icon: Baby },
  { slug: "sportswear", name: "Sportswear", icon: Dumbbell },
  { slug: "prints", name: "Prints", icon: Palette },
  { slug: "exclusive", name: "Exclusive", icon: Gem },
];

export default function CollectionsSidebar() {
  const pathname = usePathname();
  const [mobileExpanded, setMobileExpanded] = useState(true);

  return (
    <>
      {/* ===== Ù†Ø³Ø®Ø© Ø§Ù„Ø¯ÙŠØ³ÙƒØªÙˆØ¨ - Ø«Ø§Ø¨ØªØ© Ø¯Ø§ÙŠÙ…Ù‹Ø§ØŒ Ù…ÙÙŠÙ‡Ø§Ø´ Ø²Ø±Ø§Ø± Ù‚ÙÙ„ ===== */}
      <aside className="hidden w-56 flex-shrink-0 md:block">
        <nav className="flex flex-col gap-0.5 rounded-2xl bg-[#FAF9F7] p-1.5">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = pathname === `/collections/${category.slug}`;
            return (
              <Link
                key={category.slug}
                href={`/collections/${category.slug}`}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-all ${
                  isActive
                    ? "bg-white font-medium text-brand-black shadow-sm"
                    : "text-black/55 hover:text-brand-black"
                }`}
              >
                <Icon
                  size={17}
                  className={isActive ? "text-brand-orange-dark" : ""}
                />
                {category.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* ===== Ù†Ø³Ø®Ø© Ø§Ù„Ù…ÙˆØ¨Ø§ÙŠÙ„ - Ù‚Ø§Ø¨Ù„Ø© Ù„Ù„Ø·ÙŠ Ø¨Ø²Ø±Ø§Ø± X ===== */}
      <div className="mb-6 md:hidden">
        {mobileExpanded ? (
          // Ø§Ù„Ø­Ø§Ù„Ø© Ø§Ù„Ù…ÙˆØ³Ù‘Ø¹Ø©: Ø£ÙŠÙ‚ÙˆÙ†Ø© + Ø§Ø³Ù… Ù„ÙƒÙ„ Ù‚Ø³Ù…ØŒ ÙˆØ²Ø±Ø§Ø± X ÙÙŠ Ø§Ù„Ø¢Ø®Ø± ÙŠÙ‚ÙÙ„
          <div className="flex items-center gap-1 rounded-2xl bg-[#FAF9F7] p-1.5">
            <div className="flex flex-1 gap-1 overflow-x-auto">
              {categories.map((category) => {
                const Icon = category.icon;
                const isActive =
                  pathname === `/collections/${category.slug}`;
                return (
                  <Link
                    key={category.slug}
                    href={`/collections/${category.slug}`}
                    className={`flex flex-shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs transition-all ${
                      isActive
                        ? "bg-white font-medium text-brand-black shadow-sm"
                        : "text-black/55"
                    }`}
                  >
                    <Icon
                      size={15}
                      className={isActive ? "text-brand-orange-dark" : ""}
                    />
                    {category.name}
                  </Link>
                );
              })}
            </div>
            <button
              onClick={() => setMobileExpanded(false)}
              aria-label="Ø§Ù‚ÙØ§Ù„ Ø§Ù„Ø£Ø³Ù…Ø§Ø¡ - Ø¹Ø±Ø¶ Ø§Ù„Ø£ÙŠÙ‚ÙˆÙ†Ø§Øª Ø¨Ø³"
              className="flex-shrink-0 rounded-lg p-2 text-black/40 hover:text-brand-black"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          // Ø§Ù„Ø­Ø§Ù„Ø© Ø§Ù„Ù…Ù‚ÙÙˆÙ„Ø©: Ø£ÙŠÙ‚ÙˆÙ†Ø§Øª Ø¨Ø³ØŒ ÙˆØ²Ø±Ø§Ø± Menu ÙÙŠ Ø§Ù„Ø¢Ø®Ø± ÙŠÙØªØ­ ØªØ§Ù†ÙŠ
          <div className="flex items-center gap-1 rounded-2xl bg-[#FAF9F7] p-1.5">
            <div className="flex flex-1 gap-1 overflow-x-auto">
              {categories.map((category) => {
                const Icon = category.icon;
                const isActive =
                  pathname === `/collections/${category.slug}`;
                return (
                  <Link
                    key={category.slug}
                    href={`/collections/${category.slug}`}
                    aria-label={category.name}
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl transition-all ${
                      isActive
                        ? "bg-white shadow-sm"
                        : "text-black/55"
                    }`}
                  >
                    <Icon
                      size={16}
                      className={isActive ? "text-brand-orange-dark" : ""}
                    />
                  </Link>
                );
              })}
            </div>
            <button
              onClick={() => setMobileExpanded(true)}
              aria-label="Ø¹Ø±Ø¶ Ø§Ù„Ø£Ø³Ù…Ø§Ø¡ ØªØ§Ù†ÙŠ"
              className="flex-shrink-0 rounded-lg p-2 text-black/40 hover:text-brand-black"
            >
              <Menu size={16} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
