import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import { products } from "../data/products";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function ProductsSection() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Modular Tools"
          title="Our"
          highlight="Product Suite"
          subtitle="From QR-powered loyalty to AI automation and RFID tracking — modular tools built for scalable growth."
        />

        {/* 6-col grid: rows of 3, and a last row of 2 stretches to fill (5 products) */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {products.map((p, i) => {
            const lastTwo = products.length % 3 === 2 && i >= products.length - 2;
            return (
              <Reveal
                key={p.id}
                delay={(i % 3) * 0.08}
                className={lastTwo ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <ProductCard {...p} />
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            to="/products"
            className="group inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-all"
          >
            View all products
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
