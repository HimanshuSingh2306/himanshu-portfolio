// Static App Router pages use inline bootstrap scripts and style attributes.
// Keep eval and HMR connections confined to development.
const development = process.env.NODE_ENV === "development";
const preview = development || Boolean(process.env.CODEX_PREVIEW_HOST);
const policy = [
  "default-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
  "frame-src 'self'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline'" + (development ? " 'unsafe-eval'" : ""),
  "script-src-attr 'none'",
  "connect-src 'self'" + (development ? " ws: wss:" : ""),
  // The cloud preview embeds the page and its nested PDF frames.
  ...preview ? [] : ["frame-ancestors 'self'"],
].join("; ");

const config = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: policy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          ...preview ? [] : [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
        ],
      },
      ...["resume", "certificates", "achievements"].map((directory) => ({
        source: "/" + directory + "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      })),
    ];
  },
  devIndicators: false,
  ...(process.env.CODEX_PREVIEW_HOST && {
    allowedDevOrigins: [process.env.CODEX_PREVIEW_HOST],
  }),
};
export default config;
