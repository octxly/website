"use client";

import { createContext, useContext, useState } from "react";
import { usePathname } from "next/navigation";

const PreviousPathnameContext = createContext<string | null>(null);

export function PathnameHistory({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [history, setHistory] = useState({ pathname, previousPathname: null as string | null });

    if (history.pathname !== pathname) {
        setHistory({ pathname, previousPathname: history.pathname });
    }

    return (
        <PreviousPathnameContext.Provider value={history.previousPathname}>
            {children}
        </PreviousPathnameContext.Provider>
    );
}

export function usePreviousPathname() {
    return useContext(PreviousPathnameContext);
}