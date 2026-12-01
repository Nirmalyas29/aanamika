import React, { useEffect } from 'react';
import { ShopProvider, useShop } from './context/ShopContext.jsx';
import { UIProvider, useUI } from './context/UIContext.jsx';
import { FilterProvider } from './context/FilterContext.jsx';
import { ContentProvider, useContent } from './context/ContentContext.jsx';
import { useRoute } from './hooks/useRoute.js';
import Announcement from './components/layout/Announcement.jsx';
import TopBar from './components/layout/TopBar.jsx';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import CompareBar from './components/widgets/CompareBar.jsx';
import FloatingWidgets from './components/widgets/FloatingWidgets.jsx';
import BackToTop from './components/widgets/BackToTop.jsx';
import BagDrawer from './components/cart/BagDrawer.jsx';
import FilterSidebar from './components/catalog/FilterSidebar.jsx';
import PincodeModal from './components/modals/PincodeModal.jsx';
import TrackOrderModal from './components/modals/TrackOrderModal.jsx';
import CompareModal from './components/modals/CompareModal.jsx';
import SizeGuideModal from './components/modals/SizeGuideModal.jsx';
import HomePage from './pages/HomePage.jsx';
import ShopPage from './pages/ShopPage.jsx';
import LandingPage from './pages/LandingPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OffersPage from './pages/OffersPage.jsx';
import WishlistPage from './pages/WishlistPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import AdminApp from './admin/AdminApp.jsx';
import { formatINR } from './utils/format.js';

const MODALS = {
  bag: BagDrawer,
  pincode: PincodeModal,
  track: TrackOrderModal,
  compare: CompareModal,
  sizeGuide: SizeGuideModal
};

function Layout() {
  const { products, loading } = useShop();
  const { modal } = useUI();
  const { seo, layout } = useContent().content;
  const { name, param, slug } = useRoute();
  const product = products.find((p) => p.slug === slug);
  const Modal = MODALS[modal];

  useEffect(() => {
    document.title = product
      ? `${product.title} (${formatINR(product.price)}) ${seo.productTitleSuffix}`.trim()
      : seo.title;
  }, [product, seo]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Announcement />
      {layout.showTopBar && <TopBar />}
      <Header />
      <div className="flex flex-1 min-w-0">
        {['shop', 'category', 'collection'].includes(name) && <FilterSidebar />}
        <div className="flex-1 min-w-0">
          {name === 'home' && <HomePage />}
          {name === 'shop' && <ShopPage />}
          {(name === 'category' || name === 'collection') && <LandingPage key={name + param} kind={name} param={param} />}
          {name === 'cart' && <CartPage />}
          {name === 'checkout' && <CheckoutPage />}
          {name === 'offers' && <OffersPage />}
          {name === 'wishlist' && <WishlistPage />}
          {name === 'product' && (product ? <ProductPage key={product.id} product={product} /> : <NotFoundPage loading={loading} />)}
          {name === 'notfound' && <NotFoundPage loading={false} />}
        </div>
      </div>
      <CompareBar />
      <Footer />
      <FloatingWidgets />
      <BackToTop />
      {Modal && <Modal />}
    </div>
  );
}

export default function App() {
  if (/^\/admin(\/|$)/.test(window.location.pathname)) return <AdminApp />;
  return (
    <ContentProvider>
      <ShopProvider>
        <UIProvider>
          <FilterProvider>
            <Layout />
          </FilterProvider>
        </UIProvider>
      </ShopProvider>
    </ContentProvider>
  );
}
