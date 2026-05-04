import { formatPrice } from "@/components/PriceDisplay";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cartStore";
import { useNavigate } from "@tanstack/react-router";
import {
  Check,
  ChevronRight,
  CreditCard,
  Package,
  QrCode,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const STEPS = ["Shipping", "Payment", "Review"] as const;

interface AddressForm {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  saveAddress: boolean;
}

type PaymentMethod = "upi" | "card" | "cod";

function isAddressComplete(a: AddressForm) {
  return (
    !!a.fullName &&
    !!a.phone &&
    !!a.street &&
    !!a.city &&
    !!a.state &&
    !!a.pincode
  );
}

const PAYMENT_OPTIONS: {
  value: PaymentMethod;
  icon: React.ComponentType<{ size: number; className?: string }>;
  label: string;
  desc: string;
}[] = [
  {
    value: "upi",
    icon: Smartphone,
    label: "UPI",
    desc: "PhonePe, Google Pay, Paytm, BHIM",
  },
  {
    value: "card",
    icon: CreditCard,
    label: "Credit / Debit Card",
    desc: "Visa, Mastercard, RuPay, Amex",
  },
  {
    value: "cod",
    icon: Package,
    label: "Cash on Delivery",
    desc: "Pay when you receive your order",
  },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCartStore();
  const [step, setStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [address, setAddress] = useState<AddressForm>({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    saveAddress: false,
  });

  const subtotal = getTotal();
  const shipping = subtotal > 99900 ? 0 : 9900;
  const total = subtotal + shipping;

  function updateField(field: keyof AddressForm, value: string | boolean) {
    setAddress((prev) => ({ ...prev, [field]: value }));
  }

  function handlePlaceOrder() {
    const orderId = `ORD${Date.now()}`;
    clearCart();
    navigate({ to: "/order-confirmation/$id", params: { id: orderId } });
  }

  const paymentLabel =
    PAYMENT_OPTIONS.find((p) => p.value === paymentMethod)?.label ?? "";

  return (
    <div
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10"
      data-ocid="checkout.page"
    >
      <div className="flex items-center gap-2 mb-2">
        <ShoppingBag size={16} className="text-muted-foreground" />
        <h1 className="font-display text-2xl font-black text-foreground">
          Checkout
        </h1>
      </div>

      {/* Step Breadcrumb */}
      <nav
        aria-label="Checkout steps"
        className="flex items-center gap-1 mb-10 mt-6"
        data-ocid="checkout.steps"
      >
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => i < step && setStep(i)}
              disabled={i >= step}
              className="flex items-center gap-2 disabled:cursor-default"
              aria-current={i === step ? "step" : undefined}
              data-ocid={`checkout.step.${i + 1}`}
            >
              <span
                className={`w-6 h-6 flex items-center justify-center text-[10px] font-bold border-2 transition-smooth ${
                  i < step
                    ? "border-primary bg-primary text-primary-foreground"
                    : i === step
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground"
                }`}
              >
                {i < step ? <Check size={11} /> : i + 1}
              </span>
              <span
                className={`text-xs uppercase tracking-wider font-semibold hidden sm:inline ${
                  i === step
                    ? "text-foreground"
                    : i < step
                      ? "text-primary"
                      : "text-muted-foreground"
                }`}
              >
                {s}
              </span>
            </button>
            {i < STEPS.length - 1 && (
              <ChevronRight size={14} className="text-border mx-1" />
            )}
          </div>
        ))}
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Steps */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step-0"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <h2 className="font-display text-lg font-bold text-foreground">
                  Delivery Address
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs uppercase tracking-wider">
                      Full Name *
                    </Label>
                    <Input
                      value={address.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      className="rounded-none"
                      placeholder="Rahul Sharma"
                      data-ocid="checkout.name_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs uppercase tracking-wider">
                      Phone *
                    </Label>
                    <Input
                      value={address.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className="rounded-none"
                      placeholder="9876543210"
                      type="tel"
                      data-ocid="checkout.phone_input"
                    />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label className="text-xs uppercase tracking-wider">
                      Street Address *
                    </Label>
                    <Input
                      value={address.street}
                      onChange={(e) => updateField("street", e.target.value)}
                      className="rounded-none"
                      placeholder="House/Flat No., Building, Street"
                      data-ocid="checkout.street_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs uppercase tracking-wider">
                      City *
                    </Label>
                    <Input
                      value={address.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      className="rounded-none"
                      placeholder="Mumbai"
                      data-ocid="checkout.city_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs uppercase tracking-wider">
                      State *
                    </Label>
                    <Input
                      value={address.state}
                      onChange={(e) => updateField("state", e.target.value)}
                      className="rounded-none"
                      placeholder="Maharashtra"
                      data-ocid="checkout.state_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs uppercase tracking-wider">
                      Pincode *
                    </Label>
                    <Input
                      value={address.pincode}
                      onChange={(e) => updateField("pincode", e.target.value)}
                      className="rounded-none"
                      placeholder="400001"
                      maxLength={6}
                      data-ocid="checkout.pincode_input"
                    />
                  </div>
                </div>

                {/* Save address checkbox */}
                <div className="flex items-center gap-3 pt-1">
                  <Checkbox
                    id="save-address"
                    checked={address.saveAddress}
                    onCheckedChange={(v) => updateField("saveAddress", !!v)}
                    data-ocid="checkout.save_address_checkbox"
                  />
                  <Label
                    htmlFor="save-address"
                    className="text-sm cursor-pointer"
                  >
                    Save this address for future orders
                  </Label>
                </div>

                <Button
                  type="button"
                  onClick={() => setStep(1)}
                  disabled={!isAddressComplete(address)}
                  className="mt-2 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-widest text-xs h-12 px-8 disabled:opacity-50"
                  data-ocid="checkout.continue_to_payment_button"
                >
                  Continue to Payment
                </Button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <h2 className="font-display text-lg font-bold text-foreground">
                  Payment Method
                </h2>

                <RadioGroup
                  value={paymentMethod}
                  onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
                  className="space-y-3"
                  data-ocid="checkout.payment_method_group"
                >
                  {PAYMENT_OPTIONS.map(({ value, icon: Icon, label, desc }) => (
                    <label
                      key={value}
                      htmlFor={`pay-${value}`}
                      className={`flex items-start gap-4 p-4 border cursor-pointer transition-smooth ${
                        paymentMethod === value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-foreground/40"
                      }`}
                      data-ocid={`checkout.payment_${value}`}
                    >
                      <RadioGroupItem
                        value={value}
                        id={`pay-${value}`}
                        className="mt-0.5 shrink-0"
                      />
                      <div className="flex items-center gap-3 flex-1">
                        <Icon
                          size={20}
                          className="text-muted-foreground shrink-0"
                        />
                        <div>
                          <p className="text-sm font-semibold">{label}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {desc}
                          </p>
                        </div>
                        {value === "upi" && paymentMethod === "upi" && (
                          <div className="ml-auto flex items-center gap-1 text-xs text-primary">
                            <QrCode size={16} />
                            <span>Scan QR</span>
                          </div>
                        )}
                      </div>
                    </label>
                  ))}
                </RadioGroup>

                {/* Card placeholder fields */}
                {paymentMethod === "card" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="bg-muted/30 border border-border p-4 space-y-3"
                  >
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                      Card Details
                    </p>
                    <div className="space-y-2">
                      <Input
                        disabled
                        placeholder="Card Number"
                        className="rounded-none opacity-60 cursor-not-allowed"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          disabled
                          placeholder="MM / YY"
                          className="rounded-none opacity-60 cursor-not-allowed"
                        />
                        <Input
                          disabled
                          placeholder="CVV"
                          className="rounded-none opacity-60 cursor-not-allowed"
                        />
                      </div>
                      <Input
                        disabled
                        placeholder="Name on Card"
                        className="rounded-none opacity-60 cursor-not-allowed"
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground">
                      Card payment gateway integration coming soon. Use UPI or
                      COD.
                    </p>
                  </motion.div>
                )}

                {/* UPI QR placeholder */}
                {paymentMethod === "upi" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="bg-muted/30 border border-border p-4 flex items-center gap-4"
                  >
                    <div className="w-16 h-16 bg-muted flex items-center justify-center border border-border">
                      <QrCode size={32} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        Scan with any UPI app
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        PhonePe · Google Pay · Paytm · BHIM
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-1">
                        Or enter UPI ID at checkout
                      </p>
                    </div>
                  </motion.div>
                )}

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(0)}
                    className="rounded-none text-xs uppercase tracking-wider h-12"
                    data-ocid="checkout.back_to_address_button"
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setStep(2)}
                    className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-widest text-xs h-12 px-8"
                    data-ocid="checkout.review_order_button"
                  >
                    Review Order
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <h2 className="font-display text-lg font-bold text-foreground">
                  Review Your Order
                </h2>

                {/* Delivery Address */}
                <div className="bg-card border border-border p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
                      Delivery To
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep(0)}
                      className="text-xs text-primary hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  <p className="text-sm font-semibold">{address.fullName}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {address.street}, {address.city}, {address.state} —{" "}
                    {address.pincode}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {address.phone}
                  </p>
                </div>

                {/* Payment Method */}
                <div className="bg-card border border-border p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
                      Payment
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs text-primary hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  <p className="text-sm font-semibold">{paymentLabel}</p>
                </div>

                {/* Items */}
                <div className="bg-card border border-border p-4 space-y-3">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-2">
                    Order Items ({items.length})
                  </p>
                  {items.map((item, i) => (
                    <div
                      key={`review-${item.productId}-${item.size}-${item.color}`}
                      className="flex items-center gap-3"
                      data-ocid={`checkout.review_item.${i + 1}`}
                    >
                      <div className="w-12 h-16 shrink-0 overflow-hidden bg-muted">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.size} / {item.color} × {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-semibold shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Total Row */}
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <div className="text-sm text-muted-foreground">
                    Subtotal +{" "}
                    {shipping === 0 ? "Free Shipping" : formatPrice(shipping)}
                  </div>
                  <div className="font-display text-xl font-black text-primary">
                    {formatPrice(total)}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="rounded-none text-xs uppercase tracking-wider h-12"
                    data-ocid="checkout.back_to_payment_button"
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={handlePlaceOrder}
                    className="flex-1 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-xs h-12"
                    data-ocid="checkout.place_order_button"
                  >
                    Place Order — {formatPrice(total)}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sticky Order Summary */}
        <div
          className="lg:sticky lg:top-24 bg-card border border-border p-6 space-y-4 h-fit"
          data-ocid="checkout.order_summary"
        >
          <h2 className="font-display text-base font-bold text-foreground">
            Summary
          </h2>
          <div className="space-y-2 text-sm max-h-48 overflow-y-auto">
            {items.map((item) => (
              <div
                key={`summary-${item.productId}-${item.size}-${item.color}`}
                className="flex justify-between gap-2"
              >
                <span className="text-muted-foreground truncate flex-1 text-xs">
                  {item.name} × {item.quantity}
                </span>
                <span className="shrink-0 text-xs font-medium">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <Separator />
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span
                className={shipping === 0 ? "text-primary font-medium" : ""}
              >
                {shipping === 0 ? "Free" : formatPrice(shipping)}
              </span>
            </div>
          </div>
          <Separator />
          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span className="text-primary text-lg">{formatPrice(total)}</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-[10px] text-muted-foreground pt-1">
            <span>🔒 Secure</span>
            <span>•</span>
            <span>Easy Returns</span>
          </div>
        </div>
      </div>
    </div>
  );
}
