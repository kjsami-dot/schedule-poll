import { generateTimeSlots, formatDateKey } from '../../utils/timeUtils';
import TimeSlot from './TimeSlot';
import TimeBlock from './TimeBlock';

export default function TimeColumn({
  day,
  slotDuration,
  blocks,
  activeSelection,
  onDeleteBlock,
  onResizeStart,
  resizingBlockId,
  previewEnd,
  isVotingMode = false,
  selectedBlockIds = [],
  onToggleBlock,
}) {
  const slots = generateTimeSlots(slotDuration);
  const dateKey = formatDateKey(day);

  // Get blocks for this specific day
  const dayBlocks = blocks.filter((b) => b.date === dateKey);

  return (
    <div className="flex-1 relative border-l border-gray-200 dark:border-gray-700 first:border-l-0 overflow-hidden">
      {/* Time slot cells */}
      {slots.map((slot) => {
        const isHighlighted =
          activeSelection &&
          activeSelection.date === dateKey &&
          slot.minutes >= activeSelection.startMinute &&
          slot.minutes < activeSelection.endMinute;

        const isHour = slot.minutes % 60 === 0;

        return (
          <TimeSlot
            key={slot.minutes}
            date={dateKey}
            minute={slot.minutes}
            isHighlighted={isHighlighted}
            isHour={isHour}
          />
        );
      })}

      {/* Time blocks overlaid on top of slots */}
      {dayBlocks.map((block) => (
        <TimeBlock
          key={block.id}
          block={block}
          slotDuration={slotDuration}
          onDelete={isVotingMode ? undefined : onDeleteBlock}
          onResizeStart={isVotingMode ? undefined : onResizeStart}
          previewEnd={resizingBlockId === block.id ? previewEnd : undefined}
          isVotingMode={isVotingMode}
          isSelected={selectedBlockIds.includes(block.id)}
          onToggle={onToggleBlock}
        />
      ))}
    </div>
  );
}
