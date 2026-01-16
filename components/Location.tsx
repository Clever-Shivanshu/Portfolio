import { MapPin, Navigation, ExternalLink } from 'lucide-react';

export default function Location() {
    const mapUrl = "https://maps.google.com/maps?q=28.728552,77.338794&z=15&output=embed";
    const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=28.728552,77.338794";

    return (
        <section className="py-24 bg-[#60a5fa] border-b-2 border-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <div className="text-left">
                        <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full border-2 border-black shadow-hard mb-6">
                            <MapPin size={20} />
                            <span className="font-bold uppercase">Offline Center</span>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-black text-black uppercase leading-[0.9] mb-6 tracking-tighter">
                            LEARN <br />
                            <span className="text-white text-stroke-2">OFFLINE</span> <br />
                            WITH SIR.
                        </h2>

                        <p className="text-xl font-bold text-black mb-8 max-w-md">
                            Experience the energy of a real classroom. Personal attention, instant doubts, and a competitive environment.
                        </p>

                        <div className="bg-white p-6 rounded-2xl border-2 border-black shadow-hard max-w-md mb-8">
                            <h4 className="font-black text-xl uppercase mb-2">Address</h4>
                            <p className="font-bold text-gray-600">
                                123, Knowledge Park, Near City Center<br />
                                New Delhi, India
                            </p>
                        </div>

                        <a
                            href={directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 rounded-xl font-black text-xl hover:-translate-y-1 hover:shadow-hard transition-all border-2 border-black"
                        >
                            <Navigation size={24} /> Get Directions
                        </a>
                    </div>

                    {/* Map Card */}
                    <div className="relative">
                        <div className="bg-white p-4 rounded-3xl border-2 border-black shadow-hard-lg rotate-2 hover:rotate-0 transition-all duration-500">
                            <div className="aspect-square rounded-2xl border-2 border-black overflow-hidden relative bg-gray-100">
                                <iframe
                                    src={mapUrl}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="grayscale hover:grayscale-0 transition-all duration-500"
                                />

                                {/* Overlay Button */}
                                <a
                                    href={directionsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="absolute bottom-4 right-4 bg-[#facc15] p-3 rounded-xl border-2 border-black shadow-sm hover:scale-110 transition-transform z-10"
                                >
                                    <ExternalLink size={24} className="text-black" />
                                </a>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-6 -right-6 bg-[#fb923c] w-24 h-24 rounded-full border-2 border-black shadow-hard z-[-1]" />
                        <div className="absolute -bottom-6 -left-6 bg-[#a78bfa] w-full h-full rounded-3xl border-2 border-black shadow-hard z-[-2] rotate-[-2deg]" />
                    </div>

                </div>
            </div>
        </section>
    );
}
