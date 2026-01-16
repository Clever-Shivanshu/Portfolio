import { Rocket, Code2, Target } from 'lucide-react';

export default function About() {
    return (
        <section id="about" className="py-24 bg-white border-b-2 border-black">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* Left: The Narrative */}
                    <div>
                        <div className="inline-flex items-center gap-2 bg-[#6d28d9] px-4 py-1 rounded-full border-2 border-black shadow-[4px_4px_0px_#000] mb-8">
                            <span className="font-black text-white uppercase tracking-wide text-sm">My Story</span>
                        </div>

                        <h2 className="text-5xl font-black text-black leading-tight mb-8">
                            FROM <span className="text-[#6d28d9]">HELLO WORLD</span> <br />
                            TO <span className="bg-[#facc15] px-2 text-black">COMPLEX SYSTEMS.</span>
                        </h2>

                        <div className="prose prose-lg text-gray-600 font-medium">
                            <p className="mb-6">
                                I wrote my first line of code at 13. It wasn't much, but it sparked an obsession. While others were playing games, I was figuring out how they were built.
                            </p>
                            <p className="mb-6">
                                Fast forward to today, I'm a <span className="text-black font-black">17-year-old Full Stack Developer</span> who treats coding like a craft. I don't just patch libraries together; I build robust, scalable systems that solve actual problems.
                            </p>
                            <p>
                                My philosophy is simple: <span className="bg-[#6d28d9] text-white px-1">Ship fast, break nothing.</span>
                            </p>
                        </div>
                    </div>

                    {/* Right: The Timeline Cards */}
                    <div className="space-y-6">

                        {/* Card 1 */}
                        <div className="bg-[#f3f4f6] p-6 rounded-2xl border-2 border-black shadow-[4px_4px_0px_#000] hover:-translate-y-1 transition-transform flex gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl border-2 border-black flex items-center justify-center flex-shrink-0">
                                <Rocket size={24} className="text-[#6d28d9]" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black uppercase mb-1">The Spark (2021)</h3>
                                <p className="text-gray-600 font-bold text-sm">Started with Python & HTML. Built my first static websites and fell in love with the instant feedback loop of web dev.</p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-[#ddd6fe] p-6 rounded-2xl border-2 border-black shadow-[4px_4px_0px_#000] hover:-translate-y-1 transition-transform flex gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl border-2 border-black flex items-center justify-center flex-shrink-0">
                                <Code2 size={24} className="text-[#6d28d9]" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black uppercase mb-1">The Grind (Present)</h3>
                                <p className="text-gray-800 font-bold text-sm">Mastering the MERN stack and Next.js. Building SaaS products, freelancing, and contributing to open source.</p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-[#facc15] p-6 rounded-2xl border-2 border-black shadow-[4px_4px_0px_#000] hover:-translate-y-1 transition-transform flex gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl border-2 border-black flex items-center justify-center flex-shrink-0">
                                <Target size={24} className="text-black" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black uppercase mb-1">The Vision</h3>
                                <p className="text-black font-bold text-sm">Merging Agentic AI with intuitive UI to create software that feels like magic. The goal is to build tools that empower others.</p>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
