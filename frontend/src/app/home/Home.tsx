import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {  GithubIcon as Github } from 'lucide-react';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F7F0EC]">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Grid */}
      <StatsSection />
      

      {/* Social Proof / Call to Action */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-8 p-12 rounded-[2.5rem] bg-linear-to-br from-primary/20 via-background to-accent/20 border border-white/10 relative overflow-hidden">
            <h2 className="text-3xl font-bold">Join 1,000+ Developers</h2>
            <p className="text-muted-foreground">
              Turn your messy codebases and burnt-out projects into stepping stones for yourself and others.
            </p>
            <Link href="/register">
              <Button variant="outline" size="lg" className="rounded-full border-white/20 glass hover:bg-white/10">
                <Github className="mr-2 w-5 h-5" />
                Connect with GitHub
              </Button>
            </Link>

            {/* Background blur */}
            <div className="absolute inset-0 -z-10 bg-grid-white/[0.02] bg-size-[32px_32px]" />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home