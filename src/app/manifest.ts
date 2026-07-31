import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ideal Barber and Beauty Parlour",
    short_name: "Ideal",
    description: "Barber, spa & beauty on Thika Road, Akai Plaza, Nairobi.",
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
