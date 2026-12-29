'use client'

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import ButtonLink from "@/app/_components/ButtonLink";
import {WindowDisplay} from "@/app/_components/WindowDisplay";
import Content from "./page.mdx";

export default function GetStarted() {
    const router = useRouter();

    useEffect(() => {
        const referer = document.referrer;
        const host = window.location.host;

        console.log(referer)

        if (!referer || !referer.includes(host)) {
            router.replace("/home");
        }
    }, [router]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] gap-2 text-content-main">
            <WindowDisplay title="root.md" pad>
                <Content />
            </WindowDisplay>
        </div>
    );
}