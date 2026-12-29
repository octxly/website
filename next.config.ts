import type { NextConfig } from "next";
import createMDX from "@next/mdx"
import remarkGfm from "remark-gfm";

const nextConfig: NextConfig = {
    pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
    images: {
        remotePatterns: [
            {protocol: 'https', hostname: 'picsum.photos'}
        ],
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
