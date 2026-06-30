import React, { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { MessageCircle } from "lucide-react";
import { waLink, formatPrice } from "@/lib/site";

export default function InstallmentCalculator({ price, productName }) {
  const [months, setMonths] = useState(6);
  const monthly = Math.ceil(price / months);

  return (
    <div className="rounded-3xl border border-border bg-[#F5F5F7] dark:bg-muted/40 p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Installment calculator</h3>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">0% sample plan</span>
      </div>
      <div className="mt-6 flex items-end justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Estimated monthly</p>
          <p className="text-4xl font-bold tracking-tight text-primary mt-1">{formatPrice(monthly)}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Term</p>
          <p className="text-2xl font-bold mt-1">{months} mo</p>
        </div>
      </div>
      <div className="mt-6">
        <Slider value={[months]} min={3} max={24} step={3} onValueChange={(v) => setMonths(v[0])} />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>3 mo</span><span>24 mo</span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground mt-4">Illustrative estimate only. Final terms depend on the provider and approval.</p>
      <a
        href={waLink(`Hi! I'd like to check installment eligibility for the ${productName} — around ${formatPrice(monthly)}/mo for ${months} months.`)}
        target="_blank" rel="noopener noreferrer"
        className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 rounded-xl hover:opacity-90 transition"
      >
        <MessageCircle className="w-4 h-4" /> Check eligibility via WhatsApp
      </a>
    </div>
  );
}