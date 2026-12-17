import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { lazy, useEffect, useState } from "react";
import "./App.css";
import { AppProvider, useAppContext } from "./context/AppContext";
import { RouteLoader } from "./components/pages/RouteLoader";
import TrustBar from "./components/TrustBar";
import Header from "./components/Header";
import MobileMenu from "./components/MobileMenu";
import Footer from "./components/Footer";
import WhatsAppFab from "./components/WhatsAppFab";
import Toast from "./components/Toast";

const Home = lazy(() => import("./components/pages/Home"));
const Shop = lazy(() => import("./components/pages/Shop"));
const CategoryPage = lazy(() => import("./components/pages/CategoryPage"));
const ProductDetail = lazy(() => import("./components/pages/ProductDetail"));
const WishlistPage = lazy(() => import("./components/pages/WishlistPage"));
const Faq = lazy(() => import("./components/pages/Faq"));
const NotFound = lazy(() => import("./components/pages/NotFound"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileCat, setOpenMobileCat] = useState<string | null>(null);
  const { toast } = useAppContext();

  return (
    <div className="alora">
      <ScrollToTop />
      <TrustBar />
      <Header onMobileOpen={() => setMobileOpen(true)} />
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        openCat={openMobileCat}
        setOpenCat={setOpenMobileCat}
      />

      <div className="main-area">
        <RouteLoader>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/category/:categoryId" element={<CategoryPage />} />
            <Route path="/product/:productId" element={<ProductDetail />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </RouteLoader>
      </div>

      <Footer />
      <WhatsAppFab />
      <Toast message={toast} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </AppProvider>
  );
}