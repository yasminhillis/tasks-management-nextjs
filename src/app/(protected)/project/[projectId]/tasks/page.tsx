'use client';
import { use, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebounce } from '../hooks/useDebounce';
import Tasks from './_components/Tasks';

export default function TasksPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = use(params);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const view = searchParams.get('view');
  const titleFromURL = searchParams.get('search') ?? '';
  const [inputTitle, setInputTitle] = useState(titleFromURL);

  function handleSearchInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setInputTitle(e.target.value)   
  }

  const debouncedInput = useDebounce(inputTitle);
  
  useEffect(() => {
    const trimmed = debouncedInput.trim()
    if (trimmed === titleFromURL) return;
    const nextParams = new URLSearchParams(searchParams.toString());
    if (trimmed) {
      nextParams.set('search', trimmed);
    } else {
      nextParams.delete('search');
    }
    router.replace(`${pathname}?${nextParams.toString()}`);
  }, [debouncedInput, titleFromURL, searchParams, router, pathname]);

  return (
    <Tasks projectId={projectId}/>
  );
}
