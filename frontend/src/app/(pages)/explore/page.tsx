'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/axios';
import ProjectCard from '@/components/ProjectCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Filter, 
  Loader2, 
  Ghost,
  ChevronDown
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Project } from '@/types';

export default function ExplorePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      let url = '/projects?anonymous=false';
      if (searchTerm) url += `&search=${searchTerm}`;
      if (statusFilter !== 'all') url += `&status=${statusFilter}`;
      
      const { data } = await api.get(url);
      setProjects(data);
    } catch (err) {
      console.error('Error fetching projects:', err);
    } finally {
      setIsLoading(false);
    }
  }, [searchTerm, statusFilter]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProjects();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [fetchProjects]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">The Graveyard</h1>
          <p className="text-muted-foreground">Explore failures and lessons from developers around the world.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by title, tech, or failure..."
              className="pl-10 glass border-white/10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" className="glass border-white/10 gap-2">
                  <Filter className="w-4 h-4" />
                  {statusFilter === 'all' ? 'All Status' : statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)}
                  <ChevronDown className="w-4 h-4" />
                </Button>
              }
            />
            <DropdownMenuContent className="glass border-white/10">
              <DropdownMenuItem onClick={() => setStatusFilter('all')}>All Status</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('failed')}>Failed</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('pivoted')}>Pivoted</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('revived')}>Revived</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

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
        <div className="text-center py-20 space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 border border-white/10 text-muted-foreground mb-4">
            <Ghost className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold">No failures found</h2>
          <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
          <Button variant="outline" onClick={() => { setSearchTerm(''); setStatusFilter('all'); }}>
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  );
}
