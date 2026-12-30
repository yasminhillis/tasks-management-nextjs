'use client';
import { Status } from '@/lib/types';
import TaskColumn from './TaskColumn';
import ErrorScreen from '@/app/(protected)/_components/ErrorScreen';
import { useState, useEffect, useRef, act } from 'react';
import { COLUMN_PAGE_SIZE } from '@/lib/constants';
import type { Task } from '@/lib/types';
import { DragDropProvider, DragEndEvent, DragOverlay } from '@dnd-kit/react';
import TaskCard from './TaskCard';
import { formatDate } from '@/app/(protected)/_utils/formatDate';

export const statusColorMap = {
  TO_DO: '#94A3B8',
  IN_PROGRESS: '#0052CC',
  BLOCKED: '#BA1A1A',
  IN_REVIEW: '#4F5F7B',
  READY_FOR_QA: '#7C3AED',
  REOPENED: '#EA580C',
  READY_FOR_PRODUCTION: '#CA8A04',
  DONE: '#16A34A',
};

export default function BoardView({
  projectId,
  searchTerm,
}: {
  projectId: string;
  searchTerm: string | null;
}) {
  const [error, setError] = useState<'fetchError' | 'networkError' | null>(
    null
  );

  const [loadedTerm, setLoadedTerm] = useState<string | null>('');
  const [taskCount, setTaskCount] = useState<Record<string, number>>({ '': 0 });
  const [fetchStatus, setFetchStatus] = useState<
    'loading' | 'success' | 'idle'
  >('idle');

  const [retryCount, setRetryCount] = useState(0);

  const [taskMap, setTaskMap] = useState<Record<string, Task[]>>({ '': [] });
  const [loadMoreError, setLoadMoreError] = useState<Record<string, string>>(
    {}
  );

  const [isDropped, setIsDropped] = useState(false);

  const statusArr = Object.values(Status).map((status) => status);

  const [currentPage, setCurrentPage] = useState<Record<string, number>>({});
  const [isColumnLoading, setIsColumnLoading] = useState<
    Record<string, boolean>
  >({});
  const controllersRef = useRef<Record<string, AbortController>>({});
  async function fetchTasksByStatus(
    page: number,
    title: string | null,
    signal: AbortSignal,
    statusForRequest: string
  ) {
    const offset = (page - 1) * COLUMN_PAGE_SIZE;

    let url = `/api/tasks?projectId=${projectId}&status=${statusForRequest}&limit=${COLUMN_PAGE_SIZE}&offset=${offset}`;
    if (title)
      url = `/api/tasks?projectId=${projectId}&status=${statusForRequest}&limit=${COLUMN_PAGE_SIZE}&offset=${offset}&title=${encodeURIComponent(title)}`;

    const res = await fetch(url, { signal });

    if (!res.ok) {
      const error = await res.json();
      throw new Error('fetchError');
    }
    const { tasks, taskCount } = await res.json();
    return { tasks, taskCount };
  }

  useEffect(() => {
    const controller = new AbortController();
    async function buildBoard() {
      setFetchStatus('loading');
      const promises = statusArr.map((status) =>
        fetchTasksByStatus(1, searchTerm, controller.signal, status)
      );
      await Promise.all(promises)
        .then((results) => {
          for (let i = 0; i < results.length; i++) {
            setTaskMap((prev) => ({
              ...prev,
              [statusArr[i]]: results[i]?.tasks,
            }));
            setTaskCount((prev) => ({
              ...prev,
              [statusArr[i]]: results[i].taskCount,
            }));
          }
          setFetchStatus('success');
          setLoadedTerm(searchTerm);
          setCurrentPage(
            Object.fromEntries(statusArr.map((status) => [status, 1]))
          );
        })
        .catch((err) => {
          if (controller.signal.aborted) return;
          setError(err instanceof TypeError ? 'networkError' : 'fetchError');
        });
    }

    buildBoard();
    return () => {
      controller.abort();
      Object.values(controllersRef.current).forEach((controller) => {
        controller.abort();
      });
    };
  }, [projectId, searchTerm, retryCount]);

  async function fetchNextPage(page: number, statusRequest: string) {
    if (controllersRef.current[statusRequest]) return;
    const controller = new AbortController();
    controllersRef.current[statusRequest] = controller;
    setIsColumnLoading((prev) => ({
      ...prev,
      [statusRequest]: true,
    }));

    try {
      const { tasks } = await fetchTasksByStatus(
        page,
        searchTerm,
        controllersRef.current[statusRequest].signal,
        statusRequest
      );

      setTaskMap((prev) => ({
        ...prev,
        [statusRequest]: [...(prev[statusRequest] ?? []), ...tasks],
      }));

      setCurrentPage((prev) => ({
        ...prev,
        [statusRequest]: page,
      }));
    } catch (error) {
      let message = '';
      if (error instanceof TypeError) {
        message = `You're offline. Check your connection and try again`;
      } else {
        message = `Couldn't load more tasks. Please try again`;
      }

      setLoadMoreError((prev) => ({
        ...prev,
        [statusRequest]: message,
      }));
    } finally {
      setIsColumnLoading((prev) => ({
        ...prev,
        [statusRequest]: false,
      }));

      if (controllersRef.current[statusRequest] === controller) {
        delete controllersRef.current[statusRequest];
      }
    }
  }

  function retryLoadMore(statusRequest: string) {
    setLoadMoreError((prev) => ({
      ...prev,
      [statusRequest]: '',
    }));
    fetchNextPage(currentPage[statusRequest] + 1, statusRequest);
  }

  if (error === 'fetchError') {
    return (
      <ErrorScreen
        message={`We're having trouble retrieving your
                 project tasks right now. Please try again in a moment`}
        buttonElement={true}
        onRetry={() => {
          setError(null);
          setRetryCount((prev) => prev + 1);
        }}
      />
    );
  }

  if (error === 'networkError') {
    return (
      <ErrorScreen
        title="You're offline"
        message={`Network error. Please check your connection and try again.`}
        buttonElement={true}
        onRetry={() => {
          setError(null);
          setRetryCount((prev) => prev + 1);
        }}
      />
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    if (event.canceled) return;
    const { target, source } = event.operation;
    // console.log(target, 'target');
    if (!source || !target) return;
    const taskId = String(source.id);
    console.log(target.id, 'target id');
    const targetStatus = String(target.id)
    console.log(taskId);
    
      const activeTask = Object.values(taskMap)
            .flat()
            .find((task) => task.task_id === taskId);
            console.log(activeTask, 'active task');
     const sourceStatus = String(activeTask?.status)
     console.log(sourceStatus, 'sourse status');
            

    // setTaskMap(prev => {
    //   console.log(prev[targetStatus], 'prev')
    //   return prev
    // })  
    if (!activeTask)return;
    
    setTaskMap(prev => 
      ({
        ...prev, 
        [targetStatus]: [...(prev[targetStatus] ?? []), activeTask], 
        [sourceStatus]: prev[sourceStatus].filter(task => task.task_id !== activeTask.task_id),
    }))

    setTaskCount(prev => ({
      ...prev, 
      [targetStatus]: prev[targetStatus] + 1, 
      [sourceStatus]: prev[sourceStatus] - 1
    }))
            
    // setTaskMap(prev => ({
    //   ...prev, 
    //   [target]: []
    // }))
    // setIsDropped(target?.id === 'droppable')
    // if (!over) return;
    // const taskId = active.id as string;
    // const newStatus = over.id as Status;
    // setTaskMap()
  }
  return (
    <DragDropProvider onDragEnd={handleDragEnd}>
      <div className="flex gap-6 overflow-x-scroll">
        {statusArr.map((status) => (
          <TaskColumn
            key={status}
            statusColor={statusColorMap[status]}
            projectId={projectId}
            statusForRequest={status}
            statusForDisplay={status.replaceAll('_', ' ')}
            searchTerm={searchTerm}
            tasks={taskMap[status]}
            loadedTerm={loadedTerm}
            taskCount={taskCount[status]}
            fetchStatus={fetchStatus}
            fetchNextPage={fetchNextPage}
            currentPage={currentPage}
            totalCount={taskCount}
            pageSize={COLUMN_PAGE_SIZE}
            isColumnLoading={isColumnLoading[status]}
            loadMoreError={loadMoreError[status]}
            retryLoadMore={retryLoadMore}
          />
        ))}
      </div>
      <DragOverlay>
        {(source) => {
          const taskId = String(source.id);
          const activeTask = Object.values(taskMap)
            .flat()
            .find((task) => task.task_id === taskId);
          // console.log(activeTask, 'active task');

          return activeTask ? (
            <TaskCard
              title={activeTask.title}
              assigneeName={activeTask.assignee?.name ?? 'Unassigned'}
              dueDate={
                activeTask.due_date ? formatDate(activeTask.due_date) : ''
              }
              displayStatus={activeTask.status.replaceAll('_', ' ')}
              id={activeTask.task_id}
              taskStatus={activeTask.status}
            />
          ) : null;
        }}
      </DragOverlay>
    </DragDropProvider>
  );
}
