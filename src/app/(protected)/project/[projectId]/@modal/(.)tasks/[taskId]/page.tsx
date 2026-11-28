export default async function ModalInterceptor({params}: {params: Promise<{taskId: string}>}){
    const {taskId} = await params;
    return <div>task id: {taskId}</div>
}