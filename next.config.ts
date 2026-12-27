import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    // the old placeholder case study
    return [{ source: "/projects/rbac-saas", destination: "/projects/sanatry", permanent: true }];
  },
};

export default nextConfig;
