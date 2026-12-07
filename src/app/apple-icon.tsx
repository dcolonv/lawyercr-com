import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The "CR" stamp from the wordmark, as the home-screen icon. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f2f5f1",
        }}
      >
        <svg width="150" height="150" viewBox="0 0 64 64">
          <rect x="6" y="6" width="52" height="52" rx="8" fill="none" stroke="#5a3db0" strokeWidth="4" />
          <g fill="none" stroke="#5a3db0" strokeWidth="6">
            <path d="M28.5 25.6A9 9 0 1 0 28.5 38.4" />
            <path d="M37 42V22h5.5a5.5 5.5 0 0 1 0 11H37" />
            <path d="M42 33l5.5 9" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
