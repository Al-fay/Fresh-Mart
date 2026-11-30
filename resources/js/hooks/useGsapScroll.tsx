import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapScroll() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();

            // Desktop animations
            mm.add(
                "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
                () => {
                    // Section reveal
                    gsap.utils
                        .toArray<HTMLElement>(".gsap-reveal")
                        .forEach((element) => {
                            gsap.fromTo(
                                element,
                                {
                                    y: 45,
                                    opacity: 0,
                                },
                                {
                                    y: 0,
                                    opacity: 1,
                                    duration: 0.9,
                                    ease: "power3.out",
                                    scrollTrigger: {
                                        trigger: element,
                                        start: "top 88%",
                                        toggleActions: "play none none reverse",
                                    },
                                },
                            );
                        });

                    // Stagger cards
                    gsap.utils
                        .toArray<HTMLElement>(".gsap-stagger")
                        .forEach((group) => {
                            const cards = group.querySelectorAll(".gsap-card");

                            gsap.fromTo(
                                cards,
                                {
                                    y: 45,
                                    opacity: 0,
                                    scale: 0.96,
                                },
                                {
                                    y: 0,
                                    opacity: 1,
                                    scale: 1,
                                    duration: 0.7,
                                    stagger: 0.12,
                                    ease: "power3.out",
                                    scrollTrigger: {
                                        trigger: group,
                                        start: "top 85%",
                                        toggleActions: "play none none reverse",
                                    },
                                },
                            );
                        });

                    // Parallax images
                    gsap.utils
                        .toArray<HTMLElement>(".gsap-parallax")
                        .forEach((element) => {
                            gsap.fromTo(
                                element,
                                { yPercent: -8 },
                                {
                                    yPercent: 8,
                                    ease: "none",
                                    scrollTrigger: {
                                        trigger: element,
                                        start: "top bottom",
                                        end: "bottom top",
                                        scrub: 1,
                                    },
                                },
                            );
                        });

                    // Floating badges
                    gsap.utils
                        .toArray<HTMLElement>(".gsap-float")
                        .forEach((element, index) => {
                            gsap.to(element, {
                                y: index % 2 === 0 ? -12 : 12,
                                duration: 2.5 + index * 0.3,
                                repeat: -1,
                                yoyo: true,
                                ease: "sine.inOut",
                            });
                        });
                },
            );

            // Mobile: lighter animations, no parallax
            mm.add(
                "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
                () => {
                    gsap.utils
                        .toArray<HTMLElement>(".gsap-reveal")
                        .forEach((element) => {
                            gsap.fromTo(
                                element,
                                { y: 25, opacity: 0 },
                                {
                                    y: 0,
                                    opacity: 1,
                                    duration: 0.65,
                                    ease: "power2.out",
                                    scrollTrigger: {
                                        trigger: element,
                                        start: "top 92%",
                                        toggleActions: "play none none reverse",
                                    },
                                },
                            );
                        });
                },
            );

            return () => mm.revert();
        }, container);

        return () => ctx.revert();
    }, []);

    return containerRef;
}
