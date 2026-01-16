import { Linkedin, Mail, Github, Twitter, ArrowRight } from 'lucide-react';

export default function Footer() {
    return (
        <footer id="contact" className="bg-black text-white border-t-2 border-black relative overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">

                <div className="grid lg:grid-cols-2 gap-16 mb-20">

                    {/* Left: Call to Action */}
                    <div>
                        <div className="inline-flex items-center gap-2 bg-[#6d28d9] text-white px-4 py-1 rounded-full border border-white/20 mb-8">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            <span className="font-bold text-xs uppercase tracking-wide">Available for new projects</span>
                        </div>

                        <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
                            READY TO <br />
                            <span className="text-transparent text-stroke-1-white hover:text-white transition-colors duration-500">BUILD?</span>
                        </h2>

                        <p className="text-xl text-gray-400 font-medium max-w-md leading-relaxed mb-10">
                            From concept to deployment, I help startups and businesses launch high-quality software.
                        </p>

                        <a
                            href="mailto:shivanshulovescoding@gmail.com"
                            className="inline-flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-black text-xl hover:bg-[#6d28d9] hover:text-white transition-all duration-300 group"
                        >
                            Start a Project <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>

                    {/* Right: Links & Info */}
                    <div className="flex flex-col justify-between items-start lg:items-end">

                        <div className="grid grid-cols-2 gap-12 text-left lg:text-right mb-12">
                            <div>
                                <h3 className="font-black text-gray-500 uppercase tracking-widest text-sm mb-6">Socials</h3>
                                <ul className="space-y-4">
                                    <li>
                                        <a href="https://github.com/Clever-Shivanshu" target="_blank" className="font-bold text-xl hover:text-[#6d28d9] transition-colors flex items-center gap-2 lg:justify-end">
                                            <Github size={20} /> Github
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://x.com/ShivanshuCodes" target="_blank" className="font-bold text-xl hover:text-[#6d28d9] transition-colors flex items-center gap-2 lg:justify-end">
                                            <Twitter size={20} /> Twitter
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://www.linkedin.com/in/shivanshucodes" target="_blank" className="font-bold text-xl hover:text-[#6d28d9] transition-colors flex items-center gap-2 lg:justify-end">
                                            <Linkedin size={20} /> LinkedIn
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-black text-gray-500 uppercase tracking-widest text-sm mb-6">Contact</h3>
                                <ul className="space-y-4">
                                    <li>
                                        <a href="mailto:shivanshulovescoding@gmail.com" className="font-bold text-xl hover:text-[#6d28d9] transition-colors">
                                            Email Me
                                        </a>
                                    </li>
                                    <li>
                                        <span className="font-bold text-xl text-gray-600 cursor-default">
                                            Schedule Call
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="p-6 bg-[#1a1a1a] rounded-2xl border border-white/10 max-w-sm w-full">
                            <p className="text-gray-400 text-sm font-mono mb-2">// CURRENT STATUS</p>
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="font-bold text-white">Accepting Freelance Work</span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 font-bold text-sm">
                    <p>© {new Date().getFullYear()} Shivanshu Bhashkar. All rights reserved.</p>
                    <p className="font-mono">v3.0.0 // SYSTEM ONLINE</p>
                </div>

            </div>
        </footer>
    );
}
