"use client"

import React, {useState} from "react";


export function MDXDisplay({title, children}: {title: string, children: React.ReactNode}) {
    const [open, setOpen] = useState(true);

    return <div>
        <div className="flex items-center justify-between bg-base-300 p-2 pl-5 rounded-t-2xl">
            <h1 className="text-sm font-bold">// {title}</h1>
            <button className={"font-bold hover:bg-base-200 px-2 transition-transform duration-75 -rotate-90 " + (open ? "" : "-scale-x-100")} onClick={() => setOpen(!open)}>&gt;</button>
        </div>
        <div className={"prose prose-invert p-20 bg-base-200 transition-transform duration-75 rounded-b-2xl overflow-hidden w-250 origin-top-left " + (open ? "" : "scale-y-0")}>
            {children}
        </div>
    </div>
}