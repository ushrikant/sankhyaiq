import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import StatGrid from "@/components/charts/StatGrid";
import DataViz from "@/components/DataViz";
import * as ai from "@/components/stories/ai";
import * as animals from "@/components/stories/animals";
import * as places from "@/components/stories/places";
import * as money from "@/components/stories/money";
import * as people from "@/components/stories/people";
import * as space from "@/components/stories/space";
import * as searched from "@/components/stories/searched";
import { AqiConverter, EmiCalculator, RunningCost, SavingsCalculator, SipCalculator, TaxCalculator, TaxTable } from "@/components/stories/calculators";
import { GoldNow, RupeeNow, SilverNow } from "@/components/stories/live";
import * as rentbuy from "@/components/stories/rentbuy";
import { RentOrBuy } from "@/components/stories/rentbuycalc";
import * as gaps from "@/components/stories/gaps";
import { PowerBill, SalaryRank } from "@/components/stories/gapcalcs";
import * as world from "@/components/stories/world";

function Callout({ children }: { children: ReactNode }) {
  return (
    <aside className="my-10 rounded-[6px] bg-[#aeddff] px-6 py-5 font-plex text-[17px] text-[#0b2350] leading-relaxed">
      {children}
    </aside>
  );
}

// Story typography and the chart components available inside every .mdx story.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => <h2 className="font-playfair text-[34px] leading-[38px] tracking-[-0.5px] text-navy mt-14 mb-4">{children}</h2>,
    h3: ({ children }) => <h3 className="font-playfair text-xl font-semibold text-navy mt-8 mb-3">{children}</h3>,
    p: ({ children }) => <p className="font-plex text-base sm:text-[17px] text-navy/85 leading-relaxed mb-5">{children}</p>,
    ul: ({ children }) => <ul className="font-plex text-base text-navy/85 leading-relaxed mb-5 list-disc pl-6 space-y-1.5">{children}</ul>,
    ol: ({ children }) => <ol className="font-plex text-base text-navy/85 leading-relaxed mb-5 list-decimal pl-6 space-y-1.5">{children}</ol>,
    a: ({ children, href }) => (
      <a href={href} className="text-cobalt underline underline-offset-2 hover:text-navy" target={href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {children}
      </a>
    ),
    strong: ({ children }) => <strong className="font-semibold text-navy">{children}</strong>,
    table: ({ children }) => (
      <div className="not-prose my-8 overflow-x-auto">
        <table className="w-full font-plex text-sm border-collapse">{children}</table>
      </div>
    ),
    th: ({ children }) => <th className="text-left font-semibold text-navy border-b border-gray-200 py-2 pr-4">{children}</th>,
    td: ({ children }) => <td className="text-navy/85 border-b border-gray-100 py-2 pr-4">{children}</td>,
    StatGrid,
    DataViz,
    ...ai,
    ...animals,
    ...places,
    ...money,
    ...people,
    ...space,
    ...world,
    ...searched,
    ...gaps,
    ...rentbuy,
    RentOrBuy,
    PowerBill,
    SalaryRank,
    GoldNow,
    RupeeNow,
    SilverNow,
    AqiConverter,
    EmiCalculator,
    RunningCost,
    SavingsCalculator,
    SipCalculator,
    TaxCalculator,
    TaxTable,
    Callout,
    ...components,
  };
}
