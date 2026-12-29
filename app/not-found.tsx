import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="wrap py-20">
        <h1 className="h-page">This page does not exist</h1>
        <p className="t-lead mt-4 mb-8">It may have moved or the address may be wrong.</p>
        <Link href="/" className="btn">Back to home</Link>
      </main>
      <Footer />
    </>
  );
}
