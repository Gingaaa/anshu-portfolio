// src/app/work/page.tsx
import { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { ProjectsShowcase } from '@/components/work/projects-showcase';

export const metadata: Metadata = {
  title: 'My personal Projects',
  description: `${siteConfig.name}'s  projects`,
};

interface WorkPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const resolvedSearchParams = await searchParams;

  return (
    <section className="container !max-w-6xl py-10">
      <div className="mt-16 space-y-6">
        <h1 className="font-sans text-2xl font-bold tracking-tight sm:text-3xl">
          Featured Projects
        </h1>
        <ProjectsShowcase searchParams={resolvedSearchParams} />
      </div>
    </section>
  );
}
