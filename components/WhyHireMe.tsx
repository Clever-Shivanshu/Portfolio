import { Zap, Shield, Clock, MessageSquare } from 'lucide-react';

const reasons = [
    {
        icon: Zap,
        title: "Lightning Fast Delivery",
        desc: "I don't just write code; I ship products. I understand the value of time in business and deliver robust MVPs faster than agencies."
    },
    {
        icon: Shield,
        title: "Production-Grade Quality",
        desc: "Clean, maintainable, and scalable code. I build systems that can handle growth, not just prototypes that break under load."
    },
    {
        icon: Clock,
        title: "24/7 Reliability",
        desc: "I'm committed to the project's success. You get consistent updates, transparent communication, and post-launch support."
    },
    {
        icon: MessageSquare,
        title: "Clear Communication",
        desc: "No tech jargon. I explain complex technical decisions in plain English so you're always in the loop."
    }
];

export default function WhyHireMe() {
    return (
        <section className="py-24 bg-white border-b-2 border-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-[#6d28d9] text-white px-4 py-1 rounded-full border-2 border-black shadow-[4px_4px_0px_#000] mb-6">
                        <span className="font-black uppercase tracking-wide text-sm">The Advantage</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black text-black uppercase tracking-tighter mb-6">
                        WHY <span className="text-transparent text-stroke-2">HIRE ME?</span>
                    </h2>
                    <p className="text-xl font-bold text-gray-500 max-w-2xl mx-auto">
                        More than just a developer. A partner in your product's journey.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {reasons.map((r, i) => (
                        <div key={i} className="flex gap-6 p-6 rounded-3xl border-2 border-transparent hover:border-black hover:bg-[#f3f4f6] transition-all duration-300 group">
                            <div className="w-16 h-16 bg-[#6d28d9] rounded-2xl border-2 border-black flex items-center justify-center flex-shrink-0 shadow-[4px_4px_0px_#000] group-hover:rotate-6 transition-transform">
                                <r.icon size={32} className="text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black uppercase mb-2">{r.title}</h3>
                                <p className="font-bold text-gray-500 leading-relaxed">
                                    {r.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
