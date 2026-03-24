import { Outlet, useLocation } from "react-router";
import { Navbar } from "./components/NavBar";
import { Footer } from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import { Toaster } from "sonner";
import { useEffect } from "react";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Root() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <Toaster richColors position="top-right" />
      </div>
    </CartProvider>
  );
}
