import ModalBody from './ModalBody';
import ModalFooter from './ModalFooter';
import ModalHeader from './ModalHeader';
import { TaskEpic, NullTaskEpic } from '@/lib/types';

export default function LeftPanel({ title, epic, id, fetchStatus, description, projectId }: {title: string, epic: TaskEpic | NullTaskEpic, id: string, fetchStatus: string, description: string | null, projectId: string}) {
  return (
    <div className="flex flex-col flex-1">
      <ModalHeader title={title} epic={epic} id={id} fetchStatus={fetchStatus} />
      <ModalBody description={description}/>
      <ModalFooter projectId={projectId}/>
    </div>
  );
}
