import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Ghost, TreePine, Lightbulb, Users, ArrowRight, GithubIcon as Github } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <Ghost className="w-4 h-4" />
              <span>A Museum for Dead Projects</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
              Your Failures are <br />
              <span className="text-gradient-purple">Your Best Teachers.</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-12 duration-1000">
              Document your failed projects, track your technical growth journey, and help others learn from your mistakes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000">
              <Link href="/register">
                <Button size="lg" className="h-12 px-8 text-lg font-semibold rounded-full group">
                  Log Your First Failure
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/explore">
                <Button size="lg" variant="outline" className="h-12 px-8 text-lg font-semibold rounded-full glass border-white/10 hover:bg-white/5">
                  Explore The Graveyard
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative background elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-30" />
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-black/50 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl glass border-white/5 space-y-4 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <TreePine className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Pivot Trees</h3>
              <p className="text-muted-foreground">
                Connect your failed projects to your successes. Visualize how one mistake led to the next big breakthrough.
              </p>
            </div>
            <div className="p-8 rounded-2xl glass border-white/5 space-y-4 hover:border-accent/50 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Insight System</h3>
              <p className="text-muted-foreground">
                Instead of vanity likes, track how many developers actually learned something valuable from your failure story.
              </p>
            </div>
            <div className="p-8 rounded-2xl glass border-white/5 space-y-4 hover:border-green-500/50 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Anonymous Logs</h3>
              <p className="text-muted-foreground">
                Not ready to share your identity? Post anonymously while still contributing to the community&apos;s collective knowledge.
              </p>
            </div>
          </div>
        </div>
      </section>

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
  );
}
