import Toggle from '../shared/Toggle';
import DurationSelect from './DurationSelect';
import useUiStore from '../../stores/uiStore';
import { SLOT_INCREMENTS } from '../../utils/constants';

export default function EventForm({ formData, onChange, readOnly = false }) {
  const slotDuration = useUiStore((s) => s.slotDuration);
  const setSlotDuration = useUiStore((s) => s.setSlotDuration);

  const handleChange = (field) => (e) => {
    onChange({ ...formData, [field]: e.target.value });
  };

  const inputClass = `w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900
    focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
    disabled:opacity-60 disabled:cursor-not-allowed`;

  return (
    <div className="space-y-5">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={handleChange('title')}
          placeholder="What's the occasion?"
          disabled={readOnly}
          className={inputClass}
          required
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <textarea
          value={formData.description}
          onChange={handleChange('description')}
          placeholder="Include things like an agenda, instructions, or other details"
          disabled={readOnly}
          rows={3}
          className={inputClass}
        />
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Location <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          value={formData.location}
          onChange={handleChange('location')}
          placeholder="Where will this happen?"
          disabled={readOnly}
          className={inputClass}
        />
      </div>

      {/* Video conferencing toggle */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">Video Conferencing</span>
        <Toggle
          enabled={formData.videoConferencing}
          onChange={(val) => onChange({ ...formData, videoConferencing: val })}
          label="Video conferencing"
        />
      </div>

      {!readOnly && (
        <>
          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
            <DurationSelect
              value={formData.duration}
              onChange={(val) => onChange({ ...formData, duration: val })}
            />
          </div>

          {/* Time slot increment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time Slot Increment</label>
            <div className="flex gap-2">
              {SLOT_INCREMENTS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSlotDuration(opt.value)}
                  className={`px-3 py-1.5 text-sm rounded-lg border transition-colors
                    ${slotDuration === opt.value
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-indigo-400'
                    }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
