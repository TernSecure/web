import type { LucideIcon } from "lucide-react";
import { ImageResponse } from "next/og";
import { TernSecureIcon } from "@/app/layout.client";

export const socialImageSize = { width: 1200, height: 630 };

// The dark theme of `app/globals.css`. The image generator reads neither CSS
// variables nor oklch, so these are the same colors in hex.
const background = "#0b0b0b";
const foreground = "#f8f8f8";
const muted = "#a4a4a4";
const border = "#2b2b2b";

/** The image that a shared link shows. */
export function socialImage({
  title,
  text,
  status,
  icon: Icon,
}: {
  title: string;
  text: string;
  /** For a service that is not on npm yet */
  status?: string;
  icon?: LucideIcon;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background,
          color: foreground,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40 }}>
          <TernSecureIcon width={52} height={52} color={foreground} />
          TernSecure
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {Icon ? <Icon size={88} color={foreground} /> : null}
            <div
              style={{
                fontSize: Icon ? 104 : 72,
                lineHeight: 1.1,
                letterSpacing: "-0.04em",
                // Next to a badge, it would make the title too narrow
                textWrap: Icon ? "nowrap" : "balance",
              }}
            >
              {title}
            </div>
            {status ? (
              <div
                style={{
                  display: "flex",
                  border: `2px solid ${border}`,
                  borderRadius: 999,
                  padding: "10px 26px",
                  fontSize: 30,
                  color: muted,
                }}
              >
                {status}
              </div>
            ) : null}
          </div>
          <div style={{ fontSize: 40, lineHeight: 1.4, color: muted, textWrap: "balance" }}>{text}</div>
        </div>
      </div>
    ),
    socialImageSize
  );
}
