// Kept apart from blog.ts so that file stays under 500 lines.
import type { BlogPost } from "@/components/landing/blog";

export const aiLimitsPost: BlogPost = {
  slug: "check-claude-chatgpt-usage-limits-mac",
  metaTitle: "How to Check Claude Code and Codex Usage Limits on Mac – MacDissect",
  title: "How to check your Claude Code and ChatGPT Codex usage limits on a Mac, without leaving your work",
  description:
    "Where to see your Claude and ChatGPT Codex 5-hour and weekly limits, what the two windows mean, and how to keep both in your Mac's notch so a limit never surprises you mid-task.",
  published: "2026-12-24",
  updated: "2026-12-24",
  tag: "AI tools",
  intro:
    "Claude Code and OpenAI's Codex both meter your plan in two windows: a rolling 5-hour session and a weekly cap. Hit either one in the middle of a refactor and you wait. Both tools will tell you where you stand, but only if you stop and ask. Here's where to look, what the numbers mean, and how to keep them on screen in your MacBook's notch.",
  sections: [
    {
      heading: "The two limits: 5-hour and weekly",
      bullets: [
        "The 5-hour window starts with your first message and resets five hours later. It caps bursts of heavy use.",
        "The weekly limit caps total use across seven days. It's the one that hurts on a Thursday, because nothing short of the reset brings it back.",
        "Both are shown as a percentage used, with the time the window resets. Bigger models and longer contexts use the allowance faster.",
      ],
    },
    {
      heading: "Check Claude Code usage",
      paragraphs: [
        "In Claude Code, run the usage command to see your current session and weekly percentage, with reset times. On the web, claude.ai shows the same numbers under Settings → Usage.",
      ],
      code: "# Inside a Claude Code session\n/usage",
    },
    {
      heading: "Check ChatGPT Codex usage",
      paragraphs: [
        "In the Codex CLI, the status command shows your 5-hour and weekly limits with the time each resets. Codex also writes these numbers into its local session logs after each request, which is how other tools can read them without your password.",
      ],
      code: "# Inside a Codex CLI session\n/status",
    },
    {
      heading: "Keep both in your notch",
      paragraphs: [
        "MacDissect, a free disk-space app for Mac, includes a notch panel. Hover over the notch to see CPU, memory and free space, plus your ChatGPT Codex and Claude 5-hour and weekly limits side by side.",
      ],
      bullets: [
        "ChatGPT Codex limits come from the Codex CLI's own local logs. Nothing is sent anywhere.",
        "Claude limits are opt-in. MacDissect uses the sign-in Claude Code already stores in your Keychain, and macOS asks you before it can read it.",
        "When a limit crosses 80% and again at 95%, the notch shows a short alert with the reset time, so you can finish the task or save state first.",
        "It also warns you when your disk drops below the free-space threshold you set, with a button that opens Smart Cleanup.",
      ],
    },
    {
      heading: "Make the allowance last",
      bullets: [
        "Start a fresh session for a new task. Long conversations resend more context with every message.",
        "Use a smaller, faster model for routine edits and save the largest model for hard problems.",
        "Point the assistant at specific files instead of asking it to read the whole repository.",
        "Check the weekly figure on Monday, not Thursday, and pace big jobs around the reset.",
      ],
    },
  ],
  faqs: [
    {
      q: "How do I check my Claude Code usage limit?",
      a: "Run /usage inside Claude Code, or open Settings → Usage on claude.ai. Both show the 5-hour session and weekly limits as a percentage used, with reset times.",
    },
    {
      q: "How do I check my Codex usage limits?",
      a: "Run /status inside the Codex CLI. It shows the 5-hour and weekly limits and when each resets.",
    },
    {
      q: "What's the difference between the 5-hour and weekly limit?",
      a: "The 5-hour window caps short bursts and resets five hours after it starts. The weekly limit caps total use over seven days. Running out of either pauses you until that window resets.",
    },
    {
      q: "Can I see Claude and ChatGPT limits in the Mac menu bar or notch?",
      a: "Yes. MacDissect's free notch panel shows Codex and Claude 5-hour and weekly limits when you hover over the notch, and alerts you at 80% and 95%. Claude is opt-in and reads the sign-in Claude Code already keeps in your Keychain.",
    },
  ],
  sources: [
    { label: "Claude Help Center: usage limits", url: "https://support.claude.com/" },
    { label: "OpenAI Codex CLI on GitHub", url: "https://github.com/openai/codex" },
  ],
  relatedGuides: ["why-is-my-mac-slow", "check-disk-space-mac", "free-up-disk-space-on-mac"],
  cta: "Keep your AI limits, CPU, memory and free disk space one hover away in your Mac's notch, with alerts before you run out. MacDissect is free, and nothing you scan leaves your Mac.",
};
