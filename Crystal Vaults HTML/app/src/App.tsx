import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { CartProvider } from '@/context/CartContext';
import { Layout } from '@/components/Layout';
import { Home } from '@/pages/Home';
import { Shop } from '@/pages/Shop';
import { Cart } from '@/pages/Cart';
import { Reviews } from '@/pages/Reviews';
import { About } from '@/pages/About';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Layout>
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1a1a1a',
              color: '#e0e0e0',
              border: '1px solid #2a2a2a',
            },
          }}
        />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
