import type { Metadata } from "next";
import AccountFlow from "../components/AccountFlow";

export const metadata: Metadata = {
  title: "Account help | SYMNOR",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function Page() { return <AccountFlow mode="forgot" />; }

