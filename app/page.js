// pages/index.js (إذا كنت تستخدم Pages Router)
// أو app/page.js (إذا كنت تستخدم App Router)

import Head from "next/head";
import HeroSection from "../app/components/Hero";
import AboutUs from "../app/components/AboutUs";
import WhatWeDo from "../app/components/Services";
import WhyUs from "../app/components/WhyUs";
import Contact from "../app/components/Contact";

export default function LandingPage() {
  return (
    <>
      <Head>
        <title>Apex Company - نبني الهوية الرقمية للمطاعم</title>
        <meta
          name="description"
          content="Apex Company: مواقع مطاعم Next.js قوية وحملات إعلانية مستهدفة."
        />
      </Head>

      <main className="min-h-screen bg-gray-50 font-sans">
        {/* لا نحتاج لـ Navbar طالما الصفحة هي بطاقة تعريف واحدة */}
        <HeroSection />
        <div className="container mx-auto px-4">
          <AboutUs />
          <WhatWeDo />
          <WhyUs />
        </div>
        <Contact />
      </main>
    </>
  );
}
