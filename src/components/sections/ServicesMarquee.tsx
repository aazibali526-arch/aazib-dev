interface ServicesMarqueeProps {
  items: string[];
}

export function ServicesMarquee({ items }: ServicesMarqueeProps) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];

  return (
    <section
      aria-label="Everything I offer"
      className="overflow-hidden bg-surface-50 py-10 md:py-12 lg:py-14"
    >
      <div className="flex flex-col gap-4">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="marquee">
            <ul
              className="marquee-track"
              data-direction={rowIndex % 2 === 1 ? "reverse" : "forward"}
            >
              {[...row, ...row].map((item, i) => (
                <li
                  key={`${item}-${i}`}
                  aria-hidden={i >= row.length ? true : undefined}
                  className="mr-4 flex shrink-0 items-center gap-3 rounded-pill border border-border bg-white px-5 py-3 font-tag text-sm text-ink-900 shadow-card"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-pill bg-blue-600"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}