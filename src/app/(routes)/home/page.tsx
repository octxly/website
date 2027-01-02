import ButtonLink from "@/app/_components/ButtonLink";
import Image from "next/image";
import ProjectCard from "@/app/_components/ProjectCard";
import {featuredIndexes} from "@/app/_projects/indexes";
import Content from "./content.mdx"
import {FileTreeNode, NodeType} from "@/app/_components/SidebarBrowser";
import {WindowDisplay} from "@/app/_components/WindowDisplay";
import {BsArrow90DegDown, BsArrowRight} from "react-icons/bs";

export default function Home() {
    return (
        <div className="relative flex flex-col gap-5 justify-center items-center py-10">
            <p className="absolute left-46 top-15 flex gap-2 -rotate-10">Drag Me <BsArrowRight className="translate-y-1" /></p>
            <WindowDisplay title="hello.md" pad>
                <Content />
            </WindowDisplay>
            <WindowDisplay title="featured.ls" pad>
                <h2>Here's Some Featured Stuff</h2>
            </WindowDisplay>
            {
                featuredIndexes.map((project, index) => {
                    return <ProjectCard project={project} key={index} />
                })
            }

        </div>
    );
}

export function getHomeTree(): FileTreeNode {
    return {
        type: NodeType.Page,
        name: "home",
        href: "/home",
        children: []
    }
}