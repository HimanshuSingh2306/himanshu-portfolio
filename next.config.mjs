const config = {
  async headers() {
    return ["resume", "certificates", "achievements"].map((directory) => ({
      source: "/" + directory + "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }));
  },
  devIndicators: false,
  ...(process.env.CODEX_PREVIEW_HOST && {
    allowedDevOrigins: [process.env.CODEX_PREVIEW_HOST],
  }),
};
export default config;
