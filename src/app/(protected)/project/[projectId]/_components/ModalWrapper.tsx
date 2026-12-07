'use client'

import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect } from "react";
useParams

export default function ModalWrapper({children, projectId}: {children: React.ReactNode, projectId: string }){
    const router = useRouter(); 
    const searchParams = useSearchParams();
    // const { projectId, taskId } =  useParams<{projectId: string, taskId: string}>()

    function handleClose(){
        const queryParams = searchParams.toString(); 
        const href = `/project/${projectId}/tasks${queryParams ? `?${queryParams}` : ''}`; 
        router.replace(href)
    }

    useEffect(() => {
        function handleKeyDownByutton(e: KeyboardEvent){
            if (e.key === 'Escape') {
                console.log('escape cliked');
                
                handleClose()
            } 
        }

        window.addEventListener('keydown', handleKeyDownByutton)
        return () => window.removeEventListener('keydown', handleKeyDownByutton)
    }, [projectId, router, searchParams])

    function handleBacDropClick(event: React.MouseEvent){        
        if (event.target === event.currentTarget) {
            console.log('back drop clicked'); 
            handleClose()
        }
    }


    return <div onMouseDown={handleBacDropClick} className="fixed inset-0 z-100 backdrop-blur-[4px] flex items-center justify-center bg-[#041B3C]/40">
        {children}
    </div>
}