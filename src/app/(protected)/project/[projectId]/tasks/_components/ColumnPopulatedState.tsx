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
  isColumnLoading
}: {
  tasks: Task[];
  statusForDisplay: string;
  projectId: string;
  fetchNextPage: (page: number, statusRequest: string) => Promise<void>;
  currentPage: number;
  totalCount: number;
  pageSize: number;
  status: string;
  isColumnLoading: boolean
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
            <Link href={cardLink}>
              <TaskCard
                title={task.title}
                assigneeName={task.assignee?.name ?? 'Unassigned'}
                dueDate={task.due_date ? formatDate(task.due_date) : ''}
                status={statusForDisplay}
              />
            </Link>
          </li>
        );
      })}
      { isColumnLoading && <LoadingTaskCard />  }
      <li>
        <InfiniteScroll
          currentPage={currentPage}
          totalCount={totalCount}
          pageSize={pageSize}
          onScroll={(page) => fetchNextPage(page, status)}
        />
      </li>
    </ul>
  );
}
