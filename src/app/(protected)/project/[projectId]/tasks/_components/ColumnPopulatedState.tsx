import { formatDate } from '@/app/(protected)/_utils/formatDate';
import TaskCard from './TaskCard';
import type { Task } from '@/lib/types';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import InfiniteScroll from '@/app/(protected)/_components/InfiniteScroll';
import LoadingTaskCard from './LoadingTaskCard';

export default function ColumnPopulatedState({
  tasks,
  statusForDisplay,
  projectId,
  fetchNextPage,
  currentPage,
  totalCount,
  pageSize,
  status,
  isColumnLoading,
  loadMoreError,
  retryLoadMore
}: {
  tasks: Task[];
  statusForDisplay: string;
  projectId: string;
  fetchNextPage: (page: number, statusRequest: string) => Promise<void>;
  currentPage: number;
  totalCount: number;
  pageSize: number;
  status: string;
  isColumnLoading: boolean;
  loadMoreError: string;  
  retryLoadMore: (status: string) => void
}) {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());

  return (
    <ul className="flex flex-col gap-3 flex-1 overflow-y-auto overflow-x-hidden min-h-0 mb-3 scrollbar">
      {tasks?.map((task) => {
        const query = params.toString();
        const cardLink = `/project/${projectId}/tasks/${task.id}${query ? `?${query}` : ''}`;
        return (
          <li key={task.id}>
            <Link draggable={false} href={cardLink}>
              <TaskCard
                title={task.title}
                assigneeName={task.assignee?.name ?? 'Unassigned'}
                dueDate={task.due_date ? formatDate(task.due_date) : ''}
                displayStatus={statusForDisplay}
                id={task.task_id}
                taskStatus={task.status}
              />
            </Link>
          </li>
        );
      })}
      {loadMoreError && (
          <li className="rounded-md border border-red-200 bg-red-50 p-3 error-sm text-xs">
          <div className="flex flex-col justify-center items-center gap-3">
            <h5 className="text-center leading-normal">{loadMoreError}</h5>
            <button className='bg-gray-300/40  px-2 py-1 rounded-sm cursor-pointer' onClick={() => retryLoadMore(status)}>Retry</button>
          </div>
        </li>
      )}
      {isColumnLoading && <LoadingTaskCard />}
      <li>
        <InfiniteScroll
          currentPage={currentPage}
          totalCount={totalCount}
          pageSize={pageSize}
          onScroll={(page) => fetchNextPage(page, status)}
          hasError={Boolean(loadMoreError)}
          isLoading={isColumnLoading}
        />
      </li>
    </ul>
  );
}
