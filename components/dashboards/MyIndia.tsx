import { Board } from "@/components/play/lazy";
import { boardFacts } from "@/lib/board";
import { getRates } from "@/lib/live";

// The figures are read on the server. Choosing and arranging happens in the browser.
export default async function MyIndia() {
  return <Board facts={boardFacts(await getRates())} />;
}
