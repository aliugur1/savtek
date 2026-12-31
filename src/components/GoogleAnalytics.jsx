import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function GoogleAnalytics() {
  const location = useLocation();
  const [consented, setConsented] = useState(() => localStorage.getItem("kvkk-consent") === "accepted");
  // Ziyaretçi çerezleri kabul etmeden analitik yüklenmez
  const trackingId = consented ? import.meta.env.VITE_GA_TRACKING_ID : undefined;

  useEffect(() => {
    const accept = () => setConsented(true);
    window.addEventListener("kvkk-consent", accept);
    return () => window.removeEventListener("kvkk-consent", accept);
  }, []);

  // Initialize GA script once
  useEffect(() => {
    if (!trackingId) {
      return;
    }

    // Check if script already exists
    const existingScript = document.querySelector(
      `script[src*="googletagmanager.com/gtag/js"]`
    );

    if (!existingScript) {
      // Load Google Analytics script only once
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
      document.head.appendChild(script);

      // Initialize gtag function
      window.dataLayer = window.dataLayer || [];
      // gtag.js dizi değil, arguments nesnesi bekler
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", trackingId, { send_page_view: false });
    }
  }, [trackingId]);

  // Track page views on route change
  useEffect(() => {
    if (!trackingId || !window.gtag) {
      return;
    }

    window.gtag("config", trackingId, {
      page_path: location.pathname + location.search,
    });
  }, [trackingId, location]);

  return null;
}

export default GoogleAnalytics;
