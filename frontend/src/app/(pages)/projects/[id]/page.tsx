'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import api from '@/lib/axios';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { 
  Ghost, 
  Lightbulb, 
  MessageSquare, 
  GithubIcon as Github, 
  ExternalLink, 
  Calendar,
  User as UserIcon,
  Loader2,
  TreePine,
  Brain,
  Sparkles
} from 'lucide-react';

import { Project, Comment } from '@/types';
import { useToast } from '@/components/ui/toast';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isInsightLoading, setIsInsightLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { user } = useAuthStore();
  const { toast } = useToast();
  const router = useRouter();

  const fetchData = useCallback(async () => {
    try {
      const [projRes, commRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/comments/${id}`)
      ]);
      setProject(projRes.data);
      setComments(commRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const load = async () => {
      await fetchData();
    };
    load();
  }, [fetchData]);

  const handleInsight = async () => {
    if (!user) {
      toast('Please log in first', 'warning');
      return;
    }
    setIsInsightLoading(true);
    try {
      await api.post(`/insights/${id}`);
      fetchData(); // Refresh to get new count
      toast('Thanks for learning from this failure!', 'success');
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast(err.response?.data?.message || 'Failed to add insight', 'error');
      } else {
        toast('Failed to add insight', 'error');
      }
    } finally {
      setIsInsightLoading(false);
    }
  };

  const handleAnalyzeProject = async () => {
    setIsAnalyzing(true);
    try {
      const res = await api.post(`/projects/${id}/analyze`);
      if (project) {
        setProject({ ...project, aiAnalysis: res.data });
      }
      toast('AI Analysis generated successfully!', 'success');
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast(err.response?.data?.message || 'Failed to analyze project', 'error');
      } else {
        toast('Failed to analyze project', 'error');
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast('Please log in first', 'warning');
      router.push('/login');
      return;
    }
    if (!newComment.trim()) return;

    try {
      await api.post(`/comments/${id}`, { content: newComment });
      setNewComment('');
      fetchData(); // Refresh comments
      toast('Comment posted successfully!', 'success');
    } catch (err) {
      console.error(err);
      toast('Failed to post comment', 'error');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-64px)]">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!project) return <div>Project not found</div>;

  const hasInsights = (project.aiAnalysis?.architectureImprovements?.length ?? 0) > 0;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            <Badge variant={project.status === 'failed' ? 'destructive' : 'default'} className="rounded-full px-4 py-1 text-sm">
              {project.status.toUpperCase()}
            </Badge>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Calendar className="w-4 h-4" />
              <span>{new Date(project.createdAt).toLocaleDateString()}</span>
            </div>
            {project.parentProjectId && (
              <div className="flex items-center gap-2 text-primary text-sm font-medium">
                <TreePine className="w-4 h-4" />
                <span>
                  Pivoted from{' '}
                  {typeof project.parentProjectId === 'object'
                    ? project.parentProjectId.title
                    : 'previous project'}
                </span>
              </div>
            )}
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            {project.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3 p-2 rounded-full glass border-white/5 pr-4">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
                {project.anonymous ? <Ghost className="w-6 h-6" /> : <UserIcon className="w-6 h-6" />}
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Builder</p>
                <p className="font-semibold">{project.anonymous ? 'Anonymous' : project.createdBy.name}</p>
              </div>
            </div>

            <div className="flex gap-2">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="glass border-white/10 gap-2">
                    <Github className="w-4 h-4" />
                    Source
                  </Button>
                </a>
              )}
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="glass border-white/10 gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold border-b border-border pb-2 flex items-center gap-2">
                <Ghost className="w-6 h-6 text-destructive" />
                The Story
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {project.description}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold border-b border-border pb-2 flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-accent" />
                Lessons Learned
              </h2>
              <div className="p-6 rounded-2xl glass border-white/5 bg-accent/5 relative overflow-hidden">
                <p className="text-lg italic text-foreground relative z-10">
                  &quot;{project.lessonLearned}&quot;
                </p>
                <div className="absolute -bottom-4 -right-4 text-accent/10">
                  <Lightbulb className="w-24 h-24" />
                </div>
              </div>
            </section>

            {/* AI Analysis Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Brain className="w-6 h-6 text-purple-500" />
                  AI Failure Analysis
                </h2>
                {!hasInsights && (
                  <Button 
                    onClick={handleAnalyzeProject} 
                    disabled={isAnalyzing}
                    variant="outline" 
                    size="sm"
                    className="glass border-purple-500/20 text-purple-400 hover:text-purple-300 gap-2"
                  >
                    {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    {isAnalyzing ? 'Analyzing...' : 'Generate AI Insights'}
                  </Button>
                )}
              </div>

              {hasInsights ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries({
                    'Architecture Improvements': project.aiAnalysis?.architectureImprovements || [],
                    'Better Planning': project.aiAnalysis?.betterPlanning || [],
                    'Technical Solutions': project.aiAnalysis?.technicalSolutions || [],
                    'Learning Recommendations': project.aiAnalysis?.learningRecommendations || [],
                  }).map(([title, items]) => (
                    <Card key={title} className="glass border-white/5 bg-purple-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm uppercase tracking-widest text-purple-400">
                          {title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          {(items as string[])?.map((item: string, i: number) => (
                            <li key={i} className="flex gap-2">
                              <span className="text-purple-500/50 mt-0.5">•</span>
                              <span className="leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="p-8 rounded-2xl glass border-white/5 text-center space-y-4 bg-purple-500/5">
                  <Brain className="w-12 h-12 text-purple-500/20 mx-auto" />
                  <div className="space-y-1">
                    <p className="font-semibold text-purple-200">No AI Analysis Yet</p>
                    <p className="text-sm text-muted-foreground">Generate AI insights to discover architecture improvements, technical solutions, and learning recommendations.</p>
                  </div>
                </div>
              )}
            </section>

            {/* Comment System */}
            <section className="space-y-8">
              <h2 className="text-2xl font-bold border-b border-border pb-2 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-primary" />
                Discussions ({comments.length})
              </h2>
              
              <form onSubmit={handleAddComment} className="space-y-4">
                <Textarea 
                  placeholder="Share advice or ask a question..."
                  className="glass border-white/10 min-h-[100px]"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <Button type="submit" disabled={!newComment.trim()}>Post Comment</Button>
              </form>

              <div className="space-y-6">
                {comments.map((comment) => (
                  <div key={comment._id} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                      <UserIcon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="space-y-1 flex-1">
                      <div className="flex justify-between items-center">
                        <p className="font-bold text-sm">{comment.userId.name}</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <Card className="glass border-white/5 bg-primary/5 sticky top-24 overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Lightbulb className="w-20 h-20" />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Help Others Learn</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-4xl font-extrabold">{project.insightsCount}</p>
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Developers Learned</p>
                </div>
                <Button 
                  onClick={handleInsight} 
                  disabled={isInsightLoading}
                  className="w-full h-12 gap-2 text-lg font-bold"
                  variant="default"
                >
                  {isInsightLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lightbulb className="w-5 h-5" />}
                  I Learned Something
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="font-bold text-sm uppercase text-muted-foreground tracking-widest">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech: string) => (
                  <Badge key={tech} variant="secondary" className="bg-white/10 hover:bg-white/20 border-white/5">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-sm uppercase text-muted-foreground tracking-widest">Failure Reason</h3>
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium">
                {project.failureReason}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
