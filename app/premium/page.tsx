import type { Metadata } from "next";
import PremiumClient from "./PremiumClient";

export const metadata: Metadata = {
  title: "Zonder advertenties | Meneer Wit",
  description: "Speel Meneer Wit voor altijd zonder advertenties voor eenmalig €1,99.",
  alternates: { canonical: "/premium" },
};

export default function PremiumPage() {
  return <PremiumClient />;
}
