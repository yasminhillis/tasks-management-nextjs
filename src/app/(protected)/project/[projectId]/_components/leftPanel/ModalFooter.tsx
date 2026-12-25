import CopyLinkIcon from '@/components/icons/CopyLinkIcon';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function ModalFooter({ projectId }: { projectId: string }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleCopy = async () => {
    try {
      await window.navigator.clipboard.writeText(window.location.href);
      setCopied(true);

      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }

      setCopyError('');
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

  function handleModalClose() {
    const queryParams = searchParams.toString();
    const href = `/project/${projectId}/tasks${queryParams ? `?${queryParams}` : ''}`;
    router.replace(href);
  }

  return (
    <div className="flex items-center justify-between bg-[#F1F3FF] mt-auto px-8 py-4 ">
      <button
        onClick={handleCopy}
        className="group hover-primary cursor-pointer "
      >
        <span
          className={`caption-md ${copied ? 'text-emerald-600' : copyError ? 'text-red-400' : 'hover:text-primary-container'} flex items-center gap-2`}
        >
          <CopyLinkIcon className="transition-colors duration-150" />
          {copied ? 'Copied!' : copyError ? 'Failed to copy!' : 'Copy Link'}
        </span>
      </button>
      <button onClick={handleModalClose} className="modal-close-button">
        Close
      </button>
    </div>
  );
}
