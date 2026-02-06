import Button from '../shared/Button';
import useUiStore from '../../stores/uiStore';
import { nextWeek, prevWeek, nextMonth, prevMonth, formatMonthHeader } from '../../utils/timeUtils';
import { format, startOfWeek, endOfWeek } from 'date-fns';

export default function CalendarNav() {
  const currentDate = useUiStore((s) => s.currentDate);
  const setCurrentDate = useUiStore((s) => s.setCurrentDate);
  const calendarView = useUiStore((s) => s.calendarView);

  const goBack = () => {
    setCurrentDate(calendarView === 'week' ? prevWeek(currentDate) : prevMonth(currentDate));
  };

  const goForward = () => {
    setCurrentDate(calendarView === 'week' ? nextWeek(currentDate) : nextMonth(currentDate));
  };

  const goToday = () => {
    setCurrentDate(new Date().toISOString());
  };

  let label;
  if (calendarView === 'week') {
    const ws = startOfWeek(new Date(currentDate), { weekStartsOn: 1 });
    const we = endOfWeek(new Date(currentDate), { weekStartsOn: 1 });
    label = `${format(ws, 'd')}\u2013${format(we, 'd MMMM')}`;
  } else {
    label = formatMonthHeader(currentDate);
  }

  return (
    <div className="flex items-center gap-1">
      <button onClick={goBack} className="p-1.5 rounded hover:bg-gray-100" aria-label="Previous">
        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button onClick={goForward} className="p-1.5 rounded hover:bg-gray-100" aria-label="Next">
        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <button
        onClick={goToday}
        className="ml-1 px-3 py-1 text-sm text-indigo-600 font-medium rounded hover:bg-indigo-50"
      >
        Today
      </button>
      <span className="text-sm font-semibold text-gray-800 ml-2">
        {label}
      </span>
    </div>
  );
}
