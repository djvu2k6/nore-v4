"use client";

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { X } from 'lucide-react'; // Make sure lucide-react is installed

interface Project {
    name: string;
    tag: string;
    color: string;
    imgSrc: string;
    challenge: string;
    solution: string;
    impact: string;
}

const projectList: Project[] = [
    {
        name: "Accounting Software",
        tag: "Financial Management",
        color: "bg-noir text-parchment",
        imgSrc: "/project-1.png",
        challenge: "Processing thousands of daily transactions with zero margin for error.",
        solution: "Implemented an automated double-entry ledger system with real-time validation.",
        impact: "Reduced manual data entry errors by 95%."
    },
    {
        name: "Bus Fleet Management",
        tag: "Logistics Dashboard",
        color: "bg-burnt text-noir",
        imgSrc: "/project-2.jpeg",
        challenge: "Real-time tracking of 500+ buses with minimal latency.",
        solution: "Implemented WebSockets and Geo-fencing triggers for live updates.",
        impact: "Optimized route efficiency by 22%."
    },
    {

        name: "Grievance Management",
        tag: "Public Service Platform",
        color: "bg-tarantino text-noir",
        imgSrc: "/project-3.jpeg",
        challenge: "Managing and tracking thousands of citizen complaints across disconnected departments.",
        solution: "Developed a centralized digital portal with automated routing and status monitoring.",
        impact: "Reduced average resolution time from weeks to just 48 hours."
    }
];

const Projects = () => {
    const containerRef = useRef<HTMLElement>(null);
    const previewRef = useRef<HTMLDivElement>(null);
    const [activeProject, setActiveProject] = useState<number | null>(null);
    const [selectedProject, setSelectedProject] = useState<number | null>(null);

    useGSAP(() => {
        if (!previewRef.current || !containerRef.current || selectedProject !== null) return;

        const xSet = gsap.quickSetter(previewRef.current, "x", "px");
        const ySet = gsap.quickSetter(previewRef.current, "y", "px");

        const handleMouseMove = (e: MouseEvent) => {
            if (activeProject !== null) {
                xSet(e.clientX);
                ySet(e.clientY);
            }
        };

        containerRef.current.addEventListener('mousemove', handleMouseMove);
        return () => containerRef.current?.removeEventListener('mousemove', handleMouseMove);
    }, { scope: containerRef, dependencies: [activeProject, selectedProject] });

    const handleMouseEnter = (index: number) => {
        if (selectedProject !== null) return;
        setActiveProject(index);
        gsap.to(previewRef.current, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" });
    };

    const handleMouseLeaveSection = () => {
        setActiveProject(null);
        gsap.to(previewRef.current, { opacity: 0, scale: 0.8, duration: 0.3, ease: "power3.in" });
    };

    return (
        <section
            id="projects"
            ref={containerRef}
            className="py-32 bg-parchment relative overflow-hidden"
            onMouseLeave={handleMouseLeaveSection}
        >
            <div className="px-10 mb-16">
                <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-4 text-noir">Selected Works</h2>
            </div>

            <div className="flex flex-col border-t border-noir relative z-10">
                {projectList.map((p, i) => (
                    <div
                        key={i}
                        onClick={() => setSelectedProject(i)}
                        onMouseEnter={() => handleMouseEnter(i)}
                        className={`group py-20 px-10 border-b border-noir flex justify-between items-center transition-all duration-500 hover:pl-16 cursor-pointer ${p.color}`}
                    >
                        <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">{p.name}</h3>
                        <span className="text-sm font-bold uppercase tracking-widest hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">{p.tag}</span>
                    </div>
                ))}
            </div>

            {/* CASE STUDY OVERLAY PANEL */}
            <div className={`fixed inset-0 z-[100] bg-noir transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${selectedProject !== null ? 'translate-x-0' : 'translate-x-full'}`}>
                {selectedProject !== null && (
                    <div className="h-full flex flex-col md:flex-row p-6 md:p-12 gap-10">
                        <button
                            onClick={() => setSelectedProject(null)}
                            className="absolute top-10 right-10 text-parchment hover:rotate-90 transition-transform duration-300 z-[110]"
                        >
                            <X size={48} />
                        </button>

                        {/* Image Side */}
                        <div className="w-full md:w-1/2 h-56 min-h-[14rem] md:h-full relative overflow-hidden rounded-lg border-2 border-parchment/20">
                            <Image
                                unoptimized
                                src={projectList[selectedProject].imgSrc}
                                alt={projectList[selectedProject].name}
                                fill className="object-cover"
                            />
                        </div>

                        {/* Content Side */}
                        <div className="w-full md:w-1/2 flex flex-col justify-center text-parchment gap-8">
                            <div className="space-y-2">
                                <h4 className="text-tarantino uppercase font-black tracking-widest text-sm">{projectList[selectedProject].tag}</h4>
                                <h3 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic">{projectList[selectedProject].name}</h3>
                            </div>

                            <div className="grid grid-cols-1 gap-8 max-w-lg">
                                <div>
                                    <h5 className="text-xs font-black uppercase tracking-[0.3em] opacity-40 mb-2">The Challenge</h5>
                                    <p className="text-xl font-medium leading-relaxed">{projectList[selectedProject].challenge}</p>
                                </div>
                                <div>
                                    <h5 className="text-xs font-black uppercase tracking-[0.3em] opacity-40 mb-2">The Solution</h5>
                                    <p className="text-xl font-medium leading-relaxed">{projectList[selectedProject].solution}</p>
                                </div>
                                <div className="p-6 bg-parchment text-noir rounded-sm">
                                    <h5 className="text-[10px] font-black uppercase tracking-[0.3em] mb-2">Key Result</h5>
                                    <p className="text-2xl font-black tracking-tighter uppercase">{projectList[selectedProject].impact}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* FLOATING HOVER PREVIEW (Desktop only — touch devices have no hover state) */}
            <div
                ref={previewRef}
                className={`fixed top-0 left-0 w-[300px] h-[200px] md:w-[450px] md:h-[300px] pointer-events-none z-50 opacity-0 scale-90 overflow-hidden rounded-sm shadow-2xl border-4 border-noir shadow-noir/40 will-change-transform hidden md:block ${selectedProject !== null ? 'invisible' : 'visible'}`}
                style={{ transform: 'translate(-50%, -50%)' }}
            >
                {projectList.map((p, i) => (
                    <div key={i} className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${activeProject === i ? 'opacity-100' : 'opacity-0'}`}>
                        <Image unoptimized src={p.imgSrc} alt={p.name} fill className="object-cover" />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;