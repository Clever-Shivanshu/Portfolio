import { ExternalLink, Github, Lock, Layout, Globe, ArrowUpRight } from 'lucide-react';

const projects = [
    
 [
    {
        title: "Diksam",
        subtitle: "B2B E-commerce & Corporate Gifting Platform",
        desc: "A full-stack, enterprise-grade e-commerce platform built for bulk orders. Features a custom real-time support chat pipeline, passwordless OTP authentication, and a comprehensive admin management portal.",
        tech: ["Next.js", "Fastify", "MongoDB", "Socket.io", "SCSS"],
        color: "bg-[#aa393b]",
        link: "https://www.diksam.com/",
        image: "/diksam.png",
        status: "Enterprise Client"
    },
    {
        title: "Kavyaras",
        subtitle: "Digital Poetry & Literature Platform",
        desc: "A beautifully crafted digital space dedicated to poetry and literature. Designed with a focus on pristine typography, immersive reading experiences, and a distraction-free layout to let the written word shine.",
        tech: ["Next.js", "Tailwind CSS", "React", "Responsive Design"],
        color: "bg-[#0f172a]",
        link: "https://www.kavyaras.in/",
        image: "/kavyaras.png",
        status: "Passion Project"
    },
    {
        title: "Nitish Sir",
        subtitle: "EdTech Platform for IIT-JEE Physics",
        desc: "A high-converting educational platform built for a real physics educator, focused on student onboarding, trust-building, and conversion-driven design.",
        tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Responsive Design"],
        color: "bg-[#facc15]",
        link: "https://www.nitishsir.in/",
        image: "/nitish.png",
        status: "EdTech Client"
    },
    {
        title: "KC Sir Business",
        subtitle: "Business Studies Learning Platform",
        desc: "A feature-rich educational platform built for a business studies educator, focused on student engagement, structured learning delivery, and scalable course presentation.",
        tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Responsive Design"],
        color: "bg-[#f59e0b]",
        link: "https://www.kcsirbusiness.in/",
        image: "/kcsir.png",
        status: "EdTech Client"
    },
    {
        title: "Rajni",
        subtitle: "Financial Advisor & Wealth Management Platform",
        desc: "A modern finance-focused client website designed to establish authority, improve lead generation, and simplify investment consultation workflows.",
        tech: ["Next.js", "Tailwind CSS", "TypeScript", "Modern UI/UX"],
        color: "bg-[#14532d]",
        link: "https://www.rajniravi.in/",
        image: "/rajni.png",
        status: "FinTech Client"
    },
    {
        title: "Create Buzz Agency",
        subtitle: "The All-in-One Creative Agency",
        desc: "A high-performance agency website built with a strong focus on brand authority and SEO while maintaining lightning-fast performance.",
        tech: ["Next.js (App Router)", "Tailwind CSS", "TypeScript", "Framer Motion"],
        color: "bg-[#0f172a]",
        link: "https://createbuzz.in/",
        image: "/cb.png",
        status: "Agency Production"
    }
]

    // {
    //     title: "Traceless Chat",
    //     subtitle: "E2E Encrypted Messaging",
    //     desc: "A privacy-first chat application featuring military-grade encryption and disappearing messages. Built for absolute anonymity.",
    //     tech: ["Next.js (Pages Router)","ShadCn","WebRTC", "Web Crypto API"],
    //     color: "bg-[#facc15]",
    //     link: "http://tracelesschat.online/",
    //     image: "/tc.png",
    //     status: "Live System"
    // },
    {
        title: "Adhyanam",
        subtitle: "An EdTech Platform",
        desc: "A comprehensive Learning Management System designed to bridge the gap between students and quality education.",
        tech: ["Vite", "MongoDB", "Fastify", "Node.js"],
        color: "bg-[#ef4444]",
        link: "https://adhyanam.vercel.app/",
        image: "/adh.png",
        status: "Out Of Service"
    },
        {
        title: "Growth.co",
        subtitle: "Modern Business Growth Platform",
        desc: "A modern frontend-focused business platform UI built with attention to responsiveness, animations, and clean user experience design.",
        tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
        color: "bg-[#22c55e]",
        link: "https://growth-co.vercel.app/",
        image: "/growth.png",
        status: "Frontend UI Project"
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-32 bg-white border-b-2 border-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 bg-[#6d28d9] text-white px-4 py-1 rounded-full border-2 border-black shadow-[4px_4px_0px_#000] mb-6">
                            <span className="font-black uppercase tracking-wide text-sm">Portfolio</span>
                        </div>
                        <h2 className="text-3xl md:text-7xl font-black text-black uppercase tracking-tighter leading-none">
                            FEATURED <br />
                            <span className="text-transparent text-stroke-2">DEPLOYMENTS</span>
                        </h2>
                    </div>
                    <div className="hidden md:block">
                        <p className="text-right font-bold text-gray-500 max-w-xs">
                            Selected works that demonstrate full-stack capability and architectural thinking.
                        </p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">
                    {projects.map((p, i) => (
                        <div key={i} className="group relative">
                            {/* Card Shadow */}
                            <div className="absolute inset-0 bg-black rounded-3xl translate-x-3 translate-y-3" />

                            {/* Main Card */}
                            <div className="relative bg-white rounded-3xl border-2 border-black overflow-hidden hover:-translate-y-1 hover:-translate-x-1 transition-transform duration-200 h-full flex flex-col">

                                {/* Image / Preview */}
                                <div className="aspect-[4/3] bg-gray-100 border-b-2 border-black relative overflow-hidden group-hover:bg-gray-200 transition-colors">
                                    <div className="absolute top-4 right-4 z-10">
                                        <span className="bg-black text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20 flex items-center gap-2">
                                            <span className={`w-2 h-2 rounded-full ${p.status === 'Maintenance Mode' ? 'bg-red-500' : 'bg-green-500'} animate-pulse`}></span>
                                            {p.status}
                                        </span>
                                    </div>
                                    {p.image ? (
                                        <img src={p.image} alt={p.title} className="w-full h-full object-cover grayscale-0 group-hover:grayscale-100 transition-all duration-500" onError={(e) => e.currentTarget.style.display = 'none'} />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Layout size={48} className="text-gray-300" />
                                        </div>
                                    )}

                                    {/* Hover Overlay */}
                                    <a
                                        href={p.link}
                                        target="_blank"
                                        className="absolute inset-0 bg-[#6d28d9]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    >
                                        <div className="bg-white text-black px-6 py-3 rounded-xl font-black border-2 border-black shadow-[4px_4px_0px_#000] flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                            View System <ArrowUpRight size={18} />
                                        </div>
                                    </a>
                                </div>

                                {/* Content */}
                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="mb-4">
                                        <h3 className="text-3xl font-black uppercase leading-none mb-2">{p.title}</h3>
                                        <p className="text-sm font-bold text-[#6d28d9] uppercase tracking-wide mb-4">{p.subtitle}</p>
                                        <p className="font-medium text-gray-600 leading-relaxed text-sm">
                                            {p.desc}
                                        </p>
                                    </div>

                                    <div className="mt-auto pt-6 border-t-2 border-gray-100">
                                        <div className="flex flex-wrap gap-2">
                                            {p.tech.map((t, j) => (
                                                <span key={j} className="text-xs font-bold bg-gray-100 px-2 py-1 rounded border border-gray-200 text-gray-600">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
