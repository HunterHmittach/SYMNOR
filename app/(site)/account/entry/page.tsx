import type { Metadata } from "next";
import AccountEntry from "./AccountEntry";

export const metadata: Metadata = {
  title: "Account access",
  robots: { index: false, follow: false },
};

export default function AccountEntryPage() {
  return <AccountEntry />;
}
