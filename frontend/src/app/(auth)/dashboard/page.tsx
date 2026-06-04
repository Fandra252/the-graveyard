'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import api from '@/lib/axios';
import ProjectCard from '@/components/ProjectCard';
import PivotTree from '@/components/PivotTree';
import { Button } from '@/components/ui/button';
import { Card,  CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LayoutDashboard, 
  TreePine, 
  PlusCircle, 
  Loader2, 
  Ghost,
  Lightbulb,
  FileCode
} from 'lucide-react';

import { Project } from '@/types';
import { useToast } from '@/components/ui/toast';

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isHydrated, setIsHydrated] = useState(false);
  const { user } = useAuthStore();
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      setIsHydrated(true);
    });
    return () => cancelAnimationFrame(handle);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    if (!user) {
      toast('Please log in first', 'warning');
      router.push('/login');
      return;
    }

    const fetchMyProjects = async () => {
      try {
        const { data } = await api.get<Project[]>('/projects'); // Update backend to handle user-specific projects if needed, or filter here
        // For now, let's filter in frontend if backend doesn't have a specific endpoint yet
        const myProjects = data.filter((p) => {
          const createdById = typeof p.createdBy === 'object' ? p.createdBy?._id : p.createdBy;
          return createdById === user._id;
        });
        setProjects(myProjects);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMyProjects();
  }, [user, router, isHydrated]);

  if (!isHydrated || !user) return null;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.name}. Keep failing forward.</p>
        </div>
        <Button onClick={() => router.push('/create')} className="gap-2">
          <PlusCircle className="w-4 h-4" />
          Log New Failure
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card className="glass border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Ghost className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase">Total Failures</p>
                <p className="text-2xl font-bold">{projects.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase">Total Insights</p>
                <p className="text-2xl font-bold">
                  {projects.reduce((acc: number, p) => acc + (p.insightsCount || 0), 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">
                <TreePine className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase">Active Pivots</p>
                <p className="text-2xl font-bold">
                  {projects.filter((p) => p.status === 'pivoted').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                <FileCode className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase">Avg Stack Size</p>
                <p className="text-2xl font-bold">
                  {projects.length > 0 
                    ? (projects.reduce((acc: number, p) => acc + p.techStack.length, 0) / projects.length).toFixed(1)
                    : 0
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="projects" className="space-y-8">
        <TabsList className="bg-white/5 border border-white/10 p-1">
          <TabsTrigger value="projects" className="gap-2">
            <LayoutDashboard className="w-4 h-4" />
            My Projects
          </TabsTrigger>
          <TabsTrigger value="tree" className="gap-2">
            <TreePine className="w-4 h-4" />
            My Pivot Tree
          </TabsTrigger>
        </TabsList>

        <TabsContent value="projects">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
            </div>
          ) : projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass rounded-2xl border-dashed border-white/10">
              <Ghost className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-bold">No failures logged yet</h2>
              <p className="text-muted-foreground mb-6">Every expert was once a beginner who failed a lot.</p>
              <Button onClick={() => router.push('/create')} variant="outline">
                Log Your First Failure
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="tree">
          <div className="space-y-4">
            <div className="p-4 glass rounded-xl border-white/5">
              <h3 className="font-bold mb-1">Interactive Growth Graph</h3>
              <p className="text-sm text-muted-foreground">Visualize how your projects evolved over time.</p>
            </div>
            {projects.length > 0 ? (
              <PivotTree projects={projects} />
            ) : (
              <div className="h-[400px] flex items-center justify-center glass rounded-2xl border-dashed border-white/10">
                <p className="text-muted-foreground">Log more projects to see your tree grow.</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
