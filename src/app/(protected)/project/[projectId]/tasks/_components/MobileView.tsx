'use client';

import { useEffect, useState } from 'react';
import MobileTaskCard from './MobileTaskCard';
import { fetchTasks } from '../utils/fetchProjectTasks';
import type { Task } from '@/lib/types';
import InfiniteScroll from '@/app/(protected)/_components/InfiniteScroll';
import { COLUMN_PAGE_SIZE } from '@/lib/constants';
import MobileViewLoadingState from './MobileViewLoadingState';

export default function MobileView({
  projectId,
  searchTerm,
}: {
  projectId: string;
  searchTerm: string;
}) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [fetchStatus, setFetchStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState('');
  useEffect(() => {
    const controller = new AbortController();

    async function loadTasks() {
      try {
        setFetchStatus('loading');
        const { tasks, taskCount } = await fetchTasks(
          projectId,
          1,
          searchTerm,
          controller.signal
        );

        console.log(tasks, 'tasks from fetch tasks');

        setFetchStatus('success');
        setTotalCount(taskCount);
        setTasks(tasks);
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return;
        }
      }
    }
    loadTasks();
    return () => controller.abort();
  }, [projectId, searchTerm]);

  async function fetchNextPage(page: number) {
    try {
      setIsLoadingMore(true);
      const controller = new AbortController();
      const { tasks, taskCount } = await fetchTasks(
        projectId,
        page,
        searchTerm,
        controller.signal
      );
      setTasks((prev) => [...prev, ...tasks]);
      setCurrentPage(page);
    } catch (error) {
      console.log(error, 'load more error');

      // setLoadMoreError(error.message)
    } finally {
      setIsLoadingMore(false);
    }
  }

  if (fetchStatus === 'loading') {
    return <MobileViewLoadingState />;
  }
  return (
    <ul className="flex flex-col gap-3">
      {tasks.map((task) => (
        console.log(task, 'task 99'),
        
        <li key={task.task_id}>
          <MobileTaskCard
            taskId={task.task_id}
            title={task.title}
            assigneeName={task.assignee?.name ?? 'Unassigned'}
            dueDate={task.due_date ?? 'No due date'}
            status={task.status.replaceAll('_', ' ')}
          />
        </li>
      ))}
      <li>
        <InfiniteScroll
          currentPage={currentPage}
          totalCount={totalCount}
          pageSize={COLUMN_PAGE_SIZE}
          onScroll={fetchNextPage}
          isLoading={isLoadingMore}
          hasError={Boolean(loadMoreError)}
        />
      </li>
    </ul>
  );
}
