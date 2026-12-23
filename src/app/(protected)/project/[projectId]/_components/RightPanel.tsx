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
      <div className="flex flex-col gap-4">
        <span className='sidebar-label'>Status</span>
        <Select className={statusColorMap['TO_DO']} options={
          status ? [{
            value: status, 
            label: status
          }] : []
        } />
      </div>

      <div className="flex flex-col gap-4">
        <span className='sidebar-label'>Assignee</span>
        <Select options={assignee ? [{value: assignee, label: assignee}] : []}></Select>
      </div>

      <div className="flex flex-col gap-4">
        <span className='sidebar-label'>Reporter</span>
        <div className="flex items-center gap-3">
          <Initials name={reporter ?? ''} mode="desktop" state="success" extraStyles={'rounded-full bg-[#DAE2FF] task-card-avatar w-8 h-8'}/>
          <span>{reporter}</span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <span className='sidebar-label'>Due Date</span>
        {/* <Select options={dueDate ? [{value: dueDate, label: dueDate}] : []}></Select> */}
        <input type="date" name="" id=""  value={dueDate}/>
      </div>

      <div className="flex justify-between">
        <span className='sidebar-label'>Created At</span>
        <span>{createdAt ? formatDate(createdAt) : ''}</span>
      </div>
    </aside>
  );
}
