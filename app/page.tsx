import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <section className="cta container">
          <h2>Try it on a document you already have</h2>
          <Link href="/upload" className="btn btn-solid btn-lg">
            Upload a document
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
