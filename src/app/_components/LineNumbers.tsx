"use client"

import React, {useLayoutEffect, useRef, useState} from "react";
import { usePathname } from "next/navigation";

export default function LineNumbers({children}: {children: React.ReactNode}) {
    const [lineCount, setLineCount] = useState(0);
    const [containerHeight, setContainerHeight] = useState(0);
    const pathname = usePathname();
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const calc = () => {
            if (contentRef.current && containerRef.current) {
                const scrollHeight = contentRef.current.scrollHeight;
                const lineHeight = window.getComputedStyle(containerRef.current).lineHeight;
                const lines = Math.floor(scrollHeight / parseFloat(lineHeight));

                setLineCount(lines);
                setContainerHeight(scrollHeight);
            }
        }

        if (contentRef.current) {
            const ro = new ResizeObserver(calc);
            ro.observe(contentRef.current);
            return () => ro.disconnect();
        }

        calc();
    }, [pathname])

    return (
        <div className="flex flex-1 items-stretch overflow-y-auto">
            <div
                ref={containerRef}
                className="flex flex-col text-right select-none text-content-main/30 bg-base-300 w-6 text-sm"
                style={{ lineHeight: '1.5rem', height: `${containerHeight}px` }}
            >
                {Array.from({ length: Math.max(lineCount, 1) }).map((_, i) => {
                    return <div key={i} className={`pr-2`}>{i + 1}</div>
                })}
            </div>
            <div className="flex-1 grid">
                <main ref={contentRef} className="grid">
                    {children}
                </main>
            </div>
        </div>
    );
}
