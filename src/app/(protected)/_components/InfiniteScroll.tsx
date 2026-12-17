'use client';
import { useEffect, useRef } from 'react';

type InfiniteScrollProps = {
  currentPage: number;
  totalCount: number;
  pageSize: number;
  onScroll: (page: number) => Promise<void>;
  hasError: boolean;
  isLoading: boolean
};

export default function InfiniteScroll({
  currentPage,
  totalCount,
  pageSize,
  onScroll,
  hasError,
  isLoading
}: InfiniteScrollProps) {
  
  const totalPages = Math.ceil(totalCount / pageSize);
  const bottomRef = useRef<HTMLDivElement>(null);
  const isFetchingRef = useRef(false);

  useEffect(() => {      
    const sentinel = bottomRef.current;  
    if (!sentinel || hasError || isLoading) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (isFetchingRef.current || currentPage >= totalPages) return;
        isFetchingRef.current = true;
        onScroll(currentPage + 1).finally(
          () => (isFetchingRef.current = false)
        );
      }
    });
    if (sentinel) observer.observe(sentinel);
    return () => {      
      observer.disconnect();
    }
  }, [currentPage, totalPages, onScroll, hasError, isLoading]);


  return (
    <div>
      <div ref={bottomRef} className="h-[1px]"></div>
    </div>
  );
}
