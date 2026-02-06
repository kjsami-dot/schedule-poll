// Calculate how many participants are available for each time block
export function calculateOverlaps(poll, votes) {
  if (!poll || !poll.time_blocks) return [];

  const totalVoters = votes.length;

  return poll.time_blocks.map((block) => {
    const availableVoters = votes.filter((vote) =>
      vote.selected_blocks.includes(block.id)
    );

    const percentage = totalVoters > 0
      ? Math.round((availableVoters.length / totalVoters) * 100)
      : 0;

    return {
      blockId: block.id,
      date: block.date,
      startMinute: block.startMinute,
      endMinute: block.endMinute,
      availableCount: availableVoters.length,
      totalVoters,
      percentage,
      participants: availableVoters.map((v) => v.participant_name),
    };
  }).sort((a, b) => b.availableCount - a.availableCount);
}

// Get a color class based on what percentage of people are available
export function getOverlapColor(percentage) {
  if (percentage === 100) return 'bg-green-500';
  if (percentage >= 75) return 'bg-green-300 dark:bg-green-700';
  if (percentage >= 50) return 'bg-yellow-300 dark:bg-yellow-700';
  if (percentage >= 25) return 'bg-orange-300 dark:bg-orange-700';
  if (percentage > 0) return 'bg-red-300 dark:bg-red-700';
  return 'bg-gray-200 dark:bg-gray-700';
}

// Get text color class for contrast on overlap backgrounds
export function getOverlapTextColor(percentage) {
  if (percentage >= 75) return 'text-green-900 dark:text-green-100';
  if (percentage >= 50) return 'text-yellow-900 dark:text-yellow-100';
  if (percentage >= 25) return 'text-orange-900 dark:text-orange-100';
  return 'text-gray-700 dark:text-gray-300';
}
