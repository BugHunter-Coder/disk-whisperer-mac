import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { AppPageShell } from "@/components/site/AppPageShell";
import { Reveal } from "@/components/site/motion";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/apps/photo-cleanup/privacy")({
  head: () =>
    pageHead({
      siteName: "Photo Cleanup",
      path: "/apps/photo-cleanup/privacy",
      title: "Privacy Policy – Photo Cleanup",
      description:
        "Photo Cleanup analyzes your photo library on your iPhone. Nothing is uploaded, and we collect no personal data.",
    }),
  component: PhotoCleanupPrivacyPage,
});

const LAST_UPDATED = "December 17, 2026";
const EMAIL = "pawha1996@gmail.com";

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "Your photos stay on your iPhone",
    body: (
      <p>
        Photo Cleanup reads your photo library only to find duplicates, similar shots, blurry
        photos, screenshots and large videos. All analysis runs on your iPhone. Photos and videos
        are never uploaded to us or to any server, and nothing is deleted without your confirmation.
      </p>
    ),
  },
  {
    title: "No account, no tracking",
    body: (
      <p>
        There is no sign-up. Photo Cleanup has no ads, no analytics and no tracking SDKs, and we
        don't run servers for it. We don't collect your name, email, contacts or location, and we
        never sell data.
      </p>
    ),
  },
  {
    title: "Private vault",
    body: (
      <p>
        Photos you move into the vault are stored as encrypted files inside the app on your iPhone
        and are unlocked with Face ID or your passcode. Face ID is handled by iOS; the app never
        sees your face data. Deleting the app deletes the vault, so restore anything you want to
        keep first.
      </p>
    ),
  },
  {
    title: "Archives and reminders",
    body: (
      <p>
        If you save originals before compressing, they go only to the folder or drive you choose.
        Cleanup reminders are local notifications scheduled on your iPhone.
      </p>
    ),
  },
  {
    title: "Purchases",
    body: (
      <p>
        Photo Cleanup Pro is sold and processed by Apple. We never see your payment details; Apple
        only tells the app whether your subscription is active. Manage or cancel it in Settings →
        your name → Subscriptions.
      </p>
    ),
  },
  {
    title: "Your choices",
    body: (
      <p>
        Change photo access any time in Settings → Privacy &amp; Security → Photos → Photo Cleanup.
        Questions? Email{" "}
        <a href={`mailto:${EMAIL}`} className="underline hover:text-ink">
          {EMAIL}
        </a>{" "}
        and we'll respond within 30 days.
      </p>
    ),
  },
  {
    title: "Children",
    body: <p>Photo Cleanup is not directed at children under 13 and collects no data from anyone.</p>,
  },
  {
    title: "Changes to this policy",
    body: <p>If we change how Photo Cleanup handles data, we'll update this page and the date above.</p>,
  },
];

function PhotoCleanupPrivacyPage() {
  return (
    <AppPageShell appName="Photo Cleanup" appIcon="/product/photocleanup-icon.png">
      <p className="text-xs font-bold tracking-[0.2em] text-ink/45 uppercase">
        Privacy policy · Updated {LAST_UPDATED}
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        Your photos never leave your iPhone.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-ink/65">
        What Photo Cleanup looks at, where it keeps things, and what it never collects.
      </p>

      <div className="mt-14 space-y-10">
        {sections.map((s) => (
          <Reveal key={s.title}>
            <h2 className="font-display text-2xl font-bold">{s.title}</h2>
            <div className="mt-3 space-y-3 text-[1.05rem] leading-relaxed text-ink/75">{s.body}</div>
          </Reveal>
        ))}
      </div>
    </AppPageShell>
  );
}
