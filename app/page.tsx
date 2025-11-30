"use client";

import React, { useState } from 'react';
import { Upload, FileText, ArrowRight, Check, AlertTriangle, Loader2, Copy, MessageSquare, Zap } from 'lucide-react';
import { Card, Badge, ScoreRing, cn } from '@/components/ui';
import { motion, AnimatePresence } from 'framer-motion';

interface AnalysisResult {
    match_score: number;
    parsed_sections: Record<string, string>;
    jd_skills: string[];
    resume_skills: string[];
    missing_skills: string[];
    recommendations: string[];
    rewritten_summary: string;
    rewritten_experience: string;
    career_advice: string;
    download_url: string;
}

export default function Home() {
    const [file, setFile] = useState<File | null>(null);
    const [jd, setJd] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);

    const handleAnalyze = async () => {
        if (!file || !jd) return;

        setIsAnalyzing(true);
        const formData = new FormData();
        formData.append("file", file);
        formData.append("job_description", jd);

        try {
            const res = await fetch("http://localhost:8000/analyze_resume", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) {
                throw new Error(`Server error: ${res.status}`);
            }

            const data = await res.json();
            setResult(data);
        } catch (error) {
            console.error("Error analyzing:", error);
            alert("Failed to analyze resume. Ensure backend is running.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-gray-900 selection:text-white">
            {/* Sticky Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white shadow-sm">
                            <Zap size={20} fill="currentColor" />
                        </div>
                        <span className="font-semibold text-lg tracking-tight text-gray-900">Propel</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                        <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">How it Works</a>
                        <a href="#features" className="hover:text-emerald-600 transition-colors">Features</a>
                        <a href="#tool" className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors">Get Started</a>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6 text-center lg:text-left">
                        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
                            Land Your Dream Job with a <span className="text-emerald-600">Tailored Resume.</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            Optimize your resume for any job description in seconds. Professional, accurate, and effective.
                        </p>
                        <div className="pt-4 flex justify-center lg:justify-start">
                            <a
                                href="#tool"
                                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white rounded-full font-medium text-lg shadow-lg shadow-emerald-200 hover:shadow-xl hover:bg-emerald-700 hover:-translate-y-1 transition-all"
                            >
                                Tailor My Resume <ArrowRight className="ml-2 w-5 h-5" />
                            </a>
                        </div>
                    </div>
                    {/* Hero Image */}
                    <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl blur opacity-20"></div>
                        <div className="relative rounded-2xl shadow-2xl border border-gray-100 w-full overflow-hidden transform hover:scale-[1.02] transition-transform duration-500">
                            <img
                                src="/images/img.jpg"
                                alt="Resume Tailor Hero"
                                className="w-full object-cover"
                            />
                            {/* Linear Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-gray-900/40 via-gray-900/10 to-transparent pointer-events-none"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="py-20 bg-gray-50 border-y border-gray-100">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight mb-4">How It Works</h2>
                        <p className="text-gray-600">Three simple steps to a perfect application.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 bg-emerald-50 rounded-2xl shadow-sm border border-emerald-100 flex items-center justify-center mx-auto text-emerald-600">
                                <Upload size={32} />
                            </div>
                            <h3 className="font-semibold text-lg">1. Upload Resume</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">Upload your existing PDF resume. We extract your experience and skills automatically.</p>
                        </div>
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 bg-emerald-50 rounded-2xl shadow-sm border border-emerald-100 flex items-center justify-center mx-auto text-emerald-600">
                                <FileText size={32} />
                            </div>
                            <h3 className="font-semibold text-lg">2. Paste Job Description</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">Copy the job description you're applying for. We analyze the key requirements.</p>
                        </div>
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 bg-emerald-50 rounded-2xl shadow-sm border border-emerald-100 flex items-center justify-center mx-auto text-emerald-600">
                                <Check size={32} />
                            </div>
                            <h3 className="font-semibold text-lg">3. Get Tailored Results</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">Receive a rewritten summary, optimized bullet points, and strategic advice.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tool Section */}
            <section id="tool" className="py-20 px-6">
                <div className="max-w-6xl mx-auto space-y-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold tracking-tight">Start Tailoring</h2>
                    </div>

                    {/* Input Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* Resume Upload */}
                        <Card className="h-full flex flex-col gap-4 transition-all hover:shadow-lg border-gray-200 bg-white">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                                    <FileText size={20} />
                                </div>
                                <h2 className="font-semibold text-lg">Upload Resume</h2>
                            </div>

                            <div className="flex-1 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                                {file ? (
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                                            <Check size={24} />
                                        </div>
                                        <p className="font-medium text-gray-900">{file.name}</p>
                                        <p className="text-sm text-gray-500">{(file.size / 1024).toFixed(0)} KB</p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="w-12 h-12 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mb-3">
                                            <Upload size={24} />
                                        </div>
                                        <p className="font-medium text-gray-900">Click to upload PDF</p>
                                        <p className="text-sm text-gray-500">or drag and drop</p>
                                    </>
                                )}
                            </div>
                        </Card>

                        {/* JD Input */}
                        <Card className="h-full flex flex-col gap-4 transition-all hover:shadow-lg border-gray-200 bg-white">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                                    <FileText size={20} />
                                </div>
                                <h2 className="font-semibold text-lg">Job Description</h2>
                            </div>
                            <textarea
                                className="flex-1 w-full p-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-black/5 resize-none text-sm leading-relaxed"
                                placeholder="Paste the job description here..."
                                value={jd}
                                onChange={(e) => setJd(e.target.value)}
                            />
                        </Card>
                    </div>

                    {/* Action Button */}
                    <div className="flex justify-center">
                        <button
                            onClick={handleAnalyze}
                            disabled={!file || !jd || isAnalyzing}
                            className="group relative px-8 py-4 bg-emerald-600 text-white rounded-lg font-medium text-base shadow-lg shadow-emerald-200 hover:shadow-xl hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:hover:bg-emerald-600 disabled:cursor-not-allowed"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {isAnalyzing ? (
                                    <>
                                        <Loader2 className="animate-spin" /> Analyzing...
                                    </>
                                ) : (
                                    <>
                                        Analyze Match <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </span>
                        </button>
                    </div>

                    {/* Results Section */}
                    <AnimatePresence>
                        {result && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-8"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                                    {/* Score Card */}
                                    <Card className="flex flex-col items-center justify-center gap-4 bg-gray-50 border-gray-200">
                                        <h3 className="font-medium text-gray-500 uppercase tracking-wider text-xs">ATS Match Score</h3>
                                        <ScoreRing score={result.match_score} />
                                        <div className="text-center px-4">
                                            <p className="text-sm text-gray-500">
                                                {result.match_score > 70 ? "Great match! Your resume is well-aligned." : "Low match. Consider adding more keywords."}
                                            </p>
                                        </div>
                                    </Card>

                                    {/* Missing Skills */}
                                    <Card className="md:col-span-2 border-gray-200 bg-white">
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="font-semibold text-lg flex items-center gap-2">
                                                <AlertTriangle size={18} className="text-amber-500" />
                                                Missing Keywords
                                            </h3>
                                            <Badge variant="warning">Missing: {result.missing_skills?.length || 0}</Badge>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {result.missing_skills?.length > 0 ? (
                                                result.missing_skills.map((skill) => (
                                                    <span key={skill} className="px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm font-medium border border-red-100">
                                                        {skill}
                                                    </span>
                                                ))
                                            ) : (
                                                <p className="text-gray-500 italic">No major skills missing!</p>
                                            )}
                                        </div>

                                        <div className="mt-6 pt-6 border-t border-gray-100">
                                            <h4 className="text-sm font-medium text-gray-900 mb-3">Your Skills (Found in Resume)</h4>
                                            <div className="flex flex-wrap gap-2 opacity-60">
                                                {result.resume_skills?.slice(0, 15).map(skill => (
                                                    <span key={skill} className="px-2 py-1 bg-green-50 text-green-700 border border-green-100 rounded text-xs">{skill}</span>
                                                ))}
                                                {result.resume_skills?.length > 15 && <span className="text-xs py-1">+ {result.resume_skills.length - 15} more</span>}
                                            </div>
                                        </div>
                                    </Card>
                                </div>

                                {/* Recommendations & Rewrites */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <Card className="border-gray-200 bg-white">
                                        <h3 className="font-semibold text-lg mb-4 text-gray-900">Tailored Summary</h3>
                                        <div className="bg-gray-50 p-4 rounded-lg text-sm leading-relaxed text-gray-800 whitespace-pre-wrap border border-gray-200">
                                            {result.rewritten_summary}
                                        </div>
                                        <button className="mt-4 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                                            <Copy size={16} /> Copy to clipboard
                                        </button>
                                    </Card>

                                    <Card className="border-gray-200 bg-white">
                                        <h3 className="font-semibold text-lg mb-4 text-gray-900">Tailored Experience</h3>
                                        <div className="bg-gray-50 p-4 rounded-lg text-sm leading-relaxed text-gray-800 whitespace-pre-wrap border border-gray-200">
                                            {result.rewritten_experience}
                                        </div>
                                    </Card>
                                </div>

                                {/* Career Coach Advice - Moved to Bottom */}
                                <Card className="bg-emerald-50 border-emerald-100">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-2 bg-emerald-600 text-white rounded-lg">
                                            <MessageSquare size={20} />
                                        </div>
                                        <h3 className="font-semibold text-lg text-gray-900">Career Coach Feedback</h3>
                                    </div>
                                    <div className="text-sm leading-relaxed text-gray-800 whitespace-pre-wrap">
                                        {result.career_advice}
                                    </div>
                                </Card>

                                {/* Download Action */}
                                <div className="flex justify-center pt-8">
                                    <a
                                        href={result.download_url}
                                        className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:border-emerald-300 hover:text-emerald-600 transition-colors shadow-sm"
                                    >
                                        <FileText size={18} /> Download Tailored Resume (PDF)
                                    </a>
                                </div>

                            </motion.div>
                        )}
                    </AnimatePresence>

                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 bg-gray-50 border-t border-gray-100">
                <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-emerald-600 rounded-md flex items-center justify-center text-white shadow-sm">
                            <Zap size={14} fill="currentColor" />
                        </div>
                        <span className="font-semibold text-sm tracking-tight text-gray-900">Propel</span>
                    </div>
                    <p className="text-sm text-gray-500">© 2025 Propel. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
