import { useState, useEffect } from 'react';
import { getWeekDays } from '../../utils/timeUtils';
import useUiStore from '../../stores/uiStore';
import HourLabels from './HourLabels';
import WeekHeader from './WeekHeader';
import TimeColumn from './TimeColumn';
import { useDragSelect } from '../../hooks/useDragSelect';
import { useBlockResize } from '../../hooks/useBlockResize';

// Show fewer days on smaller screens
function useVisibleDayCount() {
  const [count, setCount] = useState(7);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      if (width < 640) setCount(3);       // mobile: 3 days
      else if (width < 1024) setCount(5); // tablet: 5 days
      else setCount(7);                   // desktop: full week
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return count;
}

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
  const visibleDayCount = useVisibleDayCount();

  const allDays = getWeekDays(currentDate);
  // On mobile, show a subset of days centered around the middle of the week
  const startIdx = Math.max(0, Math.floor((7 - visibleDayCount) / 2));
  const days = allDays.slice(startIdx, startIdx + visibleDayCount);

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
