import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";

export default function RootLayout() {
  return (
    <div className="h-screen flex flex-col items-center justify-center overflow-hidden bg-linear-to-b from-blue-100 to-white">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 scroll-smooth w-full">
        <div className="max-w-5xl mx-auto h-full">
          <Outlet />
          <Footer />
        </div>
      </main>
    </div>
  );
}
