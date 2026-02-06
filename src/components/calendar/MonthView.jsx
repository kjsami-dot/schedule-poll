import { getMonthGrid, formatDateKey } from '../../utils/timeUtils';
import useUiStore from '../../stores/uiStore';
import { format } from 'date-fns';

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function MonthView({ blocks }) {
  const currentDate = useUiStore((s) => s.currentDate);
  const setCurrentDate = useUiStore((s) => s.setCurrentDate);
  const setCalendarView = useUiStore((s) => s.setCalendarView);

  const grid = getMonthGrid(currentDate);

  // Count blocks per day
  const blockCounts = {};
  (blocks || []).forEach((block) => {
    blockCounts[block.date] = (blockCounts[block.date] || 0) + 1;
  });

  // Click a day to jump to week view for that day
  const handleDayClick = (day) => {
    setCurrentDate(day.date.toISOString());
    setCalendarView('week');
  };

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      {/* Day name headers */}
      <div className="grid grid-cols-7 bg-gray-50 dark:bg-gray-800">
        {DAY_NAMES.map((name) => (
          <div key={name} className="py-2 text-center text-xs font-medium text-gray-500 dark:text-gray-400">
            {name}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7">
        {grid.map((day, i) => {
          const dateKey = formatDateKey(day.date);
          const count = blockCounts[dateKey] || 0;

          return (
            <div
              key={i}
              onClick={() => handleDayClick(day)}
              className={`min-h-[60px] p-1.5 border-b border-r border-gray-100 dark:border-gray-800
                cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors
                ${!day.isCurrentMonth ? 'opacity-40' : ''}`}
            >
              <div className={`text-sm ${day.isToday
                ? 'w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center'
                : 'text-gray-700 dark:text-gray-300'
              }`}>
                {format(day.date, 'd')}
              </div>

              {count > 0 && (
                <div className="mt-1">
                  <span className="inline-block px-1.5 py-0.5 text-xs rounded-full
                    bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
                    {count} slot{count > 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
