import { MessageCircle } from 'lucide-react';

export default function WhatsApp() {
    return (
        <a
            href="https://wa.me/YOUR_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-green-500 text-white px-6 py-4 rounded-xl border-2 border-black shadow-hard hover:shadow-hard-lg transition-all hover:-translate-y-1 group"
        >
            <span className="font-black text-lg hidden md:block uppercase tracking-wide">
                Chat with Sir
            </span>
            <MessageCircle size={28} fill="white" stroke="black" strokeWidth={2} />
        </a>
    );
}
