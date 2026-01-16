"use client";

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const CustomCursor = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isActive, setIsActive] = useState(false); // State to ensure it doesn't flash big on load

    // Helper to detect touch devices
    const isTouchDevice = () => {
        if (typeof window === "undefined") return false;
        return (('ontouchstart' in window) || (navigator.maxTouchPoints > 0));
    };

    // 1. Handle Movement & Initial Setup
    useGSAP(() => {
        if (!cursorRef.current || isTouchDevice()) return;

        // INITIAL SETUP: Center anchor, and scale DOWN immediately.
        // We start big in CSS (w-16 h-16 = 64px) and shrink to approx 20px.
        gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50, scale: 0.3 });
        setIsActive(true); // Show cursor only after initial setup is done

        const xTo = gsap.quickSetter(cursorRef.current, "x", "px");
        const yTo = gsap.quickSetter(cursorRef.current, "y", "px");

        const handleMouseMove = (e: MouseEvent) => {
            xTo(e.clientX);
            yTo(e.clientY);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, { scope: cursorRef });


    // 2. Handle Hover State (Growing Effect)
    useGSAP(() => {
        if (!cursorRef.current || !isActive) return;

        // Animate back up to scale 1 on hover, down to 0.3 otherwise
        gsap.to(cursorRef.current, {
            scale: isHovering ? 1 : 0.3,
            duration: 0.3,
            ease: "power2.out",
            // Optional: slightly reduce opacity on hover so text underneath is readable
            opacity: isHovering ? 0.7 : 1,
        });
    }, [isHovering, isActive]);


    // 3. Global Event Listeners for Links/Buttons (Unchanged)
    useEffect(() => {
        if (isTouchDevice()) return;

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isClickable =
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button');

            setIsHovering(!!isClickable);
        };

        const handleMouseOut = () => {
            setIsHovering(false);
        };

        document.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseout', handleMouseOut);

        return () => {
            document.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseout', handleMouseOut);
        };
    }, []);

    if (isTouchDevice()) return null;

    return (
        // Changed w-5 h-5 to w-16 h-16 (64px)
        // Added opacity-0 initially to prevent flashing big before GSAP loads
        <div
            ref={cursorRef}
            className={`fixed top-0 left-0 w-16 h-16 bg-parchment rounded-full pointer-events-none z-[9999] mix-blend-difference shadow-[0_0_10px_rgba(241,239,231,0.5)] will-change-transform ${isActive ? 'opacity-100' : 'opacity-0'}`}
        />
    );
};

export default CustomCursor;