import { FileText, Download } from 'lucide-react';
import { useState } from 'react';

const notes = [
    { class: '12', topic: 'Electrostatics', size: '2.4 MB' },
    { class: '12', topic: 'Optics', size: '3.1 MB' },
    { class: '11', topic: 'Kinematics', size: '1.8 MB' },
    { class: '11', topic: 'Thermodynamics', size: '2.2 MB' },
    { class: '10', topic: 'Light & Reflection', size: '1.5 MB' },
    { class: '9', topic: 'Motion', size: '1.2 MB' },
];

export default function Notes() {
    const [selectedClass, setSelectedClass] = useState('All');

    const filteredNotes = selectedClass === 'All'
        ? notes
        : notes.filter(n => n.class === selectedClass);

    return (
        <section id="notes" className="py-24 bg-[#facc15] border-b-2 border-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <div className="inline-block bg-black text-white px-4 py-1 rounded-full font-bold text-sm mb-4">
                            FREE RESOURCES
                        </div>
                        <h2 className="text-5xl md:text-6xl font-black text-black uppercase">
                            Sir's Notes
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {['All', '12', '11', '10', '9'].map((cls) => (
                            <button
                                key={cls}
                                onClick={() => setSelectedClass(cls)}
                                className={`px-6 py-2 rounded-lg font-bold border-2 border-black transition-all ${selectedClass === cls
                                    ? 'bg-black text-white shadow-hard'
                                    : 'bg-white text-black hover:bg-gray-100'
                                    }`}
                            >
                                {cls === 'All' ? 'All Classes' : `Class ${cls}`}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredNotes.map((note, i) => (
                        <div key={i} className="group p-6 rounded-xl bg-white border-2 border-black shadow-hard hover:shadow-hard-lg hover:-translate-y-1 transition-all">
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 rounded-lg bg-secondary border-2 border-black text-black">
                                    <FileText size={24} strokeWidth={2.5} />
                                </div>
                                <span className="text-sm font-black text-black bg-primary px-3 py-1 rounded border-2 border-black">
                                    Class {note.class}
                                </span>
                            </div>
                            <h3 className="text-2xl font-black text-black mb-2">{note.topic}</h3>
                            <div className="flex items-center justify-between mt-6 pt-4 border-t-2 border-dashed border-gray-300">
                                <span className="text-sm font-bold text-gray-500">{note.size}</span>
                                <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-gray-800 transition-colors">
                                    Download <Download size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
