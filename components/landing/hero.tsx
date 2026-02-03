import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { SignedIn, SignedOut, SignUpButton } from "@clerk/nextjs";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-500/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-indigo-500/10 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-secondary mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Sparkles className="size-3.5 text-indigo-400" />
          <span className="text-xs font-medium text-secondary-foreground">
            AI-Powered Video Generation 2.0 is here
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
          Create Viral <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Short Videos</span>
          <br className="hidden md:block" /> with AI in Seconds
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          Auto-schedule your content to YouTube, Instagram, and TikTok using our powerful AI generator. 
          Stop editing, start growing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
          <SignedOut>
            <SignUpButton mode="modal">
              <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white border-0 h-12 px-8 text-base">
                Start Generating Free
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard">
              <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white border-0 h-12 px-8 text-base">
                Go to Dashboard
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </Link>
          </SignedIn>
          <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur-sm">
            <Play className="mr-2 size-4 text-indigo-400" />
            Watch Demo
          </Button>
        </div>

        {/* Hero Visual/Placeholder */}
        <div className="mt-20 relative mx-auto max-w-5xl rounded-xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm shadow-2xl animate-in fade-in zoom-in-95 duration-1000 delay-500">
          <div className="aspect-video rounded-lg bg-gradient-to-br from-gray-900 to-black overflow-hidden relative group">
             {/* Mock Interface Elements */}
             <div className="absolute top-4 left-4 right-4 flex items-center justify-between opacity-50">
               <div className="flex gap-2">
                 <div className="size-3 rounded-full bg-red-500/50" />
                 <div className="size-3 rounded-full bg-yellow-500/50" />
                 <div className="size-3 rounded-full bg-green-500/50" />
               </div>
               <div className="h-6 w-32 rounded-full bg-white/10" />
             </div>
             
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative size-20 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
                   <Play className="size-8 text-white fill-white ml-1" />
                </div>
             </div>

              {/* Fake UI Overlay */}
             <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
               <div className="flex items-center gap-4">
                 <div className="h-12 w-12 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                   <Sparkles className="size-6 text-indigo-400" />
                 </div>
                 <div className="space-y-2">
                   <div className="h-2 w-48 rounded-full bg-white/20" />
                   <div className="h-2 w-32 rounded-full bg-white/20" />
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
