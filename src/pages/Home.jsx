import React, { useState } from "react";
import Hero from "@/components/home/Hero";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HotDeals from "@/components/home/HotDeals";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Reviews from "@/components/home/Reviews";
import BranchLocator from "@/components/home/BranchLocator";
import FAQ from "@/components/home/FAQ";
import ContactCTA from "@/components/home/ContactCTA";
import QuickView from "@/components/QuickView";
import InquiryDrawer from "@/components/InquiryDrawer";

export default function Home() {
  const [quickView, setQuickView] = useState(null);
  const [inquiry, setInquiry] = useState({ open: false, product: null });

  const openInquiry = (p) => { setQuickView(null); setInquiry({ open: true, product: p }); };

  return (
    <>
      <Hero />
      <FeaturedCategories />
      <FeaturedProducts onQuickView={setQuickView} onInquire={openInquiry} />
      <HotDeals />
      <WhyChooseUs />
      <Reviews />
      <BranchLocator />
      <FAQ />
      <ContactCTA />

      <QuickView product={quickView} onClose={() => setQuickView(null)} onInquire={openInquiry} />
      <InquiryDrawer open={inquiry.open} productName={inquiry.product?.name} onClose={() => setInquiry({ open: false, product: null })} />
    </>
  );
}