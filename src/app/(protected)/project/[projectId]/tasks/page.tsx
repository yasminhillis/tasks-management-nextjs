'use client';
import { use } from 'react';
import Tasks from './_components/Tasks';
import Link from 'next/link';

export default function TasksPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = use(params);
  
  return (
    <>
    <Link href={`/project/fd2349ae-9081-42e3-8253-f25cd3d2cbc5/tasks?view=board`}>go to another project</Link>
    <Tasks projectId={projectId}/>
    </>
  );
}
