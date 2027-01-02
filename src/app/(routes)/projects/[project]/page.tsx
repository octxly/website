import {indexes} from "@/app/_projects/indexes";
import {notFound} from "next/navigation";
import Image from "next/image";
import {StackComponent, StackComponentType} from "@/app/_projects/project";
// import TableContents from "@/app/_components/TableContents";
import {WindowDisplay} from "@/app/_components/WindowDisplay";

export default async function Page({params}: { params: Promise<{ project: string }>
}) {
    const { project } = await params

    const pageProject = indexes.find(p => p.link === project)

    if (pageProject == undefined) {
        notFound()
        return
    }

    return (
        <>
            <section className="h-100 relative">
                <Image className="object-cover object-center" src={pageProject.featureImgSrc} alt="Hello" fill={true}/>
                <div className="absolute inset-0 flex flex-col items-center justify-end bg-linear-to-b from-base-100/0 to-base-100">
                    <WindowDisplay title="title.md" pad className="bg-base-300 rounded-2xl text-center">
                        <h1>{pageProject.title}</h1>
                        <h2>{pageProject.description}</h2>
                        <p>{pageProject.timePeriod}</p>
                        <p>
                            {pageProject.techUsed.join(" | ")}
                        </p>
                    </WindowDisplay>
                </div>
            </section>
            <div className="grid justify-center my-5">
                <section className="grid grid-cols-1 md:grid-cols-2 justify-items-center max-w-250 content-center gap-5 items-center">
                    {/*<section className="flex flex-col text-content-main bg-base-300 rounded-2xl px-5 pb-5 w-200">*/}
                    {/*<TableContents contents={*/}
                    {/*    pageProject.body.map((value, index) => {*/}
                    {/*        if ("title" in value && value.title != undefined) return {title: value.title, id: index.toString()};*/}
                    {/*        return null*/}
                    {/*    })*/}
                    {/*} />*/}

                    {pageProject.body.map((element, index) => {
                        return renderStackContent(element, index)
                    })}
                    {/*</section>*/}
                </section>
            </div>
        </>
    )
}

function renderStackContent(element: StackComponent, index: number) {
    switch (element.type) {
        case StackComponentType.Header:
            return <WindowDisplay title={`header${index}.md`} className="col-span-full" pad>
                <h2>{element.title}</h2>
                {element.subtitle && <h3>{element.subtitle}</h3>}
            </WindowDisplay>
        case StackComponentType.Break:
            return <hr className="border-2 border-base-300 rounded-2xl w-full col-span-full"/>
        case StackComponentType.ImageRow:
            return <>
                    <WindowDisplay title={`caption${index}.md`} pad>
                        {element.title && <h3>{element.title}</h3>}
                        <p>{element.text}</p>
                    </WindowDisplay>
                    <WindowDisplay title={element.imageSrc.split("/").at(-1) ?? "image.jpg"} className="w-full">
                        <Image className="w-full" src={element.imageSrc} alt={element.imageAlt} width={1000} height={1000}/>
                    </WindowDisplay>
            </>
        case StackComponentType.TextRow:
            return <WindowDisplay title={`paragraph${index}.md`} className="col-span-full" pad>
                {element.title && <h3>{element.title}</h3>}
                <p>{element.text}</p>
            </WindowDisplay>
        case StackComponentType.FullImage:
            return <>
                <WindowDisplay title={element.imageSrc.split("/").at(-1) ?? "image.jpg"} className="col-span-full w-full">
                    <Image className="object-cover object-center rounded-2xl" src={element.imageSrc} alt={element.imageAlt} width={100000} height={10000}/>
                </WindowDisplay>
                <WindowDisplay title="caption.md" className="col-span-full max-w-200" pad>
                    {element.title && <h3>{element.title}</h3>}
                    {element.subtitle && <p>{element.subtitle}</p>}
                </WindowDisplay>
            </>
        case StackComponentType.Video:
            return <>
                <WindowDisplay title={element.videoSrc.split("/").at(-1) ?? "image.jpg"}className="col-span-full w-full">
                    <video src={element.videoSrc} controls/>
                </WindowDisplay>
                <WindowDisplay title={`caption${index}.md`} className="col-span-full max-w-200" pad>
                    {element.title && <h3>{element.title}</h3>}
                    {element.subtitle && <p>{element.subtitle}</p>}
                </WindowDisplay>
            </>
    }
}

export async function generateStaticParams() {
    return indexes.map(p => ({ project: p.link }))
}