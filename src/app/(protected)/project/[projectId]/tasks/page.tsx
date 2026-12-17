'use client';
import { use } from 'react';
import Tasks from './_components/Tasks';

export default function TasksPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = use(params);

  return (
    <>
      <Tasks projectId={projectId} />
    </>
  );
}
