import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.alias["@"] = path.resolve(process.cwd());
    config.resolve.alias["@/lib"] = path.resolve(process.cwd(), "lib");
    config.resolve.alias["@/components"] = path.resolve(process.cwd(), "components");
    return config;
  },
};

export default nextConfig;
