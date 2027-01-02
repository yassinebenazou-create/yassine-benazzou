import Link from "@/components/localized-link";
import { Fragment, type ReactNode } from "react";

function inlineContent(text: string, key: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > cursor) {
      parts.push(text.slice(cursor, match.index));
    }

    const [, label, href] = match;
    parts.push(
      href.startsWith("/") ? (
        <Link key={`${key}-${match.index}`} href={href} className="font-medium text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-900">
          {label}
        </Link>
      ) : (
        <a key={`${key}-${match.index}`} href={href} className="font-medium text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-900">
          {label}
        </a>
      ),
    );
    cursor = match.index + match[0].length;
  }

  if (cursor < text.length) parts.push(text.slice(cursor));
  return parts;
}

function isListBlock(block: string) {
  return block.split("\n").every((line) => line.startsWith("- "));
}

function isTableBlock(block: string) {
  return block.startsWith("|") && block.includes("\n|");
}

export function BlogMarkdown({ content, figure }: { content: string; figure?: ReactNode }) {
  const blocks = content.trim().split(/\n\s*\n/).filter(Boolean);
  // The figure goes just before the third section, where a long text needs a break.
  const figureIndex = blocks.flatMap((block, index) => (block.startsWith("## ") ? [index] : []))[2];

  return (
    <div className="space-y-6 text-base leading-8 text-slate-700 sm:text-[1.0625rem]">
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) {
          return (
            <h3 key={index} className="font-display pt-2 text-xl font-semibold leading-snug text-[#173652] sm:text-2xl">
              {block.slice(4)}
            </h3>
          );
        }
        if (block.startsWith("## ")) {
          return (
            <Fragment key={index}>
              {index === figureIndex ? figure : null}
              <h2 className="font-display pt-5 text-2xl font-bold leading-tight tracking-tight text-[#173652] sm:text-3xl">
                {block.slice(3)}
              </h2>
            </Fragment>
          );
        }
        if (isListBlock(block)) {
          return (
            <ul key={index} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              {block.split("\n").map((line, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                  <span>{inlineContent(line.slice(2), `${index}-${itemIndex}`)}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (isTableBlock(block)) {
          const rows = block.split("\n").filter((line) => line.startsWith("|") && !/^\|[-\s|]+\|$/.test(line));
          const parsedRows = rows.map((row) => row.split("|").slice(1, -1).map((cell) => cell.trim()));
          const [headers, ...bodyRows] = parsedRows;

          return (
            <div key={index} className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead className="bg-sky-50 text-[#173652]">
                  <tr>{headers?.map((cell) => <th key={cell} scope="col" className="px-4 py-3 font-semibold">{cell}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bodyRows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td key={`${rowIndex}-${cellIndex}`} className="px-4 py-3 align-top text-slate-600">
                          {cellIndex === 0 ? <strong className="text-slate-900">{cell}</strong> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return <p key={index}>{inlineContent(block.replace(/\n/g, " "), `p-${index}`)}</p>;
      })}
    </div>
  );
}
