// MainLayout.tsx
import Navbar from "../navbar/Navbar"; // <- sesuaikan pathnya dengan lokasi file Navbar.tsx

export default function MainLayout({
  children,
  hideNavbar,
}: {
  children: React.ReactNode;
  hideNavbar?: boolean;
}) {
  return (
    <div className="min-h-screen w-full bg-gray-50">
      {!hideNavbar && <Navbar />}
      <main className="w-full">{children}</main>
    </div>
  );
}
