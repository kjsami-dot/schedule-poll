import { SLOT_HEIGHT } from '../../utils/constants';
import { formatMinutes } from '../../utils/timeUtils';

export default function TimeBlock({
  block,
  slotDuration,
  onDelete,
  onResizeStart,
  previewEnd,
  isVotingMode = false,
  isSelected = false,
  onToggle,
}) {
  const endMinute = previewEnd ?? block.endMinute;
  const top = (block.startMinute / slotDuration) * SLOT_HEIGHT;
  const height = ((endMinute - block.startMinute) / slotDuration) * SLOT_HEIGHT;

  const handleContextMenu = (e) => {
    e.preventDefault();
    if (onDelete) onDelete(block.id);
  };

  // Voting mode: clickable blocks that toggle green/gray
  if (isVotingMode) {
    return (
      <div
        style={{ top: `${top}px`, height: `${height}px` }}
        className={`absolute left-1 right-1 rounded-md cursor-pointer border-2 z-10
          flex flex-col items-center justify-center text-xs font-medium transition-colors
          ${isSelected
            ? 'bg-green-100 border-green-500 text-green-800'
            : 'bg-gray-50 border-gray-300 text-gray-500 hover:border-indigo-400 hover:bg-indigo-50'
          }`}
        onClick={() => onToggle && onToggle(block.id)}
      >
        <span className="font-semibold">{formatMinutes(block.startMinute)}</span>
        <span className="text-[10px]">to</span>
        <span className="font-semibold">{formatMinutes(endMinute)}</span>
      </div>
    );
  }

  // Creation mode: draggable blocks with delete + resize
  return (
    <div
      style={{ top: `${top}px`, height: `${height}px` }}
      className="absolute left-1 right-1 rounded-md bg-indigo-500 text-white
        shadow-sm z-10 flex flex-col cursor-default group"
      onContextMenu={handleContextMenu}
    >
      {/* Block content */}
      <div className="flex-1 px-2 py-1 overflow-hidden flex flex-col justify-center">
        <div className="text-xs font-semibold leading-tight">
          {formatMinutes(block.startMinute)}
        </div>
        <div className="text-xs leading-tight">
          {formatMinutes(endMinute)}
        </div>
      </div>

      {/* Delete button (shows on hover) */}
      {onDelete && (
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(block.id); }}
          className="absolute top-0 right-0 w-5 h-5 flex items-center justify-center
            bg-red-500 text-white rounded-bl-md rounded-tr-md text-xs
            opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
          aria-label="Delete time block"
        >
          x
        </button>
      )}

      {/* Resize handle at the bottom */}
      {onResizeStart && (
        <div
          className="h-2 cursor-ns-resize bg-indigo-700 rounded-b-md hover:bg-indigo-800"
          onPointerDown={(e) => onResizeStart(e, block.id, block.startMinute)}
        />
      )}
    </div>
  );
}
