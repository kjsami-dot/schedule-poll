import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { nanoid } from 'nanoid';
import EventForm from '../components/form/EventForm';
import CalendarGrid from '../components/calendar/CalendarGrid';
import ShareLink from '../components/shared/ShareLink';
import Button from '../components/shared/Button';
import Modal from '../components/shared/Modal';
import useUiStore from '../stores/uiStore';
import { savePoll } from '../lib/supabase';
import { localToUtc } from '../utils/timezoneUtils';

export default function CreatePoll() {
  const navigate = useNavigate();
  const selectedTimezone = useUiStore((s) => s.selectedTimezone);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    videoConferencing: false,
    duration: 60,
  });

  const [blocks, setBlocks] = useState([]);
  const [publishedId, setPublishedId] = useState(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [error, setError] = useState(null);

  const handleAddBlock = useCallback((selection) => {
    const block = {
      id: nanoid(10),
      date: selection.date,
      startMinute: selection.startMinute,
      endMinute: selection.endMinute,
      utcStart: localToUtc(selection.date, selection.startMinute, selectedTimezone).toISOString(),
      utcEnd: localToUtc(selection.date, selection.endMinute, selectedTimezone).toISOString(),
    };
    setBlocks((prev) => [...prev, block]);
  }, [selectedTimezone]);

  const handleDeleteBlock = useCallback((blockId) => {
    setBlocks((prev) => prev.filter((b) => b.id !== blockId));
  }, []);

  const handleResizeBlock = useCallback((blockId, newEndMinute) => {
    setBlocks((prev) =>
      prev.map((b) => {
        if (b.id !== blockId) return b;
        return {
          ...b,
          endMinute: newEndMinute,
          utcEnd: localToUtc(b.date, newEndMinute, selectedTimezone).toISOString(),
        };
      })
    );
  }, [selectedTimezone]);

  const handlePublish = async () => {
    if (!formData.title.trim()) {
      setError('Please enter an event title.');
      return;
    }
    if (blocks.length === 0) {
      setError('Please add at least one time slot on the calendar.');
      return;
    }

    setError(null);
    setIsPublishing(true);

    try {
      const pollId = nanoid(12);
      await savePoll({
        id: pollId,
        title: formData.title.trim(),
        description: formData.description.trim(),
        location: formData.location.trim(),
        video_conferencing: formData.videoConferencing,
        duration: formData.duration,
        time_blocks: blocks,
        created_timezone: selectedTimezone,
      });

      setPublishedId(pollId);
      setShowShareModal(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Page heading */}
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Create a Scheduling Poll</h1>
      <p className="text-gray-500 mb-8">
        Set up your event details, then pick possible times below.
      </p>

      {/* Section 1: Event Details */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <EventForm formData={formData} onChange={setFormData} />
      </div>

      {/* Section 2: Add Your Times */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Add your times</h2>
        <CalendarGrid
          blocks={blocks}
          onAddBlock={handleAddBlock}
          onDeleteBlock={handleDeleteBlock}
          onResizeBlock={handleResizeBlock}
        />
      </div>

      {/* Bottom bar: status + create button */}
      <div className="flex items-center justify-between border-t border-gray-200 pt-6">
        <div className="text-sm text-gray-500">
          {blocks.length > 0
            ? `${blocks.length} time slot${blocks.length !== 1 ? 's' : ''} selected`
            : 'No times selected yet'
          }
        </div>

        <div className="flex items-center gap-3">
          {error && (
            <span className="text-sm text-red-600">{error}</span>
          )}
          <Button
            onClick={handlePublish}
            disabled={isPublishing}
            size="lg"
          >
            {isPublishing ? 'Creating...' : 'Create and share'}
          </Button>
        </div>
      </div>

      {/* Share modal */}
      <Modal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        title="Poll Created!"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Your poll is live. Share this link with your group so they can vote.
          </p>
          <ShareLink pollId={publishedId} />
          <div className="flex gap-2 mt-4">
            <Button
              variant="secondary"
              onClick={() => navigate(`/results/${publishedId}`)}
              className="flex-1"
            >
              View Results
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setShowShareModal(false);
                navigate(`/poll/${publishedId}`);
              }}
              className="flex-1"
            >
              Preview Poll
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
