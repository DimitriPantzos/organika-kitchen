import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/s/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.organikact.com" }],
        destination: "https://organikact.com/:path*",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
