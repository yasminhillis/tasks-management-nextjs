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
  
  return (
    <Tasks projectId={projectId}/>
  );
}
