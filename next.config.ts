import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const repositoryName = "kl-rahul-intelligence-dashboard";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGithubPages ? `/${repositoryName}` : undefined,
  assetPrefix: isGithubPages ? `/${repositoryName}/` : undefined,
  trailingSlash: true,
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
