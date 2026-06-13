/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */

// Hosts allowed to load Next.js dev resources (/_next/*, HMR websocket).
// Next 16 blocks cross-origin dev requests by default, allowing only localhost.
// Set ALLOWED_DEV_ORIGINS (comma-separated) to develop via a LAN hostname/IP.
const allowedDevOrigins = (process.env.ALLOWED_DEV_ORIGINS ?? "")
	.split(",")
	.map((origin) => origin.trim())
	.filter(Boolean);

/** @type {import("next").NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	...(allowedDevOrigins.length > 0 ? { allowedDevOrigins } : {}),
	typescript: {
		ignoreBuildErrors: true,
	},
	transpilePackages: ["@dokploy/server"],
	async headers() {
		return [
			{
				// Apply security headers to all routes
				source: "/:path*",
				headers: [
					{
						key: "X-Frame-Options",
						value: "DENY",
					},
					{
						key: "Content-Security-Policy",
						value: "frame-ancestors 'none'",
					},
					{
						key: "X-Content-Type-Options",
						value: "nosniff",
					},
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
				],
			},
		];
	},
};

export default nextConfig;
