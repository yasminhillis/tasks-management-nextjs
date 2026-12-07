import ModalWrapper from '../../_components/ModalWrapper';
import TaskModal from '../../_components/TaskDetailsModal';
import Tasks from '../_components/Tasks';

export default async function TaskDetailsModal({
  params,
}: {
  params: Promise<{ taskId: string; projectId: string }>;
}) {
  const { taskId, projectId } = await params;
 

  return (
    <div>
      <Tasks projectId={projectId}/>
      <ModalWrapper projectId={projectId}>
        <TaskModal taskId={taskId} projectId={projectId} />
      </ModalWrapper>
    </div>
  );
}
