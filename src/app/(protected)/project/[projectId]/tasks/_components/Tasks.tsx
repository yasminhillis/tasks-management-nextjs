'use client'
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import TaskList from "./TaskList";

export default function Tasks({projectId}: {projectId: string}){
     const searchParams = useSearchParams();
      const titleFromURL = searchParams.get('search') ?? '';
      const [inputTitle, setInputTitle] = useState(titleFromURL);
      const view = searchParams.get('view');
    
      function handleSearchInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        setInputTitle(e.target.value);
      }
    return <TaskList projectId={projectId} view={view} inputTitle={inputTitle} titleFromURL={titleFromURL} handleSearch={handleSearchInputChange}/>
}