import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-dvh bg-void">
      <div
        aria-hidden="true"
        className="grain pointer-events-none fixed inset-0 z-0 opacity-[0.03] mix-blend-soft-light"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
