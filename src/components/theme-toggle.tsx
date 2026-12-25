"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** Light / dark switch. The initial theme is applied by a script in the root layout. */
export function ThemeToggle({
  className,
  withLabel = false,
  tabIndex,
}: {
  className?: string;
  withLabel?: boolean;
  tabIndex?: number;
}) {
  const { language } = useLanguage();
  const theme = useSyncExternalStore(subscribe, readTheme, (): Theme => "light");

  const toggle = () => {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be unavailable (private mode) */
    }
  };

  const label =
    language === "fr"
      ? theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"
      : theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  const Icon = theme === "dark" ? Moon : Sun;

  if (withLabel) {
    return (
      <button
        type="button"
        onClick={toggle}
        tabIndex={tabIndex}
        className={cn(
          "flex min-h-12 w-full items-center gap-3 rounded-xl px-4 text-left text-base font-semibold transition hover:bg-white/10",
          className,
        )}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
        {language === "fr" ? "Mode clair / sombre" : "Light / dark mode"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "glass-pill grid h-12 w-12 place-items-center rounded-full text-[color:var(--accent)] shadow-[0_8px_20px_-10px_rgba(43,47,160,0.45)] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
        className,
      )}
    >
      <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
    </button>
  );
}
