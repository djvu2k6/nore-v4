import React from 'react';

interface Step {
    num: string;
    title: string;
    desc: string;
}

const steps: Step[] = [
    {
        num: "01",
        title: "Deep Listening",
        desc: "We don't start with a pitch. We start by dismantling your business challenges to find the root cause of the friction."
    },
    {
        num: "02",
        title: "Surgical Engineering",
        desc: "Our team builds bespoke architecture. No bloat, no generic templates—just high-performance code tailored to you."
    },
    {
        num: "03",
        title: "Iterative Deployment",
        desc: "You're never in the dark. We work in rapid sprints with regular updates, ensuring the product evolves with your feedback."
    }
];

const Process = () => {
    return (
        <section id="process" className="px-6 md:px-10 py-32 bg-noir text-parchment reveal">
            <div className="mb-24">
                <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-6 text-tarantino">
                    How We Work
                </h2>
                <p className="text-4xl md:text-5xl font-black uppercase tracking-tighter max-w-3xl leading-none">
                    We don't just build your site; we keep it
                    <span className="text-white/30 block md:inline"> alive, secure, and backed up 24/7.</span>
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-16">
                {steps.map((step, i) => (
                    <div key={i} className="relative pt-12 border-t border-white/10 group">
                        <span className="absolute top-4 left-0 text-tarantino font-black tracking-widest text-sm">
                            {step.num}
                        </span>
                        <h3 className="text-2xl font-black uppercase mb-6 group-hover:text-burnt transition-colors duration-300">
                            {step.title}
                        </h3>
                        <p className="text-white/60 leading-relaxed font-medium italic">
                            &quot;{step.desc}&quot;
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Process;