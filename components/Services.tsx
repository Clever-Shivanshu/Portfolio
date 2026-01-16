import { Globe, Bot, Rocket, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

const services = [
    {
        icon: Globe,
        title: "Custom Websites",
        desc: "I build high-performance websites that look great and work perfectly on all devices. Perfect for businesses needing a strong online presence.",
        tags: ["Next.js", "React", "Design"],
        color: "bg-[#facc15]"
    },
    // {
    //     icon: Bot,
    //     title: "AI Automation",
    //     desc: "I create custom AI tools to automate your repetitive tasks. Save hours of work with smart chatbots and data processing agents.",
    //     tags: ["OpenAI", "Automation", "Chatbots"],
    //     color: "bg-[#6d28d9]"
    // },
    {
        icon: Rocket,
        title: "SaaS Development",
        desc: "Have a startup idea? I handle the entire technical side from database design to payment integration so you can focus on business.",
        tags: ["MVP", "Database", "Payments"],
        color: "bg-[#3b82f6]"
    },
    // {
    //     icon: Users,
    //     title: "Tech Consulting",
    //     desc: "Not sure which technology to use? I provide expert guidance on architecture, security, and scaling to ensure your project succeeds.",
    //     tags: ["Strategy", "Security", "Scaling"],
    //     color: "bg-[#ef4444]"
    // }
];

export default function Services() {
    return (
        <section id="services" className="py-32 bg-[#1a1a1a] border-b-2 border-black relative overflow-hidden">
            {/* Abstract Background */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#6d28d9] rounded-full blur-[150px] opacity-20 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 bg-[#6d28d9] text-white px-4 py-1 rounded-full border border-white/20 mb-6">
                        <span className="font-bold uppercase tracking-wide text-xs">Services</span>
                    </div>
                    <h2 className="text-6xl font-black text-white uppercase tracking-tighter mb-6">
                        WHAT I <span className="text-[#6d28d9]">OFFER</span>
                    </h2>
                    <p className="text-xl font-bold text-gray-400 max-w-2xl mx-auto">
                        Simple, effective solutions for your complex problems. I translate your ideas into working software.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 px-2">
                    {services.map((s, i) => (
                        <div key={i} className="group bg-black p-8 rounded-3xl border-2 border-white/10 hover:border-[#6d28d9] transition-all hover:-translate-y-2 relative overflow-hidden flex flex-col h-full">

                            {/* Hover Glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#6d28d9]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex items-start justify-between mb-6">
                                    <div className={`w-16 h-16 ${s.color} rounded-2xl border-2 border-white/20 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        <s.icon size={32} className="text-black" strokeWidth={2} />
                                    </div>
                                    {/* <ArrowRight className="text-white/20 group-hover:text-[#6d28d9] transition-colors" size={32} />
                               */} </div>

                                <h3 className="text-3xl font-black text-white uppercase mb-4">{s.title}</h3>
                                <p className="font-bold text-gray-400 text-lg leading-relaxed mb-8 flex-grow">
                                    {s.desc}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {s.tags.map((tag, j) => (
                                        <span key={j} className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-sm font-bold text-gray-300">
                                            <CheckCircle2 size={14} className="text-[#6d28d9]" />
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
