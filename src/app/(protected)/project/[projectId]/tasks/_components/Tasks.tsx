'use client';
import TaskList from './TaskList';
import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebounce } from '../../hooks/useDebounce';

export default function Tasks({ projectId }: { projectId: string }) {
  const searchParams = useSearchParams();
  const titleFromURL = searchParams.get('search') ?? '';
  const [inputTitle, setInputTitle] = useState(titleFromURL);
  const view = searchParams.get('view') ?? 'board';

  function handleSearchInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setInputTitle(e.target.value);
  }

  const router = useRouter();
  const pathname = usePathname();
  const debouncedInput = useDebounce(inputTitle);

  useEffect(() => {
    const trimmed = debouncedInput.trim();
    if (trimmed === titleFromURL) return;
    const nextParams = new URLSearchParams(searchParams.toString());
    if (trimmed) {
      nextParams.set('search', trimmed);
    } else {
      nextParams.delete('search');
    }
    nextParams.set('page', '1')
    router.replace(`${pathname}?${nextParams.toString()}`);
  }, [debouncedInput, titleFromURL, searchParams, router, pathname]);
  return (
    <TaskList
      projectId={projectId}
      view={view}
      inputTitle={inputTitle}
      titleFromURL={titleFromURL}
      handleSearch={handleSearchInputChange}
    />
  );
}
