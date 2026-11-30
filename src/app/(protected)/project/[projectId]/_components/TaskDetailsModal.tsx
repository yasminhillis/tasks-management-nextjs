import LeftPanel from './leftPanel/page';
import RightPanel from './RightPanel';

export default function TaskDetailsModal({ taskId }: { taskId: string }) {
  return (
    <div className="flex max-h-[90vh] rounded-md w-[896px] h-[870px] bg-white shadow-modal max-w-[896px]">
      <LeftPanel />
      <RightPanel />
    </div>
  );
}
