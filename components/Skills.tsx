import { Code2, Database, Terminal, Cpu, Layers, Box } from 'lucide-react';

const skillCategories = [
    {
        title: "Frontend Architecture",
        icon: Layers,
        color: "bg-[#facc15]",
        skills: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Framer Motion"]
    },
    {
        title: "Backend Engineering",
        icon: Terminal,
        color: "bg-[#6d28d9]",
        textColor: "text-white",
        skills: ["Node.js", "Express", "Socket.io", "Serverless Functions", "REST APIs"]
    },
    {
        title: "Data Infrastructure",
        icon: Database,
        color: "bg-[#3b82f6]",
        textColor: "text-white",
        skills: ["MongoDB", "PostgreSQL", "Redis", "Prisma ORM", "Supabase"]
    },
    {
        title: "AI & DevOps",
        icon: Cpu,
        color: "bg-[#ef4444]",
        textColor: "text-white",
        skills: ["OpenAI API", "LangChain", "Docker", "Vercel CI/CD", "Git"]
    }
];

export default function Skills() {
    return (
        <section id="skills" className="py-32 bg-[#f3f4f6] border-b-2 border-black relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
                    backgroundSize: '32px 32px'
                }}>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 bg-white border-2 border-black px-4 py-1 rounded-full shadow-[4px_4px_0px_#000] mb-6">
                        <Box size={16} className="text-[#6d28d9]" />
                        <span className="font-black text-black text-sm uppercase tracking-wide">Tech Stack</span>
                    </div>
                    <h2 className="text-6xl md:text-7xl font-black text-black uppercase tracking-tighter mb-6">
                        ENGINEERING <span className="text-[#6d28d9]">ARSENAL</span>
                    </h2>
                    <p className="text-xl font-bold text-gray-500 max-w-2xl mx-auto">
                        I don't just use tools; I select the right weapons for the battle.
                        A curated stack for building scalable, high-performance applications.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillCategories.map((cat, i) => (
                        <div key={i} className="bg-white rounded-2xl border-2 border-black shadow-[8px_8px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_#000] transition-all flex flex-col h-full">

                            {/* Header */}
                            <div className={`${cat.color} p-6 border-b-2 border-black flex items-center gap-4`}>
                                <div className="w-12 h-12 bg-white rounded-xl border-2 border-black flex items-center justify-center shadow-sm">
                                    <cat.icon size={24} className="text-black" />
                                </div>
                                <h3 className={`text-lg font-black uppercase leading-tight ${cat.textColor || 'text-black'}`}>
                                    {cat.title}
                                </h3>
                            </div>

                            {/* Skills List */}
                            <div className="p-6 flex-grow bg-white rounded-b-xl">
                                <div className="flex flex-wrap gap-2">
                                    {cat.skills.map((skill, j) => (
                                        <span key={j} className="px-3 py-1.5 bg-gray-50 border-2 border-gray-200 rounded-lg font-bold text-sm text-gray-700 hover:border-black hover:bg-black hover:text-white transition-colors cursor-default">
                                            {skill}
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
