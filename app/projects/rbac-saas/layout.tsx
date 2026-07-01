import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Multitenant RBAC SaaS — Case Study — Abdullah Hesham",
};

export default function RbacSaasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
