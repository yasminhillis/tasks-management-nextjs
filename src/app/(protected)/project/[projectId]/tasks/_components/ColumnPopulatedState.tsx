import { formatDate } from '@/app/(protected)/_utils/formatDate';
import TaskCard from './TaskCard';
import type { Task } from '@/lib/types';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

export default function ColumnPopulatedState({
  tasks,
  statusForDisplay,
  view,
  projectId,
}: {
  tasks: Task[];
  statusForDisplay: string;
  view: string;
  projectId: string;
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const params = new URLSearchParams(searchParams.toString());
  const createCardLink = () => {
    console.log(params, 'params 873213uey');

    // params.set('search', searchParams.toString())
    return `${pathname}?${params.toString()}`;
  };
  const link = createCardLink();
  console.log(link, 'link 55');
  // /project/${projectId}/tasks/${task.id}
  return (
    <ul className="flex flex-col gap-3 flex-1 overflow-y-auto overflow-x-hidden min-h-0 mb-3 scrollbar">
      {tasks?.map((task) => {
        const query = params.toString();
        const cardLink =  `/project/${projectId}/tasks/${task.id}${query ? query : ''}`;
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
    </ul>
  );
}
