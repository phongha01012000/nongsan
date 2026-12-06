/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AuthModal } from './components/AuthModal';
import { CartDrawer } from './components/CartDrawer';
import { ConsultModal } from './components/ConsultModal';
import { ToastBanner } from './components/ToastBanner';
import { AppProvider, useApp } from './context/AppContext';
import { CheckoutPage } from './pages/CheckoutPage';
import { ConsultPage } from './pages/ConsultPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';

const AppRouter: React.FC = () => {
  const { route } = useApp();

  return (
    <>
      {route.page === 'home' && <HomePage />}
      {route.page === 'product' && <ProductDetailPage productId={route.productId} />}
      {route.page === 'checkout' && <CheckoutPage />}
      {route.page === 'consult' && <ConsultPage defaultService={route.defaultService} />}

      <CartDrawer />
      <AuthModal />
      <ConsultModal />
      <ToastBanner />
    </>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
