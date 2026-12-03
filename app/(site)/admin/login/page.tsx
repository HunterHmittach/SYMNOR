import { redirect } from "next/navigation";

// Existing workspace links use the same sign-in and role check as everyone else.
export default function AdminLoginPage() {
  redirect("/login");
}
