import { TIMEZONE_LIST } from '../../utils/constants';
import useUiStore from '../../stores/uiStore';

export default function TimezoneSelect({ compact = false }) {
  const selectedTimezone = useUiStore((s) => s.selectedTimezone);
  const setTimezone = useUiStore((s) => s.setTimezone);

  return (
    <select
      value={selectedTimezone}
      onChange={(e) => setTimezone(e.target.value)}
      aria-label="Select timezone"
      className={`rounded-lg border border-gray-300 bg-white text-gray-700
        dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200
        focus:outline-none focus:ring-2 focus:ring-indigo-500
        ${compact ? 'px-2 py-1 text-xs' : 'px-3 py-2 text-sm'}`}
    >
      {TIMEZONE_LIST.map((tz) => (
        <option key={tz.value} value={tz.value}>
          {tz.label}
        </option>
      ))}
    </select>
  );
}
