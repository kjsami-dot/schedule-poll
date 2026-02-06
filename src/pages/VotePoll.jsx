import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { nanoid } from 'nanoid';
import CalendarGrid from '../components/calendar/CalendarGrid';
import Button from '../components/shared/Button';
import useUiStore from '../stores/uiStore';
import { fetchPoll, saveVote } from '../lib/supabase';

export default function VotePoll() {
  const { id: pollId } = useParams();
  const navigate = useNavigate();
  const selectedTimezone = useUiStore((s) => s.selectedTimezone);

  const [poll, setPoll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Voter info
  const [participantName, setParticipantName] = useState('');
  const [selectedBlocks, setSelectedBlocks] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Load the poll
  useEffect(() => {
    async function load() {
      try {
        const data = await fetchPoll(pollId);
        if (!data) {
          setError('Poll not found. It may have been deleted or the link is incorrect.');
          return;
        }
        setPoll(data);
      } catch (err) {
        setError('Failed to load poll. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [pollId]);

  // Toggle a time block selection
  const handleToggleBlock = useCallback((blockId) => {
    setSelectedBlocks((prev) =>
      prev.includes(blockId)
        ? prev.filter((id) => id !== blockId)
        : [...prev, blockId]
    );
  }, []);

  // Submit the vote
  const handleSubmit = async () => {
    if (!participantName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (selectedBlocks.length === 0) {
      setError('Please select at least one time slot you are available for.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await saveVote({
        id: nanoid(10),
        poll_id: pollId,
        participant_name: participantName.trim(),
        selected_blocks: selectedBlocks,
        timezone: selectedTimezone,
      });
      setSubmitted(true);
    } catch (err) {
      setError('Failed to submit vote. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <div className="animate-pulse text-gray-500 dark:text-gray-400">Loading poll...</div>
      </div>
    );
  }

  if (error && !poll) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800
          rounded-xl p-6 max-w-md mx-auto">
          <p className="text-red-700 dark:text-red-300">{error}</p>
          <Button variant="secondary" onClick={() => navigate('/')} className="mt-4">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800
          rounded-xl p-6 max-w-md mx-auto">
          <svg className="w-12 h-12 text-green-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-lg font-semibold text-green-800 dark:text-green-200">Vote Submitted!</h2>
          <p className="text-sm text-green-600 dark:text-green-400 mt-1">
            Thanks, {participantName}! Your availability has been recorded.
          </p>
          <div className="flex gap-2 mt-4 justify-center">
            <Button variant="secondary" onClick={() => navigate(`/results/${pollId}`)}>
              View Results
            </Button>
            <Button variant="primary" onClick={() => { setSubmitted(false); setParticipantName(''); setSelectedBlocks([]); }}>
              Vote Again (different person)
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Event info header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{poll.title}</h1>
        {poll.description && (
          <p className="text-gray-600 dark:text-gray-400 mt-1">{poll.description}</p>
        )}
        <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
          {poll.location && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {poll.location}
            </span>
          )}
          {poll.video_conferencing && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Video call
            </span>
          )}
          <span>{poll.duration} min</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: voter name + instructions */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Your Name *
              </label>
              <input
                type="text"
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                placeholder="e.g., Alice"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900
                  dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100
                  focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-400">
              <p className="font-medium mb-1">How to vote:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Enter your name above</li>
                <li>Click the green time blocks when you are available</li>
                <li>Click Submit when done</li>
              </ol>
            </div>

            {selectedBlocks.length > 0 && (
              <p className="text-sm text-indigo-600 dark:text-indigo-400">
                {selectedBlocks.length} time slot{selectedBlocks.length !== 1 ? 's' : ''} selected
              </p>
            )}

            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800
                rounded-lg text-sm text-red-700 dark:text-red-300">
                {error}
              </div>
            )}

            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              size="lg"
              className="w-full"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Vote'}
            </Button>
          </div>
        </div>

        {/* Right: calendar in voting mode */}
        <div className="lg:col-span-3">
          <CalendarGrid
            blocks={poll.time_blocks || []}
            isVotingMode
            selectedBlockIds={selectedBlocks}
            onToggleBlock={handleToggleBlock}
          />
        </div>
      </div>
    </div>
  );
}
