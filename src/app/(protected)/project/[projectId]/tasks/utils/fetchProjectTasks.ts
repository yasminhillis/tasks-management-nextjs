import { COLUMN_PAGE_SIZE } from "@/lib/constants";

type FetchTasksProps = {
    projectId: string,
    page: number,
    searchTerm: string,
    signal: AbortSignal
}

export async function fetchTasks(projectId: string,
    page: number,
    searchTerm: string,
    signal: AbortSignal) {
    let offset = (page - 1) * COLUMN_PAGE_SIZE
    let url = `/api/tasks?projectId=${projectId}&offset=${offset}&limit=${COLUMN_PAGE_SIZE}`;

    if (searchTerm) {
        url += `&title=${encodeURIComponent(searchTerm)}`;
    }
    const res = await fetch(url, { signal });
    if (!res.ok) {
        const error = await res.json()
        throw new Error(error.message || 'fetchError')
    }

    const { tasks, taskCount } = await res.json()
    return { tasks, taskCount }

}