"use client";

import { ReactLenis } from '@studio-freight/react-lenis';
import { ReactNode, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Use 'any' or the specific library's expected type if standard ReactNode fails
interface SmoothScrollProps {
    children: any;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {

    useEffect(() => {
        if (typeof window !== "undefined") {
            function update(time: number) {
                ScrollTrigger.update();
            }

            gsap.ticker.add(update);

            return () => {
                gsap.ticker.remove(update);
            };
        }
    }, []);

    return (
        <ReactLenis
            root
            options={{
                lerp: 0.1,
                duration: 1.5,
                smoothWheel: true,
                wheelMultiplier: 1,
                touchMultiplier: 2,
                infinite: false,
            }}
        >
            {/* We wrap children in a fragment to satisfy the type checker */}
            <>{children}</>
        </ReactLenis>
    );
}