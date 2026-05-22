import { LanguageProvider } from "@/lib/LanguageContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manufacturers from "@/components/Manufacturers";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <Manufacturers />
        <Services />
        <WhyUs />
        <QuoteForm />
        <FAQ />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
