import { Suspense } from 'react';
import Project from './Project';
import ProjectLoading from './ProjectLoading';
import PageWrapper from './_components/PageWrapper';

export default function ProjectPage() {
  return (
    <PageWrapper>
      <Suspense fallback={<ProjectLoading />}>
        <Project />
      </Suspense>
    </PageWrapper>
  );
}
