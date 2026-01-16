import { ArrowRight, Code, Terminal, Cpu, Sparkles, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-32 pb-20 bg-[#f3f4f6] overflow-hidden">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#6d28d9] rounded-full blur-[120px] opacity-10 -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#6d28d9] rounded-full blur-[100px] opacity-10 translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
                <div className="grid lg:grid-cols-12 gap-16 items-center">

                    {/* Left Content */}
                    <motion.div
                        className="lg:col-span-7"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg font-bold text-sm mb-8 shadow-[4px_4px_0px_#6d28d9]">
                            <Zap size={16} className="text-[#facc15] fill-[#facc15]" />
                            <span>v3.0 // ONLINE</span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black text-black leading-[0.9] mb-8 tracking-tighter">
                            ARCHITECTING <br />
                            <span className="text-[#6d28d9]">DIGITAL</span> <br />
                            REALITIES.
                        </h1>

                        <p className="text-2xl font-bold text-gray-600 mb-10 max-w-xl leading-relaxed border-l-4 border-[#6d28d9] pl-6">
                            I'm Shivanshu. A 17-year-old Full Stack Engineer building the next generation of <span className="text-black bg-[#facc15] px-1">AI-powered</span> web experiences.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#projects"
                                className="bg-[#6d28d9] text-white px-8 py-4 rounded-xl font-black text-xl border-2 border-black shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000] transition-all flex items-center gap-3"
                            >
                                View Projects <ArrowRight size={24} />
                            </a>
                            <a
                                href="#contact"
                                className="bg-white text-black px-8 py-4 rounded-xl font-black text-xl border-2 border-black shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000] transition-all"
                            >
                                Contact Me
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Visual */}
                    <motion.div
                        className="lg:col-span-5 relative"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="relative z-10 bg-black p-4 rounded-3xl border-2 border-black shadow-[8px_8px_0px_#6d28d9] rotate-3 hover:rotate-0 transition-all duration-500">
                            <div className="aspect-[4/5] bg-[#6d28d9] rounded-2xl border-2 border-white/20 overflow-hidden relative group">
                                <img
                                    src="https://shivanshu.vercel.app/pic.jpg"
                                    alt="Shivanshu"
                                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                                <div className="absolute bottom-6 left-6 text-white">
                                    <p className="font-mono text-xs text-[#facc15] mb-1">root@shivanshu:~#</p>
                                    <h3 className="text-3xl font-black uppercase leading-none">Shivanshu</h3>
                                    <p className="font-bold text-gray-300">Full Stack Developer</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Elements */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl border-2 border-black shadow-hard z-20 rotate-12"
                        >
                            <Code size={32} className="text-[#6d28d9]" />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-8 -left-8 bg-[#facc15] px-6 py-3 rounded-2xl border-2 border-black shadow-hard z-20 -rotate-6"
                        >
                            <span className="font-black text-black text-xl">100% COMMITTED</span>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
