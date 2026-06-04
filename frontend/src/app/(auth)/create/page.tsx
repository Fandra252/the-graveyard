'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import api from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Loader2, PlusCircle } from 'lucide-react';

const FAILURE_REASONS = [
  'Messy codebase',
  'Burnout',
  'Scope too large',
  'Bad architecture',
  'No users',
  'Poor planning',
  'Technical limitations',
  'Team issues',
  'Time management',
  'Lost interest',
  'Other',
];

import { Project } from '@/types';
import { useToast } from '@/components/ui/toast';

export default function CreateProjectPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const router = useRouter();
  const { user } = useAuthStore();
  const { toast } = useToast();

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    techStack: '',
    githubUrl: '',
    demoUrl: '',
    failureReason: 'Other',
    lessonLearned: '',
    status: 'failed',
    anonymous: false,
    parentProjectId: '',
    tags: '',
  });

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
        const { data } = await api.get('/projects?anonymous=false'); // Simple fetch for parent selection
        setProjects(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMyProjects();
  }, [user, router, isHydrated]);

  if (!isHydrated || !user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = {
        ...formData,
        techStack: formData.techStack.split(',').map(s => s.trim()).filter(Boolean),
        tags: formData.tags.split(',').map(s => s.trim()).filter(Boolean),
        parentProjectId: formData.parentProjectId === 'none' ? undefined : (formData.parentProjectId || undefined),
      };

      await api.post('/projects', payload);
      toast('Failure log published successfully!', 'success');
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
      toast('Failed to publish failure log', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
          <PlusCircle className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-bold">Log Your Failure</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card className="glass border-white/5 overflow-hidden">
          <div className="h-1 w-full bg-primary" />
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Tell us about the project that didn&apos;t make it.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Project Title</Label>
              <Input
                id="title"
                placeholder="e.g. My Revolutionary SaaS"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="glass border-white/10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">What was it?</Label>
              <Textarea
                id="description"
                placeholder="Describe the project goal, vision, and core features..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                className="glass border-white/10 min-h-[100px]"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="techStack">Tech Stack (comma separated)</Label>
                <Input
                  id="techStack"
                  placeholder="Next.js, TypeScript, MongoDB"
                  value={formData.techStack}
                  onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                  className="glass border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Current Status</Label>
                <Select 
                  value={formData.status} 
                  onValueChange={(val) => setFormData({ ...formData, status: val || 'failed' })}
                >
                  <SelectTrigger className="glass border-white/10">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="failed">Failed</SelectItem>
                    <SelectItem value="pivoted">Pivoted</SelectItem>
                    <SelectItem value="revived">Revived</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-white/5 overflow-hidden">
          <div className="h-1 w-full bg-destructive" />
          <CardHeader>
            <CardTitle>The Post-Mortem</CardTitle>
            <CardDescription>Be honest. Why did it fail and what did you learn?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="failureReason">Main Failure Reason</Label>
              <Select 
                value={formData.failureReason} 
                onValueChange={(val) => setFormData({ ...formData, failureReason: val || 'Other' })}
              >
                <SelectTrigger className="glass border-white/10">
                  <SelectValue placeholder="Why did it fail?" />
                </SelectTrigger>
                <SelectContent>
                  {FAILURE_REASONS.map(reason => (
                    <SelectItem key={reason} value={reason}>{reason}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="lessonLearned">Lesson Learned</Label>
              <Textarea
                id="lessonLearned"
                placeholder="What is the one thing you would do differently next time?"
                value={formData.lessonLearned}
                onChange={(e) => setFormData({ ...formData, lessonLearned: e.target.value })}
                required
                className="glass border-white/10 min-h-[100px]"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-white/5 overflow-hidden">
          <div className="h-1 w-full bg-accent" />
          <CardHeader>
            <CardTitle>Pivot Tree & Connections</CardTitle>
            <CardDescription>Link this to a previous failed project to show your growth.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="parentProjectId">Parent Project (Optional)</Label>
              <Select 
                value={formData.parentProjectId} 
                onValueChange={(val) => setFormData({ ...formData, parentProjectId: val || '' })}
              >
                <SelectTrigger className="glass border-white/10">
                  <SelectValue placeholder="Select a parent project" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {projects.map((p) => (
                    <SelectItem key={p._id} value={p._id}>{p.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="anonymous"
                checked={formData.anonymous}
                onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                className="w-4 h-4 rounded border-white/10 bg-white/5"
              />
              <Label htmlFor="anonymous" className="text-sm cursor-pointer">
                Post anonymously (Hide your name and profile)
              </Label>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button type="submit" size="lg" className="flex-1" disabled={isLoading}>
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Publish Failure Log'}
          </Button>
          <Button type="button" variant="outline" size="lg" onClick={() => router.back()}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
