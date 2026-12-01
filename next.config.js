/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  output: "export",
  basePath: process.env.GITHUB_PAGES === "true" ? "/Smart_Editor" : "",
  trailingSlash: true,
  images: { unoptimized: true },
};
