import { formatMinutes } from '../../utils/timeUtils';
import { calculateOverlaps, getOverlapColor, getOverlapTextColor } from '../../utils/overlapUtils';
import { PARTICIPANT_COLORS } from '../../utils/constants';

export default function ResultsGrid({ poll, votes }) {
  if (!poll || !votes.length) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        No votes yet. Share the poll link with your group!
      </div>
    );
  }

  const overlaps = calculateOverlaps(poll, votes);
  const blocks = poll.time_blocks || [];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left py-2 px-3 border-b border-gray-200 dark:border-gray-700
              text-gray-700 dark:text-gray-300 font-medium sticky left-0 bg-white dark:bg-gray-900 z-10">
              Participant
            </th>
            {blocks.map((block) => (
              <th
                key={block.id}
                className="py-2 px-2 border-b border-gray-200 dark:border-gray-700
                  text-gray-700 dark:text-gray-300 font-medium text-center whitespace-nowrap"
              >
                <div className="text-xs">{block.date}</div>
                <div className="text-xs">{formatMinutes(block.startMinute)}-{formatMinutes(block.endMinute)}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {votes.map((vote, voteIdx) => (
            <tr key={vote.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <td className="py-2 px-3 border-b border-gray-100 dark:border-gray-800
                font-medium sticky left-0 bg-white dark:bg-gray-900 z-10">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: PARTICIPANT_COLORS[voteIdx % PARTICIPANT_COLORS.length] }}
                  />
                  {vote.participant_name}
                </div>
              </td>
              {blocks.map((block) => {
                const isAvailable = vote.selected_blocks.includes(block.id);
                return (
                  <td
                    key={block.id}
                    className={`py-2 px-2 border-b border-gray-100 dark:border-gray-800 text-center
                      ${isAvailable
                        ? 'bg-green-100 dark:bg-green-900/30'
                        : ''
                      }`}
                  >
                    {isAvailable ? (
                      <span className="text-green-600 dark:text-green-400 font-medium">Yes</span>
                    ) : (
                      <span className="text-gray-400 dark:text-gray-600">-</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}

          {/* Summary row - total available */}
          <tr className="font-medium">
            <td className="py-3 px-3 border-t-2 border-gray-300 dark:border-gray-600
              sticky left-0 bg-white dark:bg-gray-900 z-10 text-gray-700 dark:text-gray-300">
              Total Available
            </td>
            {blocks.map((block) => {
              const overlap = overlaps.find((o) => o.blockId === block.id);
              const percentage = overlap?.percentage || 0;
              const count = overlap?.availableCount || 0;

              return (
                <td
                  key={block.id}
                  className={`py-3 px-2 border-t-2 border-gray-300 dark:border-gray-600
                    text-center ${getOverlapColor(percentage)} ${getOverlapTextColor(percentage)}`}
                >
                  <div className="font-bold">{count}/{votes.length}</div>
                  <div className="text-xs">{percentage}%</div>
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>

      {/* Best time highlight */}
      {overlaps.length > 0 && overlaps[0].availableCount > 0 && (
        <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <p className="text-sm font-medium text-green-800 dark:text-green-200">
            Best time: {overlaps[0].date}{' '}
            {formatMinutes(overlaps[0].startMinute)}-{formatMinutes(overlaps[0].endMinute)}
            {' '}({overlaps[0].availableCount} of {overlaps[0].totalVoters} available)
          </p>
          {overlaps[0].participants.length > 0 && (
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">
              Available: {overlaps[0].participants.join(', ')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
