import React from "react";
import { motion } from "motion/react";
import { WorksWheel } from "@/components/ui/works-wheel";
import { Sparkles, MoveHorizontal, Compass } from "lucide-react";

const WORKS = [
  {
    title: "Bibcock CBZ-8811 Chrome Tap",
    image: "/uploads/sample_bibcock.jpg",
    href: "/products/bibcock-cbz-8811",
  },
  {
    title: "Glass Vanity Luxury Set",
    image: "/uploads/sample_glass_vanity.jpg",
    href: "/products/glass-vanity-luxury-set",
  },
  {
    title: "Pillar Cock Designer Tap",
    image: "/uploads/sample_pillar_cock.jpg",
    href: "/products/pillar-cock-designer",
  },
  {
    title: "Overhead Rain Shower 8-Inch",
    image: "/uploads/sample_rain_shower.jpg",
    href: "/products/overhead-rain-shower-8-inch",
  },
  {
    title: "Stainless Steel Towel Rack",
    image: "/uploads/sample_towel_rack.jpg",
    href: "/products/ss-towel-rack",
  },
  {
    title: "Table Top Ceramic Wash Basin",
    image: "/uploads/sample_wash_basin.jpg",
    href: "/products/table-top-ceramic-wash-basin",
  },
  {
    title: "Wall Hung Rimless Commode",
    image: "/uploads/sample_commode.jpg",
    href: "/products/wall-hung-rimless-commode",
  },
];

export default function WorksWheelDemo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full relative my-8 rounded-3xl overflow-hidden border border-amber-500/20 bg-gradient-to-b from-[#1C1917] via-[#0f172a] to-[#090d16] shadow-2xl"
    >
      {/* Liquid Glass Ambient Highlights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Floating Glass Header Bar */}
      <div className="relative z-10 px-6 py-4 flex flex-wrap items-center justify-between border-b border-white/10 backdrop-blur-md bg-white/5 text-sm text-slate-300">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-semibold text-white tracking-wide flex items-center gap-1.5">
            <Compass size={16} className="text-amber-400" />
            3D Interactive Showcase
          </span>
        </div>

        <motion.div
          animate={{ x: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex items-center gap-2 text-xs text-amber-300/90 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20"
        >
          <MoveHorizontal size={14} />
          <span>Drag or Scroll mouse wheel to turn drum</span>
        </motion.div>
      </div>

      {/* Interactive 3D WorksWheel Component */}
      <div className="w-full h-[620px] relative">
        <WorksWheel items={WORKS} label="RR" action="View Item" />
      </div>
    </motion.div>
  );
}
