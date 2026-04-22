import CMSLayout from "@/components/pages/cms/cms-layout";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <CMSLayout>{children}</CMSLayout>;
}
