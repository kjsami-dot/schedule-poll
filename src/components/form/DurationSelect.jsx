import { DURATION_OPTIONS } from '../../utils/constants';

export default function DurationSelect({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {DURATION_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`px-3 py-1.5 text-sm rounded-lg border transition-colors
            ${value === opt.value
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-gray-700 border-gray-300 hover:border-indigo-400 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600'
            }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
