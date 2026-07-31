import type { MetadataRoute } from "next";
import { business } from "@/lib/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.displayName,
    short_name: business.shortName,
    description: "Massage, spa & barbershop on Thika Road, Akai Plaza, Nairobi.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf6f1",
    theme_color: "#241e1a",
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
