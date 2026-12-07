import ModalWrapper from "../../../_components/ModalWrapper";
import TaskDetailsModal from "../../../_components/TaskDetailsModal";


export default async function ModalInterceptor({params}: {params: Promise<{taskId: string, projectId: string}>}){
    const {taskId, projectId} = await params;
    return <ModalWrapper projectId={projectId}>
        <TaskDetailsModal taskId={taskId} projectId={projectId}/>
    </ModalWrapper>
}