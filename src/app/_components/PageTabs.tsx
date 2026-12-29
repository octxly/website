"use client"

import React, {useEffect, useLayoutEffect, useRef, useState} from "react";
import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";
import {MotionConfig, Reorder} from "framer-motion";

interface PageTabsProps {
    tabs: string[]
    setTabs: React.Dispatch<React.SetStateAction<string[]>>
    onExitClick: (event: React.MouseEvent<HTMLButtonElement>, href: string) => void
}

//Display logic here
function PageTabs({ tabs, setTabs, onExitClick }: PageTabsProps) {
    const currentUrl = usePathname()

    return <nav className="h-10 bg-base-200 z-10 flex gap-2.5">
        <MotionConfig transition={{type: false}}>
            <Reorder.Group
                axis="x"
                values={tabs}
                onReorder={setTabs}
                className="flex gap-2"
            >
                {
                    tabs.map(href =>
                        <Reorder.Item dragTransition={{bounceStiffness: 2000, bounceDamping: 10000}} key={href} value={href} className={`h-full text-content-main flex items-center ${href == currentUrl ? "bg-base-100 border-t-3 border-t-accent-100" : "bg-base-300 border-t-3 border-t-base-300"}`}>
                            <Link className="pl-2.5 h-full content-center" href={href} draggable={false}>
                                {href.split("/").at(-1)}
                            </Link>
                            <button className={`mx-1 w-5 rounded aspect-square ${href == currentUrl ? "hover:bg-base-300" : "hover:bg-base-100"}`} onClick={event => onExitClick(event, href)}>x</button>
                        </Reorder.Item>
                    )
                }
            </Reorder.Group>
        </MotionConfig>
    </nav>
}

//Routing logic is here
export default function TabNavigator() {
    const [openTabs, setOpenTabs] = useState<string[]>([])

    const url = usePathname()
    //Needed because the effect only differentiates a change in route, but cant know whether it is a tab opening or closing
    const suppressNextAdd = useRef(false)

    const router = useRouter()

    useEffect(() => {
        if (suppressNextAdd.current) {
            suppressNextAdd.current = false
            return
        }

        if (!openTabs.find(tab => tab == url) && url != "/") {
            setOpenTabs(tabs => [...tabs, url])
        }
    }, [url])

    return <PageTabs
        tabs={openTabs}
        setTabs={setOpenTabs}
        onExitClick={(event, href) => {
            event.preventDefault()
            event.stopPropagation()

            setOpenTabs(tabs => tabs.filter(tab => tab != href))

            if (href == url) {
                suppressNextAdd.current = true //flag route change as

                router.push(
                    openTabs.filter(tab => tab != href).at(-1) ?? "/"
                )
            }
        }
    }/>
}