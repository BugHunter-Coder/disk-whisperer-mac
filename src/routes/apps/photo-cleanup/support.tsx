import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import type { Faq } from "@/components/landing/content";
import { AppPageShell } from "@/components/site/AppPageShell";
import { FaqList } from "@/components/site/FaqList";
import { Reveal } from "@/components/site/motion";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/apps/photo-cleanup/support")({
  head: () =>
    pageHead({
      siteName: "Photo Cleanup",
      path: "/apps/photo-cleanup/support",
      title: "Support – Photo Cleanup",
      description:
        "Get help with Photo Cleanup: photo access, getting deleted photos back, the vault, Pro and how to contact us.",
    }),
  component: PhotoCleanupSupportPage,
});

const faqs: Faq[] = [
  {
    q: "Photo Cleanup doesn't see all my photos.",
    a: "Give it full access: Settings → Privacy & Security → Photos → Photo Cleanup → Full Access. Photos stored only in iCloud are skipped by some checks until they're on your iPhone.",
  },
  {
    q: "I deleted something by mistake. Can I get it back?",
    a: "Yes. Deleted items go to Recently Deleted in the Photos app for 30 days. Open Photos → Albums → Recently Deleted and tap Recover.",
  },
  {
    q: "How does the vault work?",
    a: "Items you add are copied into the app, protected by Face ID or your passcode, then removed from your library. Restore puts them back in Photos. Deleting the app also deletes the vault, so restore first.",
  },
  {
    q: "Does compressing a video lose the original?",
    a: "Photo Cleanup saves a smaller copy with the same date and place. You can save the original to a folder or drive first; otherwise the original goes to Recently Deleted for 30 days.",
  },
  {
    q: "What does Pro cost, and how do I cancel?",
    a: "Pro is one yearly subscription that unlocks every feature. Cancel any time in Settings → your name → Subscriptions at least 24 hours before it renews. On a new phone, open the paywall and tap Restore Purchases.",
  },
];

function PhotoCleanupSupportPage() {
  return (
    <AppPageShell appName="Photo Cleanup" appIcon="/product/photocleanup-icon.png">
      <p className="text-xs font-bold tracking-[0.2em] text-ink/45 uppercase">Support</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        Here to help.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-ink/65">
        Answers to the most common questions. Can't find yours? Email us directly.
      </p>

      <Reveal className="mt-10">
        <a
          href="mailto:pawha1996@gmail.com"
          className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-bold text-cream transition-transform hover:-translate-y-0.5"
        >
          <Mail className="size-4" /> pawha1996@gmail.com
        </a>
      </Reveal>

      <Reveal className="mt-12">
        <FaqList items={faqs} />
      </Reveal>
    </AppPageShell>
  );
}
