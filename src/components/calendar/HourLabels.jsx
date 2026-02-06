import { generateTimeSlots } from '../../utils/timeUtils';
import { SLOT_HEIGHT } from '../../utils/constants';

export default function HourLabels({ slotDuration }) {
  const slots = generateTimeSlots(slotDuration);
  const totalHeight = slots.length * SLOT_HEIGHT;

  return (
    <div
      className="shrink-0 w-20 relative bg-white z-10"
      style={{ height: `${totalHeight}px` }}
    >
      {slots.map((slot, i) => (
        <div
          key={slot.minutes}
          className="absolute right-0 pr-3 flex items-center"
          style={{
            top: `${i * SLOT_HEIGHT}px`,
            height: `${SLOT_HEIGHT}px`,
          }}
        >
          <span className="text-xs font-medium text-gray-500 whitespace-nowrap">
            {slot.label}
          </span>
        </div>
      ))}
    </div>
  );
}
