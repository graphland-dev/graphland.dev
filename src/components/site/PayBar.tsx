import { cn } from "@/lib/cn";

/** The payment methods, as SSLCOMMERZ publishes them. */
export function PayBar({ className }: { className?: string }) {
  return (
    <a href="https://www.sslcommerz.com/" target="_blank" rel="noopener noreferrer" className={cn("mx-auto block w-full max-w-[900px] overflow-hidden rounded-2xl bg-white p-2.5", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://securepay.sslcommerz.com/public/image/SSLCommerz-Pay-With-logo-All-Size-01.png" alt="Pay with SSLCOMMERZ: cards, mobile wallets and internet banking" loading="lazy" width={5235} height={586} className="h-auto w-full" />
    </a>
  );
}
