import ButtonLink from "@/app/_components/ButtonLink";
import Image from "next/image";
import ProjectCard from "@/app/_components/ProjectCard";
import {featuredIndexes} from "@/app/_projects/indexes";
import Content from "./content.mdx"
import {FileTreeNode, NodeType} from "@/app/_components/SidebarBrowser";
import {MDXDisplay} from "@/app/_components/MDXDisplay";

export default function Home() {
    return (
        <div className="flex flex-col justify-center items-center py-10">
            <MDXDisplay title="hello.md">
                <Content />
            </MDXDisplay>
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