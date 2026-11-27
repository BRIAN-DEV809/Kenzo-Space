"use client";
import { useState } from "react";
import { X, Phone, Loader2, CheckCircle, XCircle, CreditCard } from "lucide-react";

type Props = {
  bookingId: number;
  amount: number;
  onClose: () => void;
  onSuccess: () => void;
};

type Step = "form" | "waiting" | "success" | "error";

export default function MpesaPayModal({ bookingId, amount, onClose, onSuccess }: Props) {
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState<Step>("form");
  const [error, setError] = useState("");
  const [checkoutId, setCheckoutId] = useState("");
  const [receipt, setReceipt] = useState("");

  async function initiatePayment() {
    if (!phone || phone.length < 9) { setError("Enter a valid phone number"); return; }
    setError(""); setStep("waiting");

    try {
      const res = await fetch("/api/payments/mpesa/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId, phone }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Payment initiation failed"); setStep("error"); return; }
      setCheckoutId(data.checkoutRequestId);
      pollStatus(data.checkoutRequestId);
    } catch { setError("Network error"); setStep("error"); }
  }

  function pollStatus(cid: string) {
    let attempts = 0;
    const interval = setInterval(async () => {
      attempts++;
      if (attempts > 20) { clearInterval(interval); setError("Payment timed out. Check your phone."); setStep("error"); return; }
      try {
        const res = await fetch(`/api/payments/mpesa/status?checkoutId=${cid}`);
        const data = await res.json();
        if (data.payment?.status === "paid") {
          clearInterval(interval);
          setReceipt(data.payment.mpesaReceiptNumber || "");
          setStep("success");
          setTimeout(onSuccess, 2000);
        } else if (data.payment?.status === "failed") {
          clearInterval(interval);
          setError("Payment was declined or cancelled.");
          setStep("error");
        }
      } catch { /* keep polling */ }
    }, 3000);
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-green-600" />
            </div>
            <h2 className="font-semibold text-slate-900">Pay with M-Pesa</h2>
          </div>
          {step !== "waiting" && <button onClick={onClose}><X className="w-5 h-5 text-slate-400 hover:text-slate-600" /></button>}
        </div>

        {step === "form" && (
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-slate-900">KES {amount.toLocaleString()}</div>
              <div className="text-xs text-slate-400 mt-0.5">Booking #{bookingId}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />M-Pesa Phone</span>
              </label>
              <input value={phone} onChange={e=>setPhone(e.target.value)} type="tel" placeholder="e.g. 0712345678"
                className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
            </div>
            <button onClick={initiatePayment}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
              <CreditCard className="w-4 h-4" />Send STK Push
            </button>
            <p className="text-xs text-slate-400 text-center">You will receive an M-Pesa prompt on your phone</p>
          </div>
        )}

        {step === "waiting" && (
          <div className="text-center py-6">
            <Loader2 className="w-10 h-10 text-green-500 animate-spin mx-auto mb-4" />
            <h3 className="font-semibold text-slate-900 mb-2">Waiting for payment...</h3>
            <p className="text-slate-500 text-sm">Check your phone for the M-Pesa prompt</p>
            <p className="text-slate-400 text-xs mt-2">KES {amount.toLocaleString()}</p>
          </div>
        )}

        {step === "success" && (
          <div className="text-center py-6">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-900 mb-1">Payment Successful!</h3>
            {receipt && <p className="text-slate-500 text-sm">Receipt: <span className="font-mono font-medium">{receipt}</span></p>}
            <p className="text-slate-400 text-xs mt-2">Your booking is now confirmed</p>
          </div>
        )}

        {step === "error" && (
          <div className="text-center py-6">
            <XCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-900 mb-2">Payment Failed</h3>
            <p className="text-slate-500 text-sm mb-4">{error}</p>
            <div className="flex gap-3">
              <button onClick={()=>setStep("form")} className="flex-1 border border-slate-200 text-slate-600 py-2 rounded-lg text-sm hover:bg-slate-50">Try Again</button>
              <button onClick={onClose} className="flex-1 border border-slate-200 text-slate-600 py-2 rounded-lg text-sm hover:bg-slate-50">Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
