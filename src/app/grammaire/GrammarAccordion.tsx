"use client";

import { useState } from "react";
import { grammar, type Block } from "@/data/grammar";

function renderBlock(block: Block, key: number) {
  switch (block.type) {
    case "p":
      return (
        <p key={key} className="text-sage">
          {block.text}
        </p>
      );
    case "rule":
      return (
        <p
          key={key}
          className="rounded-card border-l-2 border-straw bg-straw/10 px-4 py-3 text-sm text-raffia"
        >
          {block.text}
        </p>
      );
    case "note":
      return (
        <p
          key={key}
          className="rounded-card border-l-2 border-cord bg-cord/10 px-4 py-3 text-sm text-sage"
        >
          {block.text}
        </p>
      );
    case "table":
      return (
        <div key={key} className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-sm">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th
                    key={h}
                    className="border-b border-hill-line px-3 py-2 text-left font-mark text-[0.65rem] uppercase tracking-widest text-sage"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={`border-b border-hill-line/40 px-3 py-2 align-top ${
                        c === 0 ? "font-display text-raffia" : "text-sage"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "example":
      return (
        <div
          key={key}
          className="rounded-card border border-hill-line bg-hill-surface px-4 py-3"
        >
          <p className="font-display text-lg text-raffia">{block.ki}</p>
          <p className="mt-0.5 text-sm text-sage">{block.fr}</p>
          {block.note && (
            <p className="mt-1 text-xs italic text-straw/90">{block.note}</p>
          )}
        </div>
      );
  }
}

export default function GrammarAccordion() {
  const [open, setOpen] = useState<string | null>(grammar[0].id);

  return (
    <div className="space-y-3">
      {grammar.map((section, i) => {
        const isOpen = open === section.id;
        return (
          <section key={section.id} className="card overflow-hidden">
            <h2>
              <button
                onClick={() => setOpen(isOpen ? null : section.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-4 px-5 py-4 text-left"
              >
                <span className="font-mark text-sm text-straw">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-lg text-raffia">
                  {section.title}
                </span>
                <span
                  className={`text-sage transition-transform ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden
                >
                  +
                </span>
              </button>
            </h2>
            {isOpen && (
              <div className="space-y-4 border-t border-hill-line px-5 py-5">
                <p className="text-sage">{section.lead}</p>
                {section.blocks.map(renderBlock)}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
