import useUiStore from '../../stores/uiStore';

export default function ViewToggle() {
  const calendarView = useUiStore((s) => s.calendarView);
  const setCalendarView = useUiStore((s) => s.setCalendarView);

  return (
    <div className="flex border-b border-gray-200">
      <button
        onClick={() => setCalendarView('week')}
        className={`px-5 py-3 text-sm font-medium transition-colors relative
          ${calendarView === 'week'
            ? 'text-indigo-600'
            : 'text-gray-500 hover:text-gray-700'
          }`}
      >
        Week
        {calendarView === 'week' && (
          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
        )}
      </button>
      <button
        onClick={() => setCalendarView('month')}
        className={`px-5 py-3 text-sm font-medium transition-colors relative
          ${calendarView === 'month'
            ? 'text-indigo-600'
            : 'text-gray-500 hover:text-gray-700'
          }`}
      >
        Month
        {calendarView === 'month' && (
          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
        )}
      </button>
    </div>
  );
}
