import { redirect } from "next/navigation";

export default function CMSPage() {
  redirect("/cms/dashboard");
}

export const metadata = {
  description: "Web Camera - CMS",
  title: "Web Camera - CMS",
};
