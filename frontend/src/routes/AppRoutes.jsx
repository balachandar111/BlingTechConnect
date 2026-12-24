// src/routes/AppRoutes.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

// Pages
import Home from "../pages/Home.jsx";
import Contact from "../pages/Contact.jsx";
import Industries from "../pages/Industries.jsx";
import Products from "../pages/Products.jsx";
import Solutions from "../pages/Solutions.jsx";
import Careers from "../pages/Careers.jsx";

import TermsAndConditions from "../pages/TermsAndConditions.jsx";
import PrivacyPolicy from "../pages/PrivacyPolicy.jsx";
import RefundPolicy from "../pages/RefundPolicy.jsx";
import NotFound from "../pages/NotFound.jsx";

import AntiCounterfeiting from "../pages/solutions/AntiCounterfeiting.jsx";
import TrackTrace from "../pages/solutions/TrackTrace.jsx";
import CustomerEngagement from "../pages/solutions/CustomerEngagement.jsx";
import RetailIntelligence from "../pages/solutions/RetailIntelligence.jsx";
import DigitalWarranty from "../pages/solutions/DigitalWarranty.jsx";
import AiDashboard from "../pages/solutions/AiDashboard.jsx";

import DealerOrderManagement from "../pages/products/DealerOrderManagement.jsx";
import AiChatbot from "../pages/products/AiChatbot.jsx";
import RfidInventory from "../pages/products/RfidInventory.jsx";
import CustomApps from "../pages/products/CustomApps.jsx";
import BlingReward from "../pages/products/BlingReward.jsx";

import BrandDevelopment from "../pages/services/BrandDevelopment.jsx";
import TechGapAnalysis from "../pages/services/TechGapAnalysis.jsx";
import BusinessStrategy from "../pages/services/BusinessStrategy.jsx";
import ErpIntegration from "../pages/services/ErpIntegration.jsx";
import CloudServices from "../pages/services/CloudServices.jsx";
import Ams from "../pages/services/Ams.jsx";
import QuickCommerceOptimization from "../pages/services/QuickCommerceOptimization.jsx";
import EcommerceOptimization from "../pages/services/EcommerceOptimization.jsx";
import QuickCommerceHome from "../pages/quick-commerce/QuickCommerceHome.jsx";
import QcServices from "../pages/quick-commerce/QcServices.jsx";
import QcPlatforms from "../pages/quick-commerce/QcPlatforms.jsx";
import QcPlatformDetail from "../pages/quick-commerce/QcPlatformDetail.jsx";
import QcHowWeWork from "../pages/quick-commerce/QcHowWeWork.jsx";
import QcPricing from "../pages/quick-commerce/QcPricing.jsx";
import SocialIntelligence from "../pages/solutions/SocialIntelligence.jsx";

export default function AppRoutes() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Solutions  */}
          <Route path="/solutions" element={<Solutions />} />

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
          <Route
            path="/solutions/social-intelligence"
            element={<SocialIntelligence />}
          />
          <Route
            path="/solutions/digital-warranty"
            element={<DigitalWarranty />}
          />
          <Route
            path="/solutions/ai-dashboard"
            element={<AiDashboard />}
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
            path="/services/quick-commerce-optimization"
            element={<QuickCommerceOptimization />}
          />
          <Route
            path="/services/ecommerce-optimization"
            element={<EcommerceOptimization />}
          />

          <Route
            path="/services/erp-integration"
            element={<ErpIntegration />}
          />

          <Route path="/services/cloud-services" element={<CloudServices />} />
          <Route path="/services/ams" element={<Ams />} />

          {/* Quick Commerce hub */}
          <Route path="/quick-commerce" element={<QuickCommerceHome />} />
          <Route path="/quick-commerce/services" element={<QcServices />} />
          <Route path="/quick-commerce/platforms" element={<QcPlatforms />} />
          <Route path="/quick-commerce/platforms/:slug" element={<QcPlatformDetail />} />
          <Route path="/quick-commerce/how-we-work" element={<QcHowWeWork />} />
          <Route path="/quick-commerce/pricing" element={<QcPricing />} />

          {/* Other main pages */}
          <Route path="/industries" element={<Industries />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/about" element={<About />} /> */}

          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/refund" element={<RefundPolicy />} />

          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}
