import type { NextConfig } from "next";
import createMDX from "@next/mdx"

const nextConfig: NextConfig = {
    pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
    images: {
        unoptimized: true
    },
    output: "export",
    trailingSlash: false
};

const withMdx = createMDX({
    options: {
        remarkPlugins: [
            "remark-gfm"
        ]
    }
})

export default withMdx(nextConfig);
