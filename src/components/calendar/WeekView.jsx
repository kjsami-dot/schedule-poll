import { getWeekDays } from '../../utils/timeUtils';
import useUiStore from '../../stores/uiStore';
import HourLabels from './HourLabels';
import WeekHeader from './WeekHeader';
import TimeColumn from './TimeColumn';
import { useDragSelect } from '../../hooks/useDragSelect';
import { useBlockResize } from '../../hooks/useBlockResize';

export default function WeekView({
  blocks,
  onAddBlock,
  onDeleteBlock,
  onResizeBlock,
  isVotingMode = false,
  selectedBlockIds = [],
  onToggleBlock,
}) {
  const currentDate = useUiStore((s) => s.currentDate);
  const slotDuration = useUiStore((s) => s.slotDuration);

  // Always show all 7 days - on mobile the container scrolls horizontally
  const days = getWeekDays(currentDate);

  // Drag-to-select hook (only in creation mode)
  const { activeSelection, gridPointerHandlers } = useDragSelect({
    slotDuration,
    onBlockCreated: onAddBlock || (() => {}),
  });

  // Block resize hook
  const { previewEnd, resizingBlockId, resizeHandlers, startResize } = useBlockResize({
    slotDuration,
    onBlockResized: onResizeBlock || (() => {}),
  });

  // Combine pointer handlers
  const combinedHandlers = isVotingMode
    ? {}
    : {
        onPointerDown: gridPointerHandlers.onPointerDown,
        onPointerMove: (e) => {
          gridPointerHandlers.onPointerMove(e);
          resizeHandlers.onPointerMove(e);
        },
        onPointerUp: (e) => {
          gridPointerHandlers.onPointerUp(e);
          resizeHandlers.onPointerUp(e);
        },
      };

  return (
    <div className="flex flex-col">
      <WeekHeader days={days} />

      <div className="flex">
        <HourLabels slotDuration={slotDuration} />

        <div
          className="flex flex-1 calendar-grid"
          style={{ minWidth: '420px' }}
          {...combinedHandlers}
        >
          {days.map((day) => (
            <TimeColumn
              key={day.toISOString()}
              day={day}
              slotDuration={slotDuration}
              blocks={blocks}
              activeSelection={activeSelection}
              onDeleteBlock={onDeleteBlock}
              onResizeStart={startResize}
              resizingBlockId={resizingBlockId}
              previewEnd={previewEnd}
              isVotingMode={isVotingMode}
              selectedBlockIds={selectedBlockIds}
              onToggleBlock={onToggleBlock}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
