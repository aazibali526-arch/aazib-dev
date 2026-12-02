import { ChevronDown } from "lucide-react";
import { IconNode } from "@/components/ui/IconNode";
import type { FaqCategory } from "@/data/content";
import { cn } from "@/lib/utils";

interface FaqListProps {
  categories: FaqCategory[];
}

const summaryReset = "list-none [&::-webkit-details-marker]:hidden";

export function FaqList({ categories }: FaqListProps) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4">
      {categories.map((category, categoryIndex) => (
        <details
          key={category.id}
          open={categoryIndex === 0}
          className="group/category rounded-card border border-border bg-white shadow-card transition-[border-color,box-shadow] duration-500 ease-smooth hover:border-border-strong hover:shadow-card-hover"
        >
          <summary
            className={cn(
              "flex min-h-11 cursor-pointer items-center gap-3 p-4 md:gap-4 md:px-6",
              summaryReset,
            )}
          >
            <IconNode icon={category.icon} variant="strength" />
            <h3 className="min-w-0 flex-1 font-display text-lg font-semibold leading-[1.3] text-ink-900 md:text-xl lg:text-2xl">
              {category.title}
            </h3>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={2}
              className="size-5 shrink-0 text-blue-600 transition-transform duration-300 ease-smooth group-open/category:rotate-180"
            />
          </summary>

          <div className="flex flex-col border-t border-border-strong">
            {category.items.map((item) => (
              <details
                key={item.question}
                className="group/question border-b border-border last:border-b-0"
              >
                <summary
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center justify-between gap-4 px-4 py-3 transition-colors duration-300 ease-smooth hover:bg-surface-50 md:px-6",
                    summaryReset,
                  )}
                >
                  <h4 className="min-w-0 font-display text-[15px] font-semibold leading-[1.3] text-ink-900 md:text-base lg:text-lg">
                    {item.question}
                  </h4>
                  <ChevronDown
                    aria-hidden="true"
                    strokeWidth={2}
                    className="size-4 shrink-0 text-blue-600 transition-transform duration-300 ease-smooth group-open/question:rotate-180"
                  />
                </summary>
                <p className="px-4 pb-4 text-justify font-body text-[13px] leading-[1.6] text-slate-600 md:px-6 md:text-sm lg:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}