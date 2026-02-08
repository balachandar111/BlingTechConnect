// src/routes/AppRoutes.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

// Pages
import Home from "../pages/home";
import AntiCounterfeiting from "../pages/AntiCounterfeiting";
import TrackTrace from "../pages/TrackTrace";
import CustomerEngagement from "../pages/CustomerEngagement";
import Products from "../pages/Products";
import Industries from "../pages/Industries";
import Contact from "../pages/Contact";

// Optional: Add when ready
// import RetailIntelligence from "../pages/RetailIntelligence";           // new
// import DealerOrderManagement from "../pages/products/DealerOrderManagement";
// import AiChatbot from "../pages/products/AiChatbot";
// import RfidInventory from "../pages/products/RfidInventory";
// import CustomApps from "../pages/products/CustomApps";
// import BlingReward from "../pages/products/BlingReward";

import NotFound from "../pages/NotFound"; // ← create a simple 404 page if missing

export default function AppRoutes() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Solutions – nested for better SEO */}
          <Route
            path="/solutions/anti-counterfeiting"
            element={<AntiCounterfeiting />}
          />
          <Route path="/solutions/track-trace" element={<TrackTrace />} />
          <Route
            path="/solutions/customer-engagement"
            element={<CustomerEngagement />}
          />

          {/* New 4th solution – create RetailIntelligence.jsx or redirect to /products or /industries for MVP */}
          <Route
            path="/solutions/retail-intelligence"
            element={<Navigate to="/products" replace />} // temporary redirect – replace with real page later
            // element={<RetailIntelligence />} // ← uncomment when page exists
          />

          {/* Products */}
          <Route path="/products" element={<Products />} />

          {/* Optional: Deep product links (great for SEO & direct traffic) – add pages later */}
          {/* <Route path="/products/dealer-order-management" element={<DealerOrderManagement />} /> */}
          {/* <Route path="/products/ai-chatbot" element={<AiChatbot />} /> */}
          {/* <Route path="/products/rfid-inventory" element={<RfidInventory />} /> */}
          {/* <Route path="/products/custom-apps" element={<CustomApps />} /> */}
          {/* <Route path="/products/bling-reward" element={<BlingReward />} /> */}

          {/* Other main pages */}
          <Route path="/industries" element={<Industries />} />
          <Route path="/contact" element={<Contact />} />

          {/* Optional: About page (add later when you create About.jsx) */}
          {/* <Route path="/about" element={<About />} /> */}

          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}
