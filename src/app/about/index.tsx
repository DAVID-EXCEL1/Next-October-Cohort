// ...existing code...
import React from "react"

const About = () => {
    return (
        <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-16">
            <section className="container mx-auto px-6 lg:px-8">
                <div className="bg-white/60 backdrop-blur-sm border border-gray-100 rounded-2xl shadow-lg p-8 lg:p-12">
                    <div className="flex flex-col lg:flex-row items-center gap-8">
                        <div className="flex-shrink-0">
                            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 p-0.5">
                                <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-3xl font-semibold text-indigo-600">
                                    JD
                                </div>
                            </div>
                        </div>

                        <div className="flex-1">
                            <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
                                About Me
                            </h1>
                            <p className="mt-3 text-gray-600 max-w-2xl">
                                I build thoughtful, accessible web experiences focused on usability
                                and performance. I enjoy turning complex problems into elegant,
                                maintainable solutions — and learning something new every day.
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <span className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-sm font-medium">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                                    </svg>
                                    Frontend
                                </span>
                                <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6" />
                                    </svg>
                                    React / Next.js
                                </span>
                                <span className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-full text-sm font-medium">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6l4 2" />
                                    </svg>
                                    Performance
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-5 bg-gray-50 rounded-lg border border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-600">Experience</h3>
                            <p className="mt-2 text-2xl font-bold text-gray-900">4+ Years</p>
                            <p className="mt-1 text-sm text-gray-500">Building web apps & components</p>
                        </div>

                        <div className="p-5 bg-gray-50 rounded-lg border border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-600">Projects</h3>
                            <p className="mt-2 text-2xl font-bold text-gray-900">20+</p>
                            <p className="mt-1 text-sm text-gray-500">Delivered across startups & teams</p>
                        </div>

                        <div className="p-5 bg-gray-50 rounded-lg border border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-600">Focus</h3>
                            <p className="mt-2 text-2xl font-bold text-gray-900">Accessibility</p>
                            <p className="mt-1 text-sm text-gray-500">Inclusive, usable interfaces</p>
                        </div>
                    </div>

                    <div className="mt-8">
                        <h4 className="text-lg font-semibold text-gray-800">Skills</h4>
                        <div className="mt-4 space-y-4 max-w-xl">
                            <div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>React / Next.js</span>
                                    <span>90%</span>
                                </div>
                                <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: "90%" }} />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>CSS / Tailwind</span>
                                    <span>85%</span>
                                </div>
                                <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500 rounded-full" style={{ width: "85%" }} />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Performance & UX</span>
                                    <span>80%</span>
                                </div>
                                <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="h-full bg-yellow-400 rounded-full" style={{ width: "80%" }} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex items-center gap-4">
                        <a
                            href="/contact"
                            className="inline-flex items-center px-5 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
                        >
                            Contact Me
                        </a>
                        <a
                            href="/projects"
                            className="text-sm text-gray-600 hover:underline"
                        >
                            See my work
                        </a>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default About
// ...existing code...