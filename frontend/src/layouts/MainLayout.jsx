import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyButtons from "../components/StickyButtons";

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="grow">{children}</main>
      <Footer />
      <StickyButtons />
    </div>
  );
}
