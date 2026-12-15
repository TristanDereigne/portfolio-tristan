import {useEffect, useRef} from "react";

const SPAWN_DELAY = 45;
const SPREAD = 8;

const randomOffset = () => Math.round((Math.random() * 2 - 1) * SPREAD);

export const CursorPixels = () => {

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let lastSpawn = 0;

        const spawnPixel = (event: MouseEvent) => {
            const now = performance.now();
            if (now - lastSpawn < SPAWN_DELAY) return;
            lastSpawn = now;

            const pixel = document.createElement("span");
            pixel.className = "absolute w-0.5 h-0.5 bg-white animate-pixel-fall";
            pixel.style.left = `${event.clientX + randomOffset()}px`;
            pixel.style.top = `${event.clientY + randomOffset()}px`;
            pixel.addEventListener("animationend", () => pixel.remove());
            container.append(pixel);
        };

        window.addEventListener("mousemove", spawnPixel);
        return () => window.removeEventListener("mousemove", spawnPixel);
    }, []);

    return (
        <div ref={containerRef} aria-hidden={true} className={"pointer-events-none fixed inset-0 z-50 hidden overflow-hidden mix-blend-difference [@media(hover:hover)]:block motion-reduce:hidden"}></div>
    )
}
