import Script from "next/script";

/** Public browser collection settings; never use a server write key here. */
export default function NeksoraAnalytics() {
  return (
    <Script
      id="neksora-tracker"
      strategy="afterInteractive"
      src={
        process.env.NEXT_PUBLIC_NEKSORA_SCRIPT_URL ||
        "https://neksora.hiteshsolanki4623.workers.dev/tracker.js"
      }
      data-project-key={
        process.env.NEXT_PUBLIC_NEKSORA_PROJECT_KEY ||
        "pk_b23beb3b9916d0704335efa25d4caaac83d542ed4ca3afe8151b83d1d71e2e0f"
      }
      data-endpoint={
        process.env.NEXT_PUBLIC_NEKSORA_ENDPOINT ||
        "https://neksora.onrender.com/v1/batch"
      }
      data-collect-campaigns="false"
      data-mode="anonymous"
      data-consent="granted"
    />
  );
}
