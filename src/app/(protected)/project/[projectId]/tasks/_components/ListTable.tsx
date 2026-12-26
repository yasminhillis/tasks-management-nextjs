'use client';
import ErrorScreen from '@/app/(protected)/_components/ErrorScreen';
import { formatDate } from '@/app/(protected)/_utils/formatDate';
import Initials from '@/components/Initials';
import { useCallback, useEffect, useState } from 'react';
import type { Task } from '@/lib/types';
import type { Status } from '@/lib/types';
import { useRouter, useSearchParams } from 'next/navigation';
import ListTableLoadingState from './ListTableLoadingState';
import ListViewSearchEmptyState from './ListViewSearchEmptyState';
import NextIcon from '@/components/icons/NextIcon';
import PreviousIcon from '@/components/icons/PreviousIcon';
import { COLUMN_PAGE_SIZE } from '@/lib/constants';

export default function ListTable({
  projectId,
  searchTerm,
}: {
  projectId: string;
  searchTerm: string;
}) {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [taskFetchStatus, setTaskFetchStatus] = useState<
    'loading' | 'success' | 'fetchError' | 'networkError'
  >('loading');
  const [loadedTerm, setLoadedTerm] = useState('');

  const [retryCount, setRetryCount] = useState(0);
  const [totalPages, setToalPages] = useState(0);
  const router = useRouter();
  const searchParams = useSearchParams();
  const pageParam = Number(searchParams.get('page'));
  const params = searchParams.toString();

  const currentPage =
    Number.isInteger(pageParam) && pageParam >= 1 ? pageParam : 1;

  const fetchTasks = useCallback(
    async (page: number, signal: AbortSignal) => {
      try {
        let offset = (page - 1) * COLUMN_PAGE_SIZE;

        let url = `/api/tasks?projectId=${projectId}&offset=${offset}&limit=${COLUMN_PAGE_SIZE}`;

        if (searchTerm) {
          url = `/api/tasks?projectId=${projectId}&offset=${offset}&limit=${COLUMN_PAGE_SIZE}&title=${encodeURIComponent(searchTerm)}`;
        }

        setTaskFetchStatus('loading');
        const res = await fetch(url, { signal: signal });
        if (!res.ok) {
          const error = await res.json();
          if (error.message === 'page is out of range') {
            const params = new URLSearchParams(searchParams.toString());
            params.set('page', '1');
            router.replace(`?${params.toString()}`);
            return;
          }
          setTaskFetchStatus('fetchError');
          return;
        }
        const { tasks, taskCount } = await res.json();
        setTasks(tasks);
        setToalPages(Math.ceil(taskCount / COLUMN_PAGE_SIZE));

        setLoadedTerm(searchTerm ?? '');
        setTaskFetchStatus('success');
      } catch (error: unknown) {
        if (error instanceof Error && error.name === 'AbortError') return;
        setTaskFetchStatus('networkError');
      }
    },
    [projectId, searchTerm, searchParams, router]
  );

  function retryFetchTasks() {
    setTaskFetchStatus('loading');
    setRetryCount((prev) => prev + 1);
  }

  useEffect(() => {
    console.log('Fetching tasks');
    const controller = new AbortController();
    fetchTasks(currentPage, controller.signal);
    return () => controller.abort();
  }, [fetchTasks, currentPage, retryCount]);

  useEffect(() => {
    console.log('ListTable mounted');

    return () => console.log('ListTable unmounted');
  }, []);

  const statusColor = {
    IN_PROGRESS: { bg: '#CDDDFF', text: '#374763' },
    TO_DO: { bg: '#D7E2FF', text: '#434654' },
    BLOCKED: { bg: '#FFDAD6', text: '#93000A' },
    IN_REVIEW: { bg: '#FEF3C7', text: '#92400E' },
    READY_FOR_QA: { bg: '#EDE9FE', text: '#5B21B6' },
    REOPENED: { bg: '#FFEAD2', text: '#B25E00' },
    READY_FOR_PRODUCTION: { bg: '#CCFBF1', text: '#0D9488' },
    DONE: { bg: '#DCFCE7', text: '#166534' },
  };

  if (taskFetchStatus === 'fetchError') {
    return (
      <ErrorScreen
        message={` We're having trouble retrieving your project tasks right now. Please try
        again in a moment.`}
        onRetry={() => retryFetchTasks()}
        buttonElement={true}
      />
    );
  }

  if (taskFetchStatus === 'networkError') {
    return (
      <ErrorScreen
        title="You're offline"
        message={`You're offline. Please check your connection and try again`}
        onRetry={() => retryFetchTasks()}
        buttonElement={true}
      />
    );
  }

  function handlePageChange(page: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    router.push(`?${params.toString()}`);
  }

  const isSearching = !!searchTerm;
  const isEmpty = tasks.length === 0;
  const currentTerm = searchTerm ?? '';
  const isLoading = taskFetchStatus !== 'success' || currentTerm !== loadedTerm;

  

  return isLoading ? (
    <ListTableLoadingState />
  ) : (
    <>
      <table className="rounded-lg shadow-card w-full">
        <thead className="bg-[#F1F3FF80] border-b border-b-[#C3C6D61A] h-[47px] w-full">
          <tr className="text-left">
            <th className="table-header-label w-[175px] px-6 py-[18.5px]">
              Task ID
            </th>
            <th className="table-header-label w-[354px] px-6 py-[18.5px]">
              Title
            </th>
            <th className="table-header-label px-6 py-[18.5px] text-left">
              Status
            </th>
            <th className="table-header-label px-6 py-[18.5px]">Due Date</th>
            <th className="table-header-label px-6 py-[18.5px]">Assignee</th>
          </tr>
        </thead>
        <tbody>
          {isEmpty && isSearching ? (
            <ListViewSearchEmptyState />
          ) : isEmpty && !isSearching ? (
            <tr>
              <td colSpan={5}>
                <div className="flex flex-col items-center justify-center gap-4 h-[280px]">
                  <h4 className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '16px' }}
                    >
                      warning
                    </span>
                    No tasks found
                  </h4>
                  <button
                    onClick={() =>
                      router.push(`/project/${projectId}/tasks/new`)
                    }
                    className="hidden md:inline-flex rounded-xs items-center justify-center gap-2 px-[16px] py-[8px] shadow-blue-md bg-radial from-[#003D9B] to-[#0052CC] text-white text-sm cursor-pointer hover:from-[#1259cb] hover:to-[#246fdf] transition-colors font-semibold"
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ color: '#fff', fontSize: '16px' }}
                    >
                      add_circle
                    </span>
                    Add New Task
                  </button>
                </div>
              </td>
            </tr>
          ) : (
            <>
              {tasks.map((task) => {
                const query = params.toString();
                const taskLink = `/project/${projectId}/tasks/${task.id}${query ? `?${query}` : ''}`;
                return (
                  <tr
                    onClick={() => router.push(taskLink)}
                    key={task.id}
                    className="border-t border-t-[#F1F3FF] cursor-pointer"
                  >
                    <td className="table-cell-id px-6 py-[18.5px]">
                      {task.task_id}
                    </td>
                    <td className="table-cell-title px-6 py-[18.5px]">
                      {task.title}
                    </td>
                    <td className="w-[137px] px-6 py-[18.5px]">
                      <div
                        className="table-status-badge status-pill bg-blue-300 whitespace-nowrap"
                        style={{
                          backgroundColor:
                            statusColor[task.status as Status]?.bg,
                          color: statusColor[task.status as Status]?.text,
                        }}
                      >
                        {task.status?.replaceAll('_', ' ')}
                      </div>
                    </td>
                    <td className="table-cell-date w-[139px] px-6 py-[18.5px] whitespace-nowrap">
                      {task.due_date
                        ? formatDate(task.due_date)
                        : 'No due date'}
                    </td>
                    <td className="table-cell-assignee w-[163px] px-6 py-[18.5px] whitespace-nowrap">
                      {task.assignee?.name ? (
                        <div className="flex items-center gap-3">
                          <Initials
                            name={task.assignee.name}
                            mode="desktop"
                            state="success"
                            extraStyles="w-[28px] h-[28px] task-card-avatar rounded-full bg-red-200"
                          />
                          <h4 className="table-cell-assignee">
                            {task.assignee.name}
                          </h4>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <span className="rounded-full w-[28px] h-[28px] text-[#4F5F7B] bg-[#E8EDFF] inline-flex justify-center items-center">
                            <span
                              className="material-symbols-outlined"
                              style={{ fontSize: '16px' }}
                            >
                              person_off
                            </span>
                          </span>
                          <h4 className="table-cell-assignee">Unassigned</h4>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}

              <tr>
                <td colSpan={5} className="w-full px-6 py-4">
                  <div className="flex gap-2 justify-end">
                    <button
                      className="cursor-pointer disabled:cursor-not-allowed"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <PreviousIcon disabled={currentPage === 1} />
                    </button>
                    <span className="caption-xs pr-2 pl-2">
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      className="cursor-pointer disabled:cursor-not-allowed"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      <NextIcon disabled={currentPage === totalPages} />
                    </button>
                  </div>
                </td>
              </tr>
            </>
          )}
        </tbody>
      </table>
    </>
  );
}
