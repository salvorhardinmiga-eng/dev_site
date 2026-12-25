import type { Metadata } from "next";
import MusicClient from "@/components/MusicClient";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: profile.music.title,
  description: profile.music.subtitle,
  alternates: {
    canonical: "/music/",
  },
};

export default function MusicPage() {
  return <MusicClient />;
}
