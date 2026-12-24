import { pageMeta } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import AgeBandTabs from "@/components/universe/AgeBandTabs";
import Footer from "@/components/Footer";

export const metadata = pageMeta({
  title: "History of the Universe: Big Bang to today | SankhyaIQ",
  description: "The story of the universe, from the Big Bang to today, told for every age.",
  path: "/universe",
  image: "history-of-the-universe",
});

export default function UniversePage() {
  return (
    <>
      <Navbar />
      <AgeBandTabs />
      <Footer />
    </>
  );
}
