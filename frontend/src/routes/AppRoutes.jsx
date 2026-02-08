import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import AntiCounterfeiting from "../pages/AntiCounterfeiting";
import TrackTrace from "../pages/TrackTrace";
import CustomerEngagement from "../pages/CustomerEngagement";
import Products from "../pages/Products";
import Industries from "../pages/Industries";
import Contact from "../pages/Contact";

export default function AppRoutes() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/solutions/anti-counterfeiting"
            element={<AntiCounterfeiting />}
          />
          <Route path="/solutions/track-trace" element={<TrackTrace />} />
          <Route
            path="/solutions/customer-engagement"
            element={<CustomerEngagement />}
          />
          <Route path="/products" element={<Products />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}
