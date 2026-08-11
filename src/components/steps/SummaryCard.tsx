// Reusable nested summary card layer customized for Neural-Dark standards
export function SummaryCard({
  label,
  value,
  onEdit,
  editLabel,
}: {
  label: string;
  value: string;
  onEdit: () => void;
  editLabel: string;
}) {
  return (
    <div
      className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 dark:bg-slate-900/30 dark:border-slate-800/80 dark:hover:border-slate-800 text-left transition-all flex items-center justify-between gap-4"
      data-testid={`sum-${label}`}
    >
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          {label}
        </p>
        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-200 mt-1 truncate tracking-wide">
          {value}
        </p>
      </div>
      <button
        onClick={onEdit}
        className="text-xs sm:text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-semibold transition-colors cursor-pointer select-none whitespace-nowrap"
        aria-label={editLabel}
      >
        Edit
      </button>
    </div>
  );
}
