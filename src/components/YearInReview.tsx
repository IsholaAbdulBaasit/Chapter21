import { motion } from 'motion/react';
import { Award, Camera, BookOpen, Star } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: <BookOpen className="text-orange-400" />,
    title: "Lesson Learned",
    description: "Your pace is the right pace. Resilience is a build, not a burst.",
    category: "Mindset"
  },
  {
    icon: <Camera className="text-orange-400" />,
    title: "Favorite Memory",
    description: "The quiet moments of creation and connection that defined the year.",
    category: "Experience"
  },
  {
    icon: <Award className="text-orange-400" />,
    title: "Goal Achieved",
    description: "Successfully navigated transitions with grace and persistence.",
    category: "Success"
  },
  {
    icon: <Star className="text-orange-400" />,
    title: "Inner Growth",
    description: "Learning to bridge the gap between who you are and who you want to be.",
    category: "Personal"
  }
];

export default function YearInReview() {
  return (
    <section className="py-32 px-4 relative overflow-hidden" id="year-in-review">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/10 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-orange-500 font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Chapter 2025-2026</span>
            <h2 className="text-5xl md:text-8xl font-display font-medium text-white tracking-tight uppercase leading-[0.85]">
              Year in <br /> <span className="text-orange-500">Review</span>
            </h2>
          </div>
          <div className="max-w-xs">
            <p className="text-white/40 text-sm leading-relaxed">
              A curated look at the milestones, lessons, and memories that defined the last 365 days of growth.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map((h, i) => (
            <motion.div
              key={i}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-[#0A0A0A] border border-white/5 p-8 rounded-[2rem] hover:bg-white/5 transition-colors cursor-default"
            >
              <div className="mb-8 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-500">
                {h.icon}
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-mono block mb-2">{h.category}</span>
              <h3 className="text-2xl font-display text-white mb-4">{h.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed font-sans">
                {h.description}
              </p>
              
              {/* Corner Accent */}
              <div className="absolute bottom-4 right-4 text-[4rem] font-display font-bold text-white/[0.02] -z-10 group-hover:text-orange-500/10 transition-colors">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
