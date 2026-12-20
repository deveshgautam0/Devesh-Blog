const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
  trailingSlash: false,
};

export default nextConfig;
