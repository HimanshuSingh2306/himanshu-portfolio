const config = {
  devIndicators: false,
  ...(process.env.CODEX_PREVIEW_HOST && {
    allowedDevOrigins: [process.env.CODEX_PREVIEW_HOST],
  }),
};
export default config;
