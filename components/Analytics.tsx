import Script from "next/script";
import { site } from "@/lib/site";

// Google Analytics. Runs only on the live domain, so previews and local work are not counted.
// Advertising features are off everywhere. In the EEA, the UK and Switzerland no analytics cookies are set.
const NO_COOKIES = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");

export default function Analytics() {
  const id = site.analyticsId;
  if (!id) return null;
  return (
    <Script id="ga" strategy="afterInteractive">
      {`if(/(^|\\.)sankhyaiq\\.in$/.test(location.hostname)){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(NO_COOKIES)}});gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());gtag('config','${id}',{allow_google_signals:false,allow_ad_personalization_signals:false});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${id}';document.head.appendChild(s)}`}
    </Script>
  );
}
