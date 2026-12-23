import Select from 'react-select';
import { statusColorMap } from '../tasks/_components/BoardView';
import Initials from '@/components/Initials';
import { Status } from '@/lib/types';
import type { TaskUser } from '@/lib/types';
import { formatDate } from '@/app/(protected)/_utils/formatDate';

type RightPanelProps = {
  status: Status | undefined;
  assignee: string | null | undefined;
  reporter: string | undefined;
  dueDate: string | undefined;
  createdAt: string | undefined;
};

export default function RightPanel({
  status,
  assignee,
  reporter,
  dueDate,
  createdAt,
}: RightPanelProps) {
  return (
    <aside className="w-[320px] border-l border-l-[#E8EDFF] flex flex-col gap-10 p-8 bg-[#F1F3FF]">
      <div className="bg-red-100 flex flex-col gap-4 ">
        <p>status</p>
        <Select className={statusColorMap['TO_DO']} options={
          status ? [{
            value: status, 
            label: status
          }] : []
        } />
      </div>

      <div className="bg-blue-100 flex flex-col gap-4">
        <p>Assignee</p>
        <Select options={assignee ? [{value: assignee, label: assignee}] : []}></Select>
      </div>

      <div className="bg-green-100">
        <p>Reporter</p>
        <div className="flex">
          <Initials name={reporter ?? ''} mode="desktop" state="success" />
        </div>
      </div>

      <div className="bg-yellow-100">
        <p>Due Date</p>
        <Select options={dueDate ? [{value: dueDate, label: dueDate}] : []}></Select>
      </div>

      <div className="flex justify-between">
        <span>Created At</span>
        <span>{createdAt ? formatDate(createdAt) : ''}</span>
      </div>
    </aside>
  );
}
