// OTC-39: menu prices are indicative until the receipt is matched. Keep the
// wording here so it reads the same everywhere it appears.

/** Full notice, shown once where people pick their orders. */
export const INDICATIVE_PRICES_NOTE =
  "Prices are indicative and may differ from the restaurant's actual prices. Final amounts are based on the receipt.";

/** Short label next to a single price or total before the receipt is matched. */
export const INDICATIVE_LABEL = "Indicative";

/** Short line under a price or total before the receipt is matched. */
export const INDICATIVE_SHORT_NOTE = "Indicative price. The receipt sets the final amount.";

/** Small, non-blocking line of text: no dismiss button, doesn't push the menu down much. */
export function IndicativePricesNote({ short = false, className = "" }: { short?: boolean; className?: string }) {
  return (
    <p className={`flex items-start gap-1.5 text-xs text-ink-soft ${className}`}>
      <span aria-hidden>ⓘ</span>
      <span>{short ? INDICATIVE_SHORT_NOTE : INDICATIVE_PRICES_NOTE}</span>
    </p>
  );
}
