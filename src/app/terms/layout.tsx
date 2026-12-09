import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quy định chung",
  description: "Quy định chung và điều khoản sử dụng website Melalogy.",
  alternates: { canonical: "/terms" },
};

export default function TermsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
