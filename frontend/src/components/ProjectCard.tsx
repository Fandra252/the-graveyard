import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Ghost, ArrowRight } from 'lucide-react';

import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="glass border-white/5 hover:border-primary/30 transition-all group overflow-hidden flex flex-col h-full">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <Badge variant={project.status === 'failed' ? 'destructive' : 'default'} className="rounded-full px-3">
            {project.status}
          </Badge>
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <Lightbulb className="w-3 h-3 text-accent" />
            <span>{project.insightsCount} learned</span>
          </div>
        </div>
        <CardTitle className="text-xl group-hover:text-primary transition-colors">
          {project.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.slice(0, 3).map((tech: string) => (
            <span key={tech} className="text-[10px] font-mono bg-white/5 px-2 py-0.5 rounded border border-white/5">
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="text-[10px] text-muted-foreground">+{project.techStack.length - 3}</span>
          )}
        </div>
        <div className="p-3 rounded-lg bg-destructive/5 border border-destructive/10">
          <p className="text-xs font-bold uppercase text-destructive mb-1 flex items-center gap-1">
            <Ghost className="w-3 h-3" />
            Failure Reason
          </p>
          <p className="text-xs text-muted-foreground italic line-clamp-1">
            {project.failureReason}
          </p>
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <Link href={`/projects/${project._id}`} className="w-full">
          <div className="flex items-center justify-between w-full text-sm font-medium text-primary group-hover:gap-2 transition-all">
            View Journey
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </CardFooter>
    </Card>
  );
}
