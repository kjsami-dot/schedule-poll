import Button from '../shared/Button';
import { generateCsv, downloadCsv } from '../../utils/csvExport';
import useUiStore from '../../stores/uiStore';

export default function ExportButton({ poll, votes }) {
  const timezone = useUiStore((s) => s.selectedTimezone);

  const handleExport = () => {
    const csv = generateCsv(poll, votes, timezone);
    const filename = `${poll.title.replace(/\s+/g, '_')}_results.csv`;
    downloadCsv(csv, filename);
  };

  return (
    <Button variant="secondary" size="sm" onClick={handleExport}>
      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      Export CSV
    </Button>
  );
}
