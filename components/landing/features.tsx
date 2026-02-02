import { Calendar, Wand2, Share2, Mail, Zap, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Wand2,
    title: "AI Video Generation",
    description: "Turn text prompts into viral short-form videos in seconds using our advanced AI models.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: Calendar,
    title: "Smart Auto-Scheduler",
    description: "Schedule your content weeks in advance. Let our system handle peak posting times for you.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Share2,
    title: "Multi-Platform Sync",
    description: "Post to YouTube Shorts, Instagram Reels, and TikTok simultaneously with one click.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    icon: Mail,
    title: "Email Integrations",
    description: "Notify your newsletter subscribers automatically when you drop new video content.",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    icon: Zap,
    title: "Instant Captions",
    description: "Automatically generate accurate, animated captions that keep viewers glued to your videos.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: BarChart3,
    title: "Growth Analytics",
    description: "Track performance across all platforms in one unified dashboard.",
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-background/50 relative">
      <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Everything you need to <span className="text-indigo-400">go viral</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Stop juggling multiple tools. AmitVidMaxx gives you a complete suite 
            to generate, schedule, and grow your short-form content.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {features.map((feature, index) => (
             <div 
               key={index} 
               className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.2)]"
             >
               <div className={`mb-6 inline-flex p-3 rounded-lg ${feature.bg} ${feature.color}`}>
                 <feature.icon className="size-6" />
               </div>
               
               <h3 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition-colors">
                 {feature.title}
               </h3>
               
               <p className="text-muted-foreground leading-relaxed">
                 {feature.description}
               </p>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
