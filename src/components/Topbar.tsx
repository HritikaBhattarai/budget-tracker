
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import type { TopbarProps } from "../types/TopbarTypes";
import Button from "./Button";

function Topbar({
  title,
  subtitle,
  month = "Dec 2026",
  onPreviousMonth,
  onNextMonth,
  showMonthSelector = true,
  showExportButton = true,
  exportDisabled = false,
}: TopbarProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-surface px-6 py-5">
      {/* Page heading */}
      <div>
        <h1 className="font-display text-2xl font-semibold text-text-primary">
          {title}
        </h1>
        <p className="mt-1 text-sm text-text-secondary">{subtitle}</p>
      </div>

      <div className="flex items-center gap-2">
        {/* Month selector */}
        {showMonthSelector && (
          <div className="flex items-center gap-3 rounded-lg border border-border bg-surface-low p-1">
            <button type="button" onClick={onPreviousMonth} className="p-2">
              <ChevronLeft size={18} />
            </button>

            <span className="min-w-20 text-center text-sm font-medium">
              {month}
            </span>

            <button type="button" onClick={onNextMonth} className="p-2">
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* Export button */}
        {showExportButton && (
          <Button
            label="Export CSV"
            variant="outline"
            icon={<Download size={17} />}
            disabled={exportDisabled}
            className="flex items-center gap-2"
          />
        )}
      </div>
    </header>
  );
}

export default Topbar;
