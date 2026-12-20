/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Screenshots are mostly small UI text, which lossy compression smears.
    qualities: [75, 100],
    // Include the exact widths the layout shows images at (cards 406/608,
    // project header 716, article column 832) and their 2x, so each image is
    // resized once here and not rescaled again by the browser.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 406, 608],
    deviceSizes: [
      640, 716, 750, 812, 828, 832, 1080, 1200, 1216, 1432, 1664, 1920, 2048,
      3840,
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "labs.hackthebox.com",
      },
    ],
  },
  turbopack: {
    root: __dirname,
  },
};

module.exports = nextConfig;
