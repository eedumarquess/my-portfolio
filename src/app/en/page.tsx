import type { Metadata } from "next";
import { HomePageView } from "@/components/HomePageView";
import { siteCopy } from "@/lib/site-content";

export const metadata: Metadata = {
  title: siteCopy.en.metadata.title,
  description: siteCopy.en.metadata.description,
};

export default function EnglishHome() {
  return <HomePageView locale="en" />;
}
