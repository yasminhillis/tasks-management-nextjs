'use client';

import { useEffect, useState } from 'react';
import LeftPanel from './leftPanel/page';
import RightPanel from './RightPanel';
import { TaskDetails, NullTaskEpic } from '@/lib/types';
import ModalHeaderLoading from './leftPanel/ModalHeaderLoading';
import RightPanelLoading from './RightPanelLoading';
import ModalBodyLoading from './ModalBodyLoading';

export default function TaskDetailsModal({
  taskId,
  projectId,
}: {
  taskId: string;
  projectId: string;
}) {
  const [fetchStatus, setFetchStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [task, setTask] = useState<TaskDetails>();

  async function fetchTaskDetails() {
    try {
      setFetchStatus('loading');
      const res = await fetch(`/api/tasks/${taskId}?projectId=${projectId}`);
      if (!res.ok) {
        setFetchStatus('error');
        return;
      }
      const { task } = await res.json();
      setTask(task);
      setFetchStatus('success');
    } catch (error) {
      setFetchStatus('error');
    }
  }

  useEffect(() => {
    fetchTaskDetails();
  }, [taskId]);

  if (fetchStatus === 'loading') {
    return (
      <div className="flex max-h-[90vh] rounded-md w-[896px] h-[870px] bg-white shadow-modal max-w-[896px]">
         <div className="flex flex-col flex-1">
              <ModalHeaderLoading />
              {/* <ModalBody description={description}/>
              
              <ModalFooter /> */}
              <ModalBodyLoading />
            </div>
            <RightPanelLoading />
      </div>
    );
  }

  

  return (
    <div className="flex max-h-[90vh] rounded-md w-[896px] h-[870px] bg-white shadow-modal max-w-[896px]">
      {/* {task && (
        <LeftPanel
          title={task?.title}
          epic={task?.epic}
          id={task?.task_id}
          fetchStatus={fetchStatus}
          description={task?.description}
          projectId={projectId}
        />
      )}
      <RightPanel status={task?.status} assignee={task?.assignee.name} reporter={task?.created_by.name} dueDate={task?.due_date} createdAt={task?.created_at}/> */}

       <div className="flex max-h-[90vh] rounded-md w-[896px] h-[870px] bg-white shadow-modal max-w-[896px]">
         <div className="flex flex-col flex-1">
              <ModalHeaderLoading />
              {/* <ModalBody description={description}/>
              
              <ModalFooter /> */}
              <ModalBodyLoading />
            </div>
            <RightPanelLoading />
      </div>
    </div>
  );
}
