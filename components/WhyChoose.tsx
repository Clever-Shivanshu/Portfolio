import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Heart, Zap, PenTool, ArrowRight } from 'lucide-react';

const features = [
    {
        id: '01',
        title: 'CONCEPT FIRST',
        desc: 'We don’t memorize. We understand. Every formula has a story, every derivation has logic.',
        icon: Brain,
        color: 'bg-[#a78bfa]', // Purple
        rotate: '-rotate-1'
    },
    {
        id: '02',
        title: 'PERSONAL ATTENTION',
        desc: 'Not a crowd. A classroom where Sir knows your name, your strengths, and your weak points.',
        icon: Heart,
        color: 'bg-[#facc15]', // Yellow
        rotate: 'rotate-1'
    },
    {
        id: '03',
        title: 'INSTANT DOUBTS',
        desc: 'Stuck on a problem? Ask anytime. Real learning happens when doubts are solved instantly.',
        icon: Zap,
        color: 'bg-[#60a5fa]', // Blue
        rotate: '-rotate-1'
    },
    {
        id: '04',
        title: 'HANDWRITTEN NOTES',
        desc: 'Notes that speak to you. Crafted with care to make revision easy and effective.',
        icon: PenTool,
        color: 'bg-[#fb923c]', // Orange
        rotate: 'rotate-1'
    }
];

export default function WhyChoose() {
    const [active, setActive] = useState<number | null>(0);

    return (
        <section className="py-24 bg-white border-b-2 border-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* Left Sticky Content */}
                    <div className="lg:sticky lg:top-32">
                        <h2 className="text-6xl md:text-7xl font-black text-black uppercase leading-[0.9] mb-8 tracking-tighter">
                            WHY <br />
                            <span className="text-transparent text-stroke-2">CHOOSE</span> <br />
                            US?
                        </h2>
                        <p className="text-xl font-bold text-gray-500 max-w-md mb-8">
                            We don't just teach physics. We build the mindset to crack any exam.
                        </p>
                        <div className="hidden lg:block">
                            <div className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold border-2 border-black shadow-hard">
                                Select a feature to explore <ArrowRight size={20} />
                            </div>
                        </div>
                    </div>

                    {/* Right Accordion List */}
                    <div className="flex flex-col gap-4">
                        {features.map((f, i) => (
                            <div
                                key={f.id}
                                className="relative group cursor-pointer"
                                onMouseEnter={() => setActive(i)}
                                onClick={() => setActive(i)}
                            >
                                <div
                                    className={`
                    relative z-10 border-2 border-black rounded-2xl overflow-hidden transition-all duration-300
                    ${active === i ? `${f.color} shadow-hard-lg scale-[1.02]` : 'bg-white shadow-sm hover:bg-gray-50'}
                  `}
                                >
                                    <div className="p-6 md:p-8 flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-4 mb-2">
                                                <span className={`font-black text-xl md:text-2xl ${active === i ? 'text-black' : 'text-gray-300'}`}>
                                                    {f.id}
                                                </span>
                                                <h3 className="text-2xl md:text-4xl font-black text-black uppercase tracking-tight">
                                                    {f.title}
                                                </h3>
                                            </div>

                                            <AnimatePresence>
                                                {active === i && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <p className="text-lg font-bold text-black/80 pt-4 leading-relaxed">
                                                            {f.desc}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        <div className={`
                      w-12 h-12 md:w-16 md:h-16 rounded-xl border-2 border-black flex items-center justify-center flex-shrink-0 transition-colors
                      ${active === i ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'}
                    `}>
                                            <f.icon size={24} className="md:w-8 md:h-8" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
