import ModalWrapper from "../../../_components/ModalWrapper";
import TaskDetailsModal from "../../../_components/TaskDetailsModal";


export default async function ModalInterceptor({params}: {params: Promise<{taskId: string}>}){
    const {taskId} = await params;
    return <ModalWrapper>
        <TaskDetailsModal taskId={taskId}/>
    </ModalWrapper>
}