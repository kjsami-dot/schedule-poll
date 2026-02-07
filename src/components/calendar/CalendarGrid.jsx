import useUiStore from '../../stores/uiStore';
import WeekView from './WeekView';
import MonthView from './MonthView';
import CalendarNav from './CalendarNav';
import ViewToggle from './ViewToggle';
import TimezoneSelect from '../form/TimezoneSelect';

export default function CalendarGrid({
  blocks,
  onAddBlock,
  onDeleteBlock,
  onResizeBlock,
  isVotingMode = false,
  selectedBlockIds = [],
  onToggleBlock,
}) {
  const calendarView = useUiStore((s) => s.calendarView);

  return (
    <div>
      {/* Tab bar: Week / Month */}
      <ViewToggle />

      {/* Navigation bar: arrows, today, date range, timezone */}
      <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-b border-gray-200">
        <CalendarNav />
        <TimezoneSelect compact />
      </div>

      {/* Calendar body - scrollable both directions */}
      <div className="border border-gray-200 rounded-b-lg bg-white">
        <div className="overflow-x-auto overflow-y-auto" style={{ maxHeight: '520px' }}>
          {calendarView === 'week' ? (
            <WeekView
              blocks={blocks}
              onAddBlock={onAddBlock}
              onDeleteBlock={onDeleteBlock}
              onResizeBlock={onResizeBlock}
              isVotingMode={isVotingMode}
              selectedBlockIds={selectedBlockIds}
              onToggleBlock={onToggleBlock}
            />
          ) : (
            <MonthView blocks={blocks} />
          )}
        </div>
      </div>

      {!isVotingMode && (
        <p className="text-xs text-gray-400 mt-2">
          Click and drag on the calendar to add time slots. Hover over a block to delete it.
        </p>
      )}
    </div>
  );
}
