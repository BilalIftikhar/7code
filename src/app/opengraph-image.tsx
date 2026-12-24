import { ogImage, ogContentType, ogSize } from "@/lib/og";

export const alt = "7CODE Digital: AI and custom software development for UAE and Saudi businesses";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    label: "UAE · Saudi Arabia · Remote from Faisalabad",
    title: "Software and AI, built around your business.",
    sub: "Custom software, SaaS, AI automation, apps and websites.",
  });
}
