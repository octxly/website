"use client"

import {motion, useDragControls} from "framer-motion";
import React, {useState} from "react";


export function WindowDisplay({title, className, pad = false, children}: {title: string, className?: string, pad?: boolean, children: React.ReactNode}) {
    const [open, setOpen] = useState(true);

    const dragControls = useDragControls();

    return <motion.div drag dragControls={dragControls} dragListener={false} dragMomentum={false} className={className}>
        <div className="flex items-center justify-between bg-base-300 p-2 pl-5 rounded-t-2xl text-sm font-bold touch-none cursor-grab active:cursor-grabbing select-none" onPointerDown={e => dragControls.start(e)}>
            <h1 className="text-sm">// {title}</h1>
            <button className={"hover:bg-base-200 px-2 transition-transform duration-75 -rotate-90 " + (open ? "" : "-scale-x-100")} onClick={() => setOpen(!open)}>&gt;</button>
        </div>
        <div className={"prose max-w-none w-full prose-invert prose-h1:text-content-major prose-h2:text-content-accent prose-p:text-content-main bg-base-200 transition-transform duration-75 rounded-b-2xl overflow-hidden origin-top-left " + (open ? "" : "scale-y-0 ") + (pad ? "p-5" : "")}>
            {children}
        </div>
    </motion.div>
}