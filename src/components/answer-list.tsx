import Link from "@/components/localized-link";
import type { AnsweredQuestion } from "@/data/questions";
import { cn } from "@/lib/utils";

type Item = Pick<AnsweredQuestion, "question" | "answer" | "link"> & { id?: string };

/** Questions with their answers always visible: nothing to open, nothing to search for. */
export function AnswerList({ items }: { items: Item[] }) {
  return (
    <div className={cn("grid gap-4", items.length % 3 === 0 ? "lg:grid-cols-3" : "md:grid-cols-2")}>
      {items.map((item) => (
        <article
          key={item.question}
          id={item.id}
          className="studio-card scroll-mt-28 rounded-[22px] p-6 sm:p-7"
        >
          <h3 className="font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
            {item.question}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{item.answer}</p>
          {item.link ? (
            <Link
              href={item.link.href}
              className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-sky-600 hover:text-sky-700"
            >
              {item.link.label}
            </Link>
          ) : null}
        </article>
      ))}
    </div>
  );
}
