import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects: async () => [{ source: "/pathways/linear-algebra", destination: "/pathways/tastes-as-arrows", permanent: false }],
};

export default nextConfig;
