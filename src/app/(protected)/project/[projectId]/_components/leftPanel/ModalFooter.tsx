import CopyLinkIcon from '@/components/icons/CopyLinkIcon';
import { useEffect, useRef, useState } from 'react';

export default function ModalFooter() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopy = async () => {
    try {
      await window.navigator.clipboard.writeText(window.location.href);
      setCopied(true);

      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }

      setCopyError('')
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      setCopied(false);
      setCopyError('failed to copy');
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="flex items-center justify-between bg-[#F1F3FF] mt-auto px-8 py-4 ">
      <button
        onClick={handleCopy}
        className="group hover-primary cursor-pointer flex items-center gap-2"
      >
        <CopyLinkIcon className="transition-colors duration-150" />
        <span
          className={`caption-md ${copied ? 'text-emerald-600' : copyError ? 'text-red-400' : 'hover:text-primary-container'}`}
        >
          {copied ? 'Copied!' : copyError ? 'Failed to copy!' : 'Copy Link'}
        </span>
      </button>
      <button className="modal-close-button">Close</button>
    </div>
  );
}
