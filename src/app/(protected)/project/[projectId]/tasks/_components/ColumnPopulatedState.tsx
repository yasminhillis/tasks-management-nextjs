import { formatDate } from '@/app/(protected)/_utils/formatDate';
import TaskCard from './TaskCard';
import type { Task } from '@/lib/types';
import Link from 'next/link';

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
  return (
    <ul className="flex flex-col gap-3 flex-1 overflow-y-auto overflow-x-hidden min-h-0 mb-3 scrollbar">
      {tasks?.map((task) => (
        <li key={task.id}>
          <Link
            href={{
              pathname: `/project/${projectId}/tasks/${task.id}`,
              query: {
                view: view,
              },
            }}
          >
            <TaskCard
              title={task.title}
              assigneeName={task.assignee?.name ?? 'Unassigned'}
              dueDate={task.due_date ? formatDate(task.due_date) : ''}
              status={statusForDisplay}
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
