import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, FileText, Briefcase, Award } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div className={cn("bg-white rounded-2xl shadow-sm border border-gray-100 p-6", className)}>
        {children}
    </div>
);

export const Badge = ({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'success' | 'warning' }) => {
    const variants = {
        default: "bg-gray-100 text-gray-800",
        success: "bg-green-100 text-green-800",
        warning: "bg-yellow-100 text-yellow-800",
    };
    return (
        <span className={cn("px-3 py-1 rounded-full text-sm font-medium", variants[variant])}>
            {children}
        </span>
    );
};

export const ScoreRing = ({ score }: { score: number }) => {
    const circumference = 2 * Math.PI * 40;
    const offset = circumference - (score / 100) * circumference;

    let color = "text-red-500";
    if (score >= 50) color = "text-yellow-500";
    if (score >= 80) color = "text-green-500";

    return (
        <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
                <circle
                    className="text-gray-200"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="40"
                    cx="64"
                    cy="64"
                />
                <circle
                    className={cn("transition-all duration-1000 ease-out", color)}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="40"
                    cx="64"
                    cy="64"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-bold">{score}</span>
                <span className="text-xs text-gray-500">MATCH</span>
            </div>
        </div>
    );
};
