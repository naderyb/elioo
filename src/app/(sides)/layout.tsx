import SideSwitch from "@/components/SideSwitch";
import Footer from "@/components/Footer";

// Constant on purpose: with Cache Components enabled, `new Date()` in a
// server component is rejected at prerender time. Bump it once a year.
const CURRENT_YEAR = 2026;

export default function SidesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SideSwitch />
      <main>{children}</main>
      <Footer currentYear={CURRENT_YEAR} />
    </>
  );
}
