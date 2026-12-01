'use client'

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

export default function ModalWrapper({children}: {children: React.ReactNode}){
    const router = useRouter(); 

    useEffect(() => {
        function handleKeyDownByutton(e: KeyboardEvent){
            if (e.key === 'Escape') {
                router.back()
            } 
        }

        window.addEventListener('keydown', handleKeyDownByutton)
        return () => window.removeEventListener('keydown', handleKeyDownByutton)
    }, [router])

    function handleBacDropClick(event: React.MouseEvent){        
        if (event.target === event.currentTarget) {
            console.log('back drop clicked'); 
            router.back()
        }
    }

    return <div onMouseDown={handleBacDropClick} className="fixed inset-0 z-100 backdrop-blur-[4px] flex items-center justify-center bg-[#041B3C]/40">
        {children}
    </div>
}