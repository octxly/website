'use client'

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {WindowDisplay} from "@/app/_components/WindowDisplay";
import { usePreviousPathname } from "@/app/_components/PathnameHistory";
import Content from "./page.mdx";

export default function GetStarted() {
    const router = useRouter();
    const previousPathname = usePreviousPathname();

    useEffect(() => {
        if (!previousPathname) {
            router.replace("/home");
        }
    }, [previousPathname, router]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] gap-2 text-content-main">
            <WindowDisplay title="root.md" pad>
                <Content />
            </WindowDisplay>
        </div>
    );
}