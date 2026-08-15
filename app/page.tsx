import type { Metadata } from "next";
import Portfolio from "./Portfolio";

export const metadata: Metadata = {
  title: "Dev Kumar — iOS Experience Engineer",
  description: "SwiftUI, UIKit, mobile architecture, performance, accessibility, and intelligent product experiences.",
};

export default function Home() { return <Portfolio />; }
