"use client";

import { useEffect, useState } from "react";

interface PaymentProcessorProps {
  onPaymentMethodChange?: (id: number) => void;
}

export function PaymentProcessor({ onPaymentMethodChange }: PaymentProcessorProps) {
  const [paymentMethod, setPaymentMethod] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    if (paymentMethod !== 0 && onPaymentMethodChange) {
      onPaymentMethodChange(paymentMethod);
    }
  }, [paymentMethod, onPaymentMethodChange]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3 px-3">
        {[
          { id: "1", label: "Cash", icon: "💵" },
          { id: "2", label: "QRIS", icon: "🏦" },
          { id: "3", label: "Card", icon: "💳" },
          { id: "4", label: "E-Wallet", icon: "📱" },
        ].map((method) => (
          <button
            key={method.id}
            onClick={() => {
              setPaymentMethod(Number(method.id));
              setErrorMessage("");
            }}
            className={`w-[calc(50%-0.375rem)] p-3 rounded-lg border-2 transition-all ${
              paymentMethod == method.id
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            }`}
          >
            <div className="text-2xl mb-1">{method.icon}</div>
            <div className="text-xs font-medium">{method.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
