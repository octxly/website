import {indexes} from "@/app/_projects/indexes";
import ProjectCard from "@/app/_components/ProjectCard";
import {FileTreeNode, NodeType} from "@/app/_components/SidebarBrowser";

import Content from "./page.mdx";
import {WindowDisplay} from "@/app/_components/WindowDisplay";

export default function ProjectsPage() {
    return (
        <div className="items-center flex flex-col gap-5 my-5">
            <WindowDisplay title="header.md" pad>
                <Content />
            </WindowDisplay>
            <section className="w-full px-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),max-content))] justify-center gap-5">
                {indexes.map((project, index) => {
                    return <ProjectCard key={index} project={project}/>
                })}
            </section>
        </div>
    )
}

export function getProjectsTree(): FileTreeNode {
    return {
        type: NodeType.Page,
        name: "projects",
        href: "/projects",
        children: [
            {
                type: NodeType.Folder,
                name: "projects",
                href: "/projects#display",
                children: indexes.map(project => {
                    return {
                        type: NodeType.Page,
                        name: project.link,
                        href: "/projects/" + project.link,
                        children: []
                    }
                })
            }
        ]
    }
}