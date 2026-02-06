import { formatMinutes } from './timeUtils';

// Generate a CSV string from poll results
export function generateCsv(poll, votes, timezone) {
  const participantNames = votes.map((v) => v.participant_name);

  // Header row
  const headers = ['Time Slot', ...participantNames, 'Total Available'];

  // One row per time block
  const rows = poll.time_blocks.map((block) => {
    const timeLabel = `${block.date} ${formatMinutes(block.startMinute)}-${formatMinutes(block.endMinute)}`;

    const voterCells = votes.map((vote) =>
      vote.selected_blocks.includes(block.id) ? 'Yes' : 'No'
    );

    const totalAvailable = votes.filter((v) =>
      v.selected_blocks.includes(block.id)
    ).length;

    return [timeLabel, ...voterCells, totalAvailable];
  });

  // Build CSV string with proper escaping
  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  return csvContent;
}

// Trigger a file download in the browser
export function downloadCsv(csvContent, filename) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
