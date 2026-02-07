import { formatDayHeader } from '../../utils/timeUtils';
import { isSameDay, format } from 'date-fns';

export default function WeekHeader({ days }) {
  const today = new Date();

  return (
    <div className="flex border-b border-gray-200 sticky top-0 bg-white z-20">
      {/* Empty space matching the hour labels width */}
      <div className="w-20 shrink-0" />

      <div className="flex flex-1" style={{ minWidth: '420px' }}>
      {days.map((day) => {
        const isToday = isSameDay(day, today);
        return (
          <div
            key={day.toISOString()}
            className={`flex-1 text-center py-3 border-l border-gray-200 first:border-l-0
              ${isToday ? 'bg-indigo-50' : ''}`}
          >
            <div className={`text-xs font-medium uppercase ${isToday ? 'text-indigo-600' : 'text-gray-500'}`}>
              {format(day, 'EEE')}
            </div>
            <div className={`text-lg font-semibold ${isToday ? 'text-indigo-600' : 'text-gray-800'}`}>
              {format(day, 'd')}
            </div>
          </div>
        );
      })}
      </div>
    </div>
  );
}
