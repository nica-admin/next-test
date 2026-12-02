// app/privacy-policy/page.tsx
import Script from "next/script";

export default function PrivacyPage() {
  const privacyPortalId = "45405801";
  const privacyEmbedId = "213340605245";
  const privacyElementId = "hs-embed-213340605245-m4ddh3";

  return (
    <main className="w-full px-8 py-8">

      {/* Target container for the HubSpot embed */}
      <div id={privacyElementId} />
      
      {/* Load HubSpot script + init it from one inline Script */}
      <Script
        id="hubspot-privacy-embed"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              var script = document.createElement("script");
              script.src = "https://js.hubspot.com/content-embed/v1.js";
              script.onload = function () {
                if (window.hbspt && window.hbspt.content && window.hbspt.content.create) {
                  window.hbspt.content.create({
                    region: "na1",
                    portalId: "${privacyPortalId}",
                    embedId: "${privacyEmbedId}",
                    elementId: "${privacyElementId}"
                  });
                }
              };
              document.head.appendChild(script);
            })();
          `,
        }}
      />
    </main>
  );
}