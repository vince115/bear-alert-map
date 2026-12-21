/** @type {import('next').NextConfig} */
const nextConfig = {
  // 靜態匯出到 out/，部署在 Cloudflare Pages
  output: "export",
  webpack(config) {
    // ✅ 允許 import SVG 當 React Component
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
};

export default nextConfig;
