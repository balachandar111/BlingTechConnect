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
import AntiCounterfeiting from "../pages/solutions/AntiCounterfeiting";
import TrackTrace from "../pages/solutions/TrackTrace";
import CustomerEngagement from "../pages/solutions/CustomerEngagement";
import Products from "../pages/Products";
import Industries from "../pages/Industries";
import Contact from "../pages/Contact";

import NotFound from "../pages/NotFound"; // ← create a simple 404 page if missing
import RetailIntelligence from "../pages/solutions/RetailIntelligence";
import DealerOrderManagement from "../pages/products/DealerOrderManagement";
import AiChatbot from "../pages/products/AiChatbot";
import RfidInventory from "../pages/products/RfidInventory";
import CustomApps from "../pages/products/CustomApps";
import BlingReward from "../pages/products/BlingReward";
import BrandDevelopment from "../pages/services/BrandDevelopment";
import TechGapAnalysis from "../pages/services/TechGapAnalysis";
import BusinessStrategy from "../pages/services/BusinessStrategy";
import ErpIntegration from "../pages/services/ErpIntegration";
import CloudServices from "../pages/services/CloudServices";
import Ams from "../pages/services/Ams";

export default function AppRoutes() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Solutions  */}
          <Route
            path="/solutions/anti-counterfeiting"
            element={<AntiCounterfeiting />}
          />
          <Route path="/solutions/track-trace" element={<TrackTrace />} />
          <Route
            path="/solutions/customer-engagement"
            element={<CustomerEngagement />}
          />
          <Route
            path="/solutions/retail-intelligence"
            element={<RetailIntelligence />}
          />

          {/* Products */}
          <Route path="/products" element={<Products />} />
          <Route
            path="/products/dealer-order-management"
            element={<DealerOrderManagement />}
          />
          <Route path="/products/rfid-inventory" element={<RfidInventory />} />
          <Route path="/products/custom-apps" element={<CustomApps />} />
          <Route path="/products/ai-chatbot" element={<AiChatbot />} />
          <Route path="/products/bling-reward" element={<BlingReward />} />

          {/* Services */}
          <Route
            path="/services/brand-development"
            element={<BrandDevelopment />}
          />
          <Route
            path="/services/tech-gap-analysis"
            element={<TechGapAnalysis />}
          />

          <Route
            path="/services/business-strategy"
            element={<BusinessStrategy />}
          />

          <Route
            path="/services/erp-integration"
            element={<ErpIntegration />}
          />

          <Route path="/services/cloud-services" element={<CloudServices />} />
          <Route path="/services/ams" element={<Ams />} />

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
