import { SLOT_HEIGHT } from '../../utils/constants';

export default function TimeSlot({ date, minute, isHighlighted, isHour }) {
  return (
    <div
      data-slot="true"
      data-date={date}
      data-minute={minute}
      style={{ height: `${SLOT_HEIGHT}px` }}
      className={`border-b border-r border-r-gray-200
        ${isHour ? 'border-b-gray-200' : 'border-b-gray-100'}
        ${isHighlighted ? 'bg-indigo-100' : 'hover:bg-blue-50'}`}
    />
  );
}
