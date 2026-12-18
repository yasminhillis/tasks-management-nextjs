'use client'

import Header from '../../../_components/Header';
import PageWrapper from '../../../_components/PageWrapper';
import BoardView from './BoardView';
import ListView from './ListView';
import MobileView from './MobileView';
import { useEffect, useState } from 'react';
import ViewSelect from './ViewSelect';
import useIsMobile from '@/hooks/use-is-mobile';

export default function TaskList({
  projectId,
  view,
  inputTitle,
  titleFromURL,
  handleSearch,
}: {
  projectId: string;
  view: string | null;
  inputTitle: string;
  titleFromURL: string;
  handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const isBoard = view === 'board';
  const [projectName, setProjectName] = useState('');
  const { isMobile } = useIsMobile();

  async function getProjectName(projectId: string) {
    const res = await fetch(`/api/projects/${projectId}`);
    const { projectName: name } = await res.json();
    setProjectName(name);
  }

  useEffect(() => {
    getProjectName(projectId);
  }, [projectId]);

  return (
    <PageWrapper fillHeight={isBoard}>
      <Header
        desktopTitle="Active Workboard"
        desktopDescription={`Curating ${projectName || 'Your Project'}'s production pipeline and milestones.`}
        desktopDescriptionExtraStyles="font-normal text-[14px] text-[#64748B]"
        mobileTitle="Active Workboard"
        searchBar={
          <div
            className={`flex ${isMobile ? 'flex-col gap-4' : 'items-center'} w-full md:w-[256px]`}
          >
            <div
              className={`pl-[12px] flex items-center bg-[#D7E2FF] h-[36px] ${isMobile ? 'rounded-md' : 'rounded-[2px]'} ${isMobile ? '' : 'flex-1'}`}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '16px', color: '#737685' }}
              >
                search
              </span>
              <input
                type="text"
                placeholder="Search tasks..."
                className="text-[14px] text-[#737685] px-[12px] py-[10px] outline-none"
                onChange={handleSearch}
                value={inputTitle}
              />
            </div>
            {isMobile ? (
              <button className="btn-primary-sm flex justify-center items-center gap-2 w-full">
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: '16px' }}
                >
                  add
                </span>
                Create Task
              </button>
            ) : null}
          </div>
        }
        headerControls={<ViewSelect />}
      />

      {isMobile ? (
        <MobileView projectId={projectId} searchTerm={titleFromURL} />
      ) : view === 'board' ? (
        // titleFromUrl
        <BoardView projectId={projectId} searchTerm={titleFromURL} />
      ) : view === 'list' ? (
        <ListView projectId={projectId} searchTerm={titleFromURL} />
      ) : <BoardView projectId={projectId} searchTerm={titleFromURL} />}
    </PageWrapper>
  );
}
