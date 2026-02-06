import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ResultsGrid from '../components/results/ResultsGrid';
import ExportButton from '../components/results/ExportButton';
import ShareLink from '../components/shared/ShareLink';
import Button from '../components/shared/Button';
import { fetchPoll, fetchVotes } from '../lib/supabase';

export default function ResultsPoll() {
  const { id: pollId } = useParams();
  const navigate = useNavigate();

  const [poll, setPoll] = useState(null);
  const [votes, setVotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load poll and votes
  useEffect(() => {
    async function load() {
      try {
        const pollData = await fetchPoll(pollId);
        if (!pollData) {
          setError('Poll not found.');
          return;
        }
        setPoll(pollData);

        const votesData = await fetchVotes(pollId);
        setVotes(votesData);
      } catch (err) {
        setError('Failed to load results.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [pollId]);

  // Refresh votes
  const handleRefresh = async () => {
    try {
      const votesData = await fetchVotes(pollId);
      setVotes(votesData);
    } catch {
      // Silently fail on refresh
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <div className="animate-pulse text-gray-500 dark:text-gray-400">Loading results...</div>
      </div>
    );
  }

  if (error) {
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

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Event info */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{poll.title}</h1>
        {poll.description && (
          <p className="text-gray-600 dark:text-gray-400 mt-1">{poll.description}</p>
        )}
        <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
          {poll.location && <span>Location: {poll.location}</span>}
          <span>{poll.duration} min</span>
          <span>{votes.length} vote{votes.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Actions bar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <Button variant="secondary" size="sm" onClick={handleRefresh}>
          <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </Button>
        {votes.length > 0 && <ExportButton poll={poll} votes={votes} />}
        <Link to={`/poll/${pollId}`}>
          <Button variant="secondary" size="sm">
            Vote on this poll
          </Button>
        </Link>
      </div>

      {/* Share link */}
      <div className="mb-6">
        <ShareLink pollId={pollId} />
      </div>

      {/* Results grid */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
          Availability Results
        </h2>
        <ResultsGrid poll={poll} votes={votes} />
      </div>
    </div>
  );
}
