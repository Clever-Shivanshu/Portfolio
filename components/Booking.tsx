export default function Booking() {
    return (
        <section id="book" className="py-24 bg-[#a78bfa] border-b-2 border-black">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white p-8 md:p-12 rounded-3xl border-2 border-black shadow-hard-lg">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-black text-black mb-4 uppercase">
                            Book Your Class
                        </h2>
                        <p className="text-xl font-medium text-gray-600">
                            Fill the form. Join the squad. Master Physics.
                        </p>
                    </div>

                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-lg font-bold text-black">Student Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-gray-50 border-2 border-black rounded-xl px-4 py-4 text-black font-medium focus:outline-none focus:shadow-hard transition-all"
                                    placeholder="Enter name"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-lg font-bold text-black">Phone Number</label>
                                <input
                                    type="tel"
                                    className="w-full bg-gray-50 border-2 border-black rounded-xl px-4 py-4 text-black font-medium focus:outline-none focus:shadow-hard transition-all"
                                    placeholder="Enter phone"
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-lg font-bold text-black">Class</label>
                                <select className="w-full bg-gray-50 border-2 border-black rounded-xl px-4 py-4 text-black font-medium focus:outline-none focus:shadow-hard transition-all appearance-none">
                                    <option>Class 9</option>
                                    <option>Class 10</option>
                                    <option>Class 11</option>
                                    <option>Class 12</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-lg font-bold text-black">Interested In</label>
                                <select className="w-full bg-gray-50 border-2 border-black rounded-xl px-4 py-4 text-black font-medium focus:outline-none focus:shadow-hard transition-all appearance-none">
                                    <option>Free Demo Class</option>
                                    <option>Regular Batch</option>
                                    <option>Crash Course</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-black text-white text-xl font-black py-5 rounded-xl hover:bg-gray-900 transition-all hover:-translate-y-1 hover:shadow-hard border-2 border-black mt-4"
                        >
                            CONFIRM BOOKING
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
