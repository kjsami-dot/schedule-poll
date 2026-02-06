import { useState } from 'react';
import Button from './Button';

export default function ShareLink({ pollId }) {
  const [copied, setCopied] = useState(false);

  const url = `${window.location.origin}/poll/${pollId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = url;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Share this link with your group:
      </label>
      <div className="flex gap-2">
        <input
          type="text"
          readOnly
          value={url}
          className="flex-1 px-3 py-2 text-sm rounded-lg border border-gray-300 bg-gray-50
            dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
          onClick={(e) => e.target.select()}
        />
        <Button onClick={handleCopy} variant={copied ? 'primary' : 'secondary'} size="md">
          {copied ? 'Copied!' : 'Copy'}
        </Button>
      </div>
    </div>
  );
}
