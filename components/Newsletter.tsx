
// export default function Newsletter() {
//   return (
//     <section className="bg-brand-orange text-white">
//       <div className="max-w-content mx-auto px-4 md:px-8 py-8 flex items-center justify-center gap-4 text-center">
//         <span className="hidden sm:flex w-10 h-10 rounded-full border border-white/50 items-center justify-center text-lg shrink-0">
//           ✉️
//         </span>
//         <p className="text-sm md:text-base">
//           Stay updated with the latest collections, trends and trade fair
//           news.
//         </p>
//       </div>
//     </section>
//   );
// }
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="bg-brand-orange-dark text-white">
      <div className="max-w-content mx-auto flex flex-col items-center justify-center gap-4 px-4 py-8 text-center md:flex-row md:gap-8 md:px-8">
        <span
          aria-hidden="true"
          className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 sm:flex"
        >
          <Mail size={18} />
        </span>

        <p className="text-sm md:text-base">
          Have a sourcing request or a project in mind? Let&apos;s talk.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="rounded-sm bg-brand-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black/80"
          >
            Contact us
          </Link>
          <a
            href="https://wa.me/201286693375"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-white/60 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-brand-black"
          >
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
