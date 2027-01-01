import { getApiHeaders } from "@/lib/utils/getApiHeaders";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
    const projectId = req.nextUrl.searchParams.get('projectId');
    const status = req.nextUrl.searchParams.get('status');
    const title = req.nextUrl.searchParams.get('title')?.trim() || null;
    const offset = req.nextUrl.searchParams.get('offset');
    const limit = req.nextUrl.searchParams.get('limit');

    try {

        let url = `${process.env.SUPABASE_URL}/rest/v1/project_tasks?project_id=eq.${projectId}&limit=${limit}&offset=${offset}`

        if (status) {
            url += `&status=eq.${status}`
        }

        if (title) {
            url += `&title=ilike.%25${encodeURIComponent(title)}%25`
        }

        const resHeaders = await getApiHeaders();

        const res = await fetch(url, {
            headers: { ...resHeaders, Prefer: 'count=exact' }
        });

        if (!res.ok) {
            const error = await res.json();

            if (error.code === 'PGRST103') {
                return Response.json(
                    { success: false, message: 'page is out of range', error },
                    { status: res.status }
                )
            }
            return Response.json({ success: false, message: 'fetching tasks failed', error }, { status: res.status })
        }

        const contentRange = res.headers.get('content-range');

        const totalCount = contentRange ? Number(contentRange.split('/')[1]) : 0

        const tasks = await res.json();

        return Response.json({ success: true, message: 'tasks fetched successfully', tasks, taskCount: totalCount }, { status: res.status })
    } catch (error) {
        return Response.json({ success: false, message: 'Network error. Please try again' }, { status: 503 })
    }
}

export async function PATCH(req: NextRequest) {
    const { taskId, status } = await req.json();
    console.log(taskId, status, 'taskId, status');
    
    try {

        const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/tasks?id=eq.${taskId}`, {
            method: 'PATCH',
            headers: await getApiHeaders(),
            body: JSON.stringify({ status })
        })

        if (!res.ok) {
            const error = await res.json()
            return Response.json({ success: false, message: 'changing task status failed', error }, { status: res.status })
        }
        return Response.json({success: true, message: 'task status changed successfully'}, {status: 200 })
    } catch (error) {
        return Response.json({ success: false, message: 'Network error. Please try again'}, { status: 500 })
    }
}