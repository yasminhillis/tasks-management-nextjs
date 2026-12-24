import Select from 'react-select';
import { statusColorMap } from '../tasks/_components/BoardView';
import Initials from '@/components/Initials';
import { Status } from '@/lib/types';
import type { TaskUser } from '@/lib/types';
import { formatDate } from '@/app/(protected)/_utils/formatDate';
import type { AssigneeOptions } from '@/components/ui/customsAssignee';
import {
  customAssigneeSingleValue,
  customAssigneeOption,
  panelAssigneeSingleValue,
} from '@/components/ui/customsAssignee';
import { selectClassNames } from '@/components/ui/selectStyles';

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
  const statusArr = Object.values(Status).map((status) => status);
  console.log(statusArr, 'status arr ');
  const statusOptions = statusArr.map((status) => ({
    label: status.replaceAll('_', ' '),
    value: status,
  }));
  const shared = {
    valueContainer: () => 'p-0!',
    indicatorSeparator: () => 'hidden!',
    dropdownIndicator: () => 'p-0!',
  };
  return (
    <aside className="w-[320px] border-l border-l-[#E8EDFF] flex flex-col gap-10 p-8 bg-[#F1F3FF]">
      <div className="flex flex-col gap-4">
        <span className="sidebar-label">Status</span>
        <Select
          instanceId="status-select"
          classNames={{
            ...shared,
            control: () =>
              `min-h-9! rounded-sm! border-none! shadow-none! px-4!`,
            singleValue: () => 'status-select-label',
          }}
          className={statusColorMap['TO_DO']}
          options={statusOptions}
        />
      </div>

      <div className="flex flex-col gap-4">
        <span className="sidebar-label">Assignee</span>
        {/* <Select options={assignee ? [{value: assignee, label: assignee}] : []}></Select> */}
        <Select<AssigneeOptions>
          instanceId="assignee-select"
          components={{
            SingleValue: panelAssigneeSingleValue,
            Option: customAssigneeOption,
          }}
          options={assignee ? [{ value: assignee, label: assignee }] : []}
          classNames={{
            ...shared,
            control: () =>
              'min-h-10! rounded-md! border! border-surface-highest! shadow-none! bg-white! px-2!',
          }}
        ></Select>
      </div>

      <div className="flex flex-col gap-4">
        <span className="sidebar-label">Reporter</span>
        <div className="flex items-center gap-3">
          <Initials
            name={reporter ?? ''}
            mode="desktop"
            state="success"
            extraStyles={'rounded-full bg-[#DAE2FF] task-card-avatar w-8 h-8'}
          />
          <span className="body-md-medium">{reporter}</span>
        </div>
      </div>

      <div className="flex flex-col gap-4 pt-4 border-t border-t-[#C3C6D633]">
        <span className="sidebar-label">Due Date</span>
        {/* <Select options={dueDate ? [{value: dueDate, label: dueDate}] : []}></Select> */}
        {/* <input
          type="date"
          name=""
          id=""
          value={dueDate ? dueDate?.slice(0, 10) : ''}
          onChange={(e) => console.log(e.target.value)}
        /> */}

        <input
          type="date"
          name=""
          id=""
        />
      </div>

      <div className="flex justify-between">
        <span className="sidebar-label">Created At</span>
        <span className='body-md-medium'>{createdAt ? formatDate(createdAt) : ''}</span>
      </div>
    </aside>
  );
}
