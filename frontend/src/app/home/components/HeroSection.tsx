import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Logo from "@/assets/images/secondary-logo.png"

const HeroSection = () => {
  return (
    <section className="relative w-full h-[75vh] py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-8">
            <div className="w-fit flex justify-center align-center  items-center gap-2 px-4 py-[4px] rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <Image src={Logo} alt='logo' width={100} height={100} className='w-[14px] h-[14px]' />
              <span>A Museum for Dead Projects</span>
            </div>
            <h1 className="text-foreground text-4xl lg:text-6xl font-semibold tracking-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
              Share Your Failed Projects.
               {/* <br /> */}
              <span className="text-primary"> Help Developers Learn.</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-12 duration-1000">
              The safest space for developers to showcase their &apos;oops&apos; moments, debug their journeys, and turn mistakes into community wisdom.            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000">
              <Link href="/register">
                <Button size="lg" className="px-10 py-8 text-lg text-surface font-semibold rounded-full group">
                  Post your Failure
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/explore">
                <Button size="lg" variant="outline" className="px-10 py-8 text-lg bg-secondary font-semibold rounded-full glass border-white/10 hover:bg-white/5 hover:border-primary">
                  Explore The Graveyard
                </Button>
              </Link> 
            </div>
          </div>
        </div>

        {/* Decorative background elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-30" />
      </section>
  )
}

export default HeroSection