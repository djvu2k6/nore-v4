"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Hero = () => {
    const container = useRef<HTMLElement>(null);
    const subtextRef = useRef<HTMLDivElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);
    const magneticButton = useRef<HTMLButtonElement>(null);

    useGSAP(() => {
        if (!container.current) return;

        const lines = container.current.querySelectorAll('.line-span');
        const lineWrappers = container.current.querySelectorAll('.line-wrapper');
        const tl = gsap.timeline({ delay: 0.5 });

        // --- 1. ENTRANCE ANIMATION ---
        tl.fromTo(lines,
            { y: "110%", skewY: 7, opacity: 0 },
            {
                y: 0,
                skewY: 0,
                opacity: 1,
                duration: 1.5,
                stagger: 0.15,
                ease: "power4.out",
                onComplete: () => {
                    gsap.set(lineWrappers, { overflow: "visible" });
                }
            }
        );

        tl.fromTo(subtextRef.current,
            { opacity: 0, y: 20 },
            { opacity: 0.8, y: 0, duration: 1 }, "-=1"
        );

        tl.fromTo(buttonsRef.current?.children || [],
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)" }, "-=0.8"
        );

        // --- 2. DYNAMIC DEEP PARALLAX ---
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const isMobile = window.innerWidth < 768;
            if (isMobile) return; // Disable deep parallax on mobile for better UX

            // Calculate mouse position relative to center (-0.5 to 0.5)
            const xPercent = (clientX / window.innerWidth - 0.5);
            const yPercent = (clientY / window.innerHeight - 0.5);

            // Target each line separately to give them different "depth"
            lines.forEach((line, index) => {
                // Higher index = further back = moves MORE (parallax)
                // We use (index + 1) as a multiplier
                const depth = (index + 1) * 15;

                gsap.to(line, {
                    x: xPercent * depth,
                    y: yPercent * (depth / 2),
                    rotateY: xPercent * 10, // Subtle 3D tilt
                    rotateX: -yPercent * 10,
                    duration: 1.2,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            });

            // Parallax for the background glow (moves in opposite direction)
            gsap.to(".bg-glow", {
                x: -xPercent * 50,
                y: -yPercent * 50,
                duration: 1.5,
                ease: "power2.out"
            });
        };

        // 3. MAGNETIC BUTTON
        const handleMagnetic = (e: MouseEvent) => {
            if (window.innerWidth < 1024) return;
            const btn = magneticButton.current;
            if (!btn) return;

            const rect = btn.getBoundingClientRect();
            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);

            gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.4 });
        };

        const resetMagnetic = () => {
            gsap.to(magneticButton.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
        };

        window.addEventListener('mousemove', handleMouseMove);
        magneticButton.current?.addEventListener('mousemove', handleMagnetic);
        magneticButton.current?.addEventListener('mouseleave', resetMagnetic);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            magneticButton.current?.removeEventListener('mousemove', handleMagnetic);
        };
    }, { scope: container });

    return (
        <section ref={container} className="min-h-screen w-full flex flex-col justify-center px-6 md:px-12 py-20 relative overflow-hidden bg-parchment transition-colors duration-500">
            {/* Added perspective to the container for the 3D tilt effect */}
            <div className="flex flex-col z-10 select-none" style={{ perspective: "1000px" }}>
                {/* Line 1 */}
                <div className="line-wrapper overflow-hidden py-1">
                    <h1 className="line-span text-[13vw] md:text-[8.5vw] font-black leading-[1.1] md:leading-[1] uppercase tracking-tighter text-noir inline-block will-change-transform">
                        We Build
                    </h1>
                </div>

                {/* Line 2 */}
                <div className="line-wrapper overflow-hidden py-1 -mt-[1vw] md:-mt-[2vw]">
                    <h1 className="line-span text-[13vw] md:text-[8.5vw] font-black leading-[1.1] md:leading-[1] uppercase tracking-tighter text-[#FF4F00] italic inline-block will-change-transform">
                        Software That
                    </h1>
                </div>

                {/* Line 3 */}
                <div className="line-wrapper overflow-hidden py-1 -mt-[1vw] md:-mt-[2vw]">
                    <h1 className="line-span text-[13vw] md:text-[8.5vw] font-black leading-[1.1] md:leading-[1] uppercase tracking-tighter text-noir inline-block will-change-transform">
                        Solves Problems.
                    </h1>
                </div>
            </div>

            <div className="mt-8 md:mt-12 max-w-2xl z-10">
                <p ref={subtextRef} className="text-sm md:text-lg font-medium leading-relaxed mb-8 text-noir opacity-0">
                    Custom web apps, SaaS platforms, and AI automation designed around your business challenges.
                    Thoughtful solutions that deliver real results.
                </p>

                <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4">
                    <button
                        ref={magneticButton}
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="bg-noir text-parchment px-8 py-4 uppercase font-bold text-xs md:text-sm tracking-widest hover:bg-[#FF4F00] hover:text-noir transition-colors text-center"
                    >
                        Start Your Project
                    </button>
                    <button
                        onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                        className="border-2 border-noir text-noir px-8 py-4 uppercase font-bold text-xs md:text-sm tracking-widest hover:bg-noir hover:text-parchment transition-all text-center"
                    >
                        View Our Work
                    </button>
                </div>
            </div>

            {/* Background Aesthetic Element - Now with the 'bg-glow' class for parallax */}
            <div className="bg-glow absolute top-1/2 right-[-20%] w-[80vw] md:w-[50vw] h-[80vw] md:h-[50vw] bg-tarantino/10 rounded-full blur-[80px] md:blur-[120px] -z-10" />
        </section>
    );
};

export default Hero;