"use client";

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Define the interface for our project data
interface Project {
    name: string;
    tag: string;
    color: string;
    imgSrc: string;
}

const projectList: Project[] = [
    {
        name: "Student Management",
        tag: "Education Portal",
        color: "bg-noir text-parchment",
        imgSrc: "/project-1.jpg"
    },
    {
        name: "Bus Fleet Management",
        tag: "Logistics Dashboard",
        color: "bg-burnt text-noir",
        imgSrc: "/project-2.jpg"
    },
    {
        name: "AI Legal Assistant",
        tag: "Intelligence SaaS",
        color: "bg-tarantino text-noir",
        imgSrc: "/project-3.jpg"
    }
];

const Projects = () => {
    const containerRef = useRef<HTMLElement>(null);
    const previewRef = useRef<HTMLDivElement>(null);
    const [activeProject, setActiveProject] = useState<number | null>(null);

    useGSAP(() => {
        if (!previewRef.current || !containerRef.current) return;

        // High-performance tracking using quickSetter
        const xSet = gsap.quickSetter(previewRef.current, "x", "px");
        const ySet = gsap.quickSetter(previewRef.current, "y", "px");

        const handleMouseMove = (e: MouseEvent) => {
            if (activeProject !== null) {
                // Adjusting for potential scroll position
                xSet(e.clientX);
                ySet(e.clientY);
            }
        };

        containerRef.current.addEventListener('mousemove', handleMouseMove);

        return () => {
            containerRef.current?.removeEventListener('mousemove', handleMouseMove);
        };

    }, { scope: containerRef, dependencies: [activeProject] });

    const handleMouseEnter = (index: number) => {
        setActiveProject(index);
        gsap.to(previewRef.current, {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: "power3.out",
            overwrite: 'auto'
        });
    };

    const handleMouseLeaveSection = () => {
        setActiveProject(null);
        gsap.to(previewRef.current, {
            opacity: 0,
            scale: 0.8,
            duration: 0.3,
            ease: "power3.in",
            overwrite: 'auto'
        });
    };

    return (
        <section
            id="projects"
            ref={containerRef}
            className="py-32 bg-parchment relative overflow-hidden"
            onMouseLeave={handleMouseLeaveSection}
        >
            <div className="px-10 mb-16">
                <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-4 text-noir">
                    Selected Works
                </h2>
            </div>

            <div className="flex flex-col border-t border-noir relative z-10">
                {projectList.map((p, i) => (
                    <div
                        key={i}
                        onMouseEnter={() => handleMouseEnter(i)}
                        className={`group py-20 px-10 border-b border-noir flex justify-between items-center transition-all duration-500 hover:pl-16 cursor-pointer ${p.color}`}
                    >
                        <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none relative z-10 pointer-events-none">
                            {p.name}
                        </h3>
                        <span className="text-sm font-bold uppercase tracking-widest hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-500 relative z-10 pointer-events-none">
                            {p.tag}
                        </span>
                    </div>
                ))}
            </div>

            {/* PREVIEW CONTAINER: Enhanced with Border and Shadow */}
            <div
                ref={previewRef}
                className="fixed top-0 left-0 w-[300px] h-[200px] md:w-[450px] md:h-[300px] pointer-events-none z-50 opacity-0 scale-90 overflow-hidden rounded-sm shadow-2xl border-4 border-noir shadow-noir/40 will-change-transform"
                style={{ transform: 'translate(-50%, -50%)' }}
            >
                {projectList.map((p, i) => (
                    <div
                        key={i}
                        className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${activeProject === i ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <Image
                            src={p.imgSrc}
                            alt={p.name}
                            fill
                            className="object-cover"
                            priority={i === 0}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;