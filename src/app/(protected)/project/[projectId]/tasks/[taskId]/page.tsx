export default async function TaskDetailsModal({params}: {params: Promise<{taskId: string}>}){
    const {taskId} = await params; 
    return <div>modal id is: {taskId}</div>
}