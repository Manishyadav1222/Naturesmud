'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Lock,
  Truck,
  CreditCard,
  Banknote,
  Upload,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Building2,
  QrCode,
  MessageCircle,
  X,
  Sparkles,
  ArrowRight,
  Tag,
  Gift,
  Printer,
  User,
  Activity,
  Send,
  Radio,
  Clock,
  Package,
  Download,
} from 'lucide-react';
import { useCartStore, resolveCartProduct } from '@/lib/store/cart-store';
import { useOrderStore } from '@/lib/store/order-store';
import { formatPrice } from '@/lib/utils';
import { ordersApi, resolveBackendProductId } from '@/lib/orders-api';
import { validateCouponCode } from '@/lib/coupons';
import { trackEcommerceEvent } from '@/lib/analytics';
import {
  buildOrderAttributionData,
  SELF_REPORTED_SOURCES,
  setSelfReportedSource,
} from '@/lib/attribution';
import OrderInvoice from '@/components/OrderInvoice';

const VALLEY_CITIES = [
  'kathmandu',
  'lalitpur',
  'bhaktapur',
  'patan',
  'thimi',
  'kirtipur',
  'madhyapur thimi',
  'gongabu',
  'samakhushi',
  'kupondol',
  'chabahil',
  'kapan',
  'baluwatar',
  'baneshwor',
  'maharajgunj',
  'budhanilkantha',
  'jorpati',
  'tokha',
];

function isKathmanduValley(city: string, province: string, explicitValleyChoice?: boolean): boolean {
  if (explicitValleyChoice !== undefined) return explicitValleyChoice;
  const cleanCity = city.trim().toLowerCase();
  if (VALLEY_CITIES.some((v) => cleanCity.includes(v))) return true;
  if (province.toLowerCase() === 'bagmati' && (cleanCity === 'ktm' || cleanCity === '' || cleanCity.includes('valley'))) {
    return true;
  }
  return false;
}

const MAJOR_OUTSIDE_VALLEY_CITIES = [
  'pokhara',
  'chitwan',
  'bharatpur',
  'butwal',
  'biratnagar',
  'dharan',
  'nepalgunj',
  'hetauda',
  'itahari',
  'birtamod',
  'damak',
  'bhairahawa',
];

export default function CheckoutPage() {
  const { items, getSubtotal, clearCart } = useCartStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Kathmandu',
    province: 'Bagmati',
    zip: '',
    note: '',
  });

  const [deliveryRegion, setDeliveryRegion] = useState<'inside_valley' | 'outside_valley'>('inside_valley');
  const [paymentMethod, setPaymentMethod] = useState<'fonepay' | 'cod'>('cod');
  
  // Coupon state
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; type: 'percentage' | 'fixed'; value: number } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  // Receipt state
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
  const [receiptUrl, setReceiptUrl] = useState<string | null>(null);
  const [paymentReference, setPaymentReference] = useState('');
  const [isUploadingReceipt, setIsUploadingReceipt] = useState(false);

  // Copied feedback
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Order submission state
  const [placed, setPlaced] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<any>(null);
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [savedOrderedItems, setSavedOrderedItems] = useState<any[]>([]);
  const [selfReportedSource, setSelfReportedSourceState] = useState<string>('');

  const [mounted, setMounted] = useState(false);

  // Auto-fill registered user credentials & delivery details on mount
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem('naturesmud_user');
      if (saved) {
        const userObj = JSON.parse(saved);
        if (userObj && (userObj.name || userObj.email)) {
          setCurrentUser(userObj);
          setForm((prev) => ({
            ...prev,
            name: prev.name || userObj.name || '',
            email: prev.email || userObj.email || '',
            phone: prev.phone || userObj.phone || '',
          }));
        }
      }
    } catch {
      // Non-blocking fallback
    }
  }, []);

  const isValley = deliveryRegion === 'inside_valley';

  // Strict numerical calculations
  const subtotal = useMemo(() => {
    return items.reduce((acc, item) => {
      const product = resolveCartProduct(item);
      const price = typeof product.price === 'number' && !isNaN(product.price) ? product.price : 0;
      const qty = typeof item.quantity === 'number' && !isNaN(item.quantity) && item.quantity > 0 ? item.quantity : 1;
      return acc + (price * qty);
    }, 0);
  }, [items]);

  const discount = useMemo(() => {
    if (!appliedCoupon || subtotal === 0) return 0;
    const check = validateCouponCode(appliedCoupon.code, subtotal);
    if (!check.valid) return 0;
    return check.discountAmount;
  }, [appliedCoupon, subtotal]);

  // Revalidate applied coupon when cart subtotal changes
  useEffect(() => {
    if (!appliedCoupon || placed || subtotal === 0) return;
    const check = validateCouponCode(appliedCoupon.code, subtotal);
    if (!check.valid) {
      setAppliedCoupon(null);
      setCouponSuccess(null);
      setCouponError(check.message);
    }
  }, [subtotal, appliedCoupon, placed]);

  // Delivery rules: Inside Valley Rs. 100, Major Outside Valley Cities Rs. 150, Other Regions Rs. 200 (Free over Rs. 3,000)
  // Dashain Bonus Gift: Free Himalayan Pink Salt (200 GM) on orders over Rs. 5,000+
  const freeShippingThreshold = 3000;
  const freePinkSaltThreshold = 5000;
  const unlockedFreeShipping = subtotal >= freeShippingThreshold;
  const unlockedFreePinkSalt = subtotal >= freePinkSaltThreshold;

  const isMajorCity = useMemo(() => {
    const clean = (form.city || '').trim().toLowerCase();
    return MAJOR_OUTSIDE_VALLEY_CITIES.some((c) => clean.includes(c));
  }, [form.city]);

  const standardShippingFee = isValley ? 100 : isMajorCity ? 150 : 200;
  const shipping = subtotal === 0 || unlockedFreeShipping ? 0 : standardShippingFee;

  const total = Math.max(0, subtotal - discount + shipping);

  const [paymentSwitchWarning, setPaymentSwitchWarning] = useState(false);

  // If outside valley is selected, force FonePay QR — notify user explicitly
  useEffect(() => {
    if (!isValley && paymentMethod === 'cod') {
      setPaymentMethod('fonepay');
      setPaymentSwitchWarning(true);
      setTimeout(() => setPaymentSwitchWarning(false), 5000);
    }
  }, [isValley, paymentMethod]);

  // Handle city typing to auto-detect valley
  const handleCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, city: val }));
    const detectedValley = isKathmanduValley(val, form.province);
    setDeliveryRegion(detectedValley ? 'inside_valley' : 'outside_valley');
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const beginCheckoutFiredRef = useRef(false);

  // Fire begin_checkout once when checkout opens with items
  useEffect(() => {
    if (!mounted || items.length === 0 || beginCheckoutFiredRef.current) return;
    beginCheckoutFiredRef.current = true;
    trackEcommerceEvent('begin_checkout', {
      value: subtotal,
      items: items.map((item) => {
        const product = resolveCartProduct(item) as any;
        return {
          item_id: product.sku || product.slug || item.productId,
          item_name: product.official_label_name || product.name,
          item_category: product.categorySlug || '',
          price: product.price,
          quantity: item.quantity,
        };
      }),
    });
  }, [mounted, items, subtotal]);

  const [isValidatingCoupon, setIsValidatingCoupon] = useState(false);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    setCouponSuccess(null);

    const cleanCode = couponCodeInput.trim().toUpperCase();
    if (!cleanCode) return;

    setIsValidatingCoupon(true);
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: cleanCode, subtotal }),
      });
      const data = await res.json();
      if (data.success && data.coupon) {
        setAppliedCoupon({
          code: data.coupon.code,
          type: data.coupon.type,
          value: data.coupon.value,
        });
        setCouponSuccess(data.message || `Coupon "${cleanCode}" applied!`);
        trackEcommerceEvent('coupon_apply', {
          coupon: data.coupon.code,
          discount_amount: data.discountAmount || 0,
          value: subtotal,
        });
      } else {
        setCouponError(data.message || 'Invalid or inactive coupon code.');
      }
    } catch {
      setCouponError('Could not validate coupon. Please try again.');
    } finally {
      setIsValidatingCoupon(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCodeInput('');
    setCouponSuccess(null);
    setCouponError(null);
  };

  const handleReceiptChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setReceiptFile(file);
    const objectUrl = URL.createObjectURL(file);
    setReceiptPreview(objectUrl);
    setIsUploadingReceipt(true);
    setError(null);

    try {
      const uploadData = new FormData();
      uploadData.append('receipt', file);

      const res = await fetch('/api/upload/receipt', {
        method: 'POST',
        body: uploadData,
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setReceiptUrl(data.url);
      } else {
        setError(data.message || 'Failed to upload receipt slip.');
      }
    } catch {
      setError('Network error while uploading payment receipt.');
    } finally {
      setIsUploadingReceipt(false);
    }
  };

  const removeReceipt = () => {
    setReceiptFile(null);
    setReceiptPreview(null);
    setReceiptUrl(null);
  };

  const submittingRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || placing) return;
    setError(null);

    const cleanName = form.name.trim();
    const cleanPhone = form.phone.replace(/[\s-]/g, '');
    const cleanEmail = form.email.trim();
    const cleanAddress = form.address.trim();
    const cleanCity = form.city.trim();

    if (cleanName.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }

    if (!/^(?:\+?977)?(?:9[78]\d{8}|01\d{7})$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit Nepal mobile number (e.g. 98XXXXXXXX or 97XXXXXXXX).');
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    if (cleanAddress.length < 3 || cleanCity.length < 2) {
      setError('Please enter a complete delivery street address and city.');
      return;
    }

    // Validate Outside Valley Payment
    if (!isValley && paymentMethod === 'cod') {
      setError('Cash on Delivery is available exclusively in Kathmandu Valley. Please pay via FonePay QR in advance.');
      return;
    }

    if (!isValley && paymentMethod === 'fonepay' && !receiptUrl && !paymentReference) {
      setError('Please upload your FonePay payment screenshot / slip receipt to confirm your outside-valley order.');
      return;
    }

    submittingRef.current = true;
    setPlacing(true);
    try {
      const resolvedItems: { product_id: number; quantity: number }[] = [];
      for (const item of items) {
        const cartProduct = resolveCartProduct(item);
        const backendId = (await resolveBackendProductId(cartProduct.slug || item.productId)) || 1;
        resolvedItems.push({ product_id: backendId, quantity: item.quantity });
      }

      if (resolvedItems.length === 0) throw new Error('Your cart is empty.');

      const freeSaltGiftNote = unlockedFreePinkSalt
        ? ' [FREE SALT OFFER: FREE Himalayan Pink Salt (200 GM) Included]'
        : '';
      const attr = buildOrderAttributionData(selfReportedSource);

      const orderPayload = {
        items: resolvedItems,
        shipping_name: form.name,
        shipping_phone: form.phone,
        shipping_email: form.email,
        shipping_address: form.address,
        shipping_city: form.city,
        shipping_zone: form.province,
        payment_method: paymentMethod,
        coupon_code: appliedCoupon?.code,
        receipt_image: receiptUrl || undefined,
        payment_reference: paymentReference || undefined,
        is_valley: isValley,
        notes: `${form.note || ''}${freeSaltGiftNote} ${attr.noteTag}`.trim(),
        traffic_channel: attr.traffic_channel,
        first_touch_channel: attr.first_touch_channel,
        utm_source: attr.utm_source,
        utm_medium: attr.utm_medium,
        utm_campaign: attr.utm_campaign,
        referrer_host: attr.referrer_host,
        landing_page: attr.landing_page,
        self_reported_source: attr.self_reported_source,
      };

      const order = await ordersApi.create(orderPayload);
      setPlacedOrder(order);

      const finalRecordedTotal = Number(order.total) || total;

      const orderItems = items.map((it) => {
        const cartProduct = resolveCartProduct(it);
        return {
          name: cartProduct.name || String(it.productId),
          quantity: it.quantity,
          price: cartProduct.price,
          image: cartProduct.image || '/products/sweet-potato-powder.jpg',
          weight: cartProduct.weight || '100g',
        };
      });

      if (unlockedFreePinkSalt) {
        orderItems.push({
          name: '🧂 FREE Himalayan Pink Salt (Free Salt Offer)',
          quantity: 1,
          price: 0,
          image: '/products/pink-salt.jpg',
          weight: '200 GM',
        });
      }

      setSavedOrderedItems(orderItems);

      useOrderStore.getState().addOrder({
        orderNumber: order.order_number,
        total: finalRecordedTotal,
        itemsCount: items.length,
        status: order.status || (receiptUrl ? 'processing' : 'pending'),
        customerName: form.name,
        customerPhone: form.phone,
        customerEmail: form.email,
        shippingName: form.name,
        shippingCity: form.city,
        shippingAddress: form.address,
        deliveryRegion,
        paymentMethod,
        paymentReference,
        items: orderItems,
      });

      // Construct rich invoice lines for immediate WhatsApp dispatch
      const isOrderReady = Boolean(receiptUrl || paymentMethod === 'fonepay');
      const cleanOrderNumber = order.order_number.replace(/[^a-zA-Z0-9_-]/g, '');
      const invoiceNumber = `INV-${cleanOrderNumber}`;
      const invoiceDownloadUrl = `https://naturesmud.com/api/orders/${encodeURIComponent(cleanOrderNumber)}/invoice`;

      const itemsListText = orderItems
        .map((it, i) => {
          let rawWeight = it.weight ? String(it.weight).trim() : '';
          if (rawWeight && /^\d+(\.00)?$/.test(rawWeight)) {
            rawWeight = `${parseFloat(rawWeight)} GM`;
          }
          const weightDisplay = rawWeight ? ` (${rawWeight})` : '';
          return `  ${i + 1}. *${it.name}${weightDisplay}*\n     • Qty: ${it.quantity} × Rs. ${it.price.toLocaleString()} = *Rs. ${(it.price * it.quantity).toLocaleString()}*`;
        })
        .join('\n');

      const waInvoiceText = [
        `*🧾 NATURE'S MUD NEPAL — OFFICIAL ORDER INVOICE*`,
        `━━━━━━━━━━━━━━━━━━━━`,
        `📄 *Invoice No:* #${invoiceNumber}`,
        `📦 *Order Reference:* #${cleanOrderNumber}`,
        `👤 *Customer:* ${form.name}`,
        `📱 *Mobile Phone:* ${form.phone}`,
        form.email ? `📧 *Email:* ${form.email}` : null,
        `📍 *Destination:* ${form.city} (${isValley ? 'Inside Kathmandu Valley' : 'Outside Valley Courier'})`,
        form.address ? `🏠 *Address:* ${form.address}` : null,
        ``,
        itemsListText ? `🛒 *Items Ordered:*\n${itemsListText}\n` : null,
        `━━━━━━━━━━━━━━━━━━━━`,
        `💰 *Subtotal:* Rs. ${Number(subtotal).toLocaleString()}`,
        discount > 0 ? `🏷️ *Promo Discount:* - Rs. ${Number(discount).toLocaleString()}` : null,
        `🚚 *Delivery Fee:* ${shipping === 0 ? 'FREE (Order > Rs. 3,000)' : `Rs. ${shipping}`}`,
        `💵 *GRAND TOTAL:* *Rs. ${Number(finalRecordedTotal).toLocaleString()}*`,
        `💳 *Payment Method:* ${paymentMethod === 'fonepay' ? 'FonePay QR Advance' : 'Cash on Delivery (COD)'}`,
        `📊 *Payment Status:* ${isOrderReady ? 'PAID / CONFIRMED' : 'COD / PENDING'}`,
        paymentReference ? `🔢 *Reference ID:* ${paymentReference}` : null,
        receiptUrl ? `🧾 *Receipt Slip:* ${receiptUrl}` : null,
        `━━━━━━━━━━━━━━━━━━━━`,
        `📥 *Download Official PDF Invoice:*`,
        `${invoiceDownloadUrl}`,
        ``,
        `Please find my official order invoice above. Kindly confirm dispatch & tracking details. Dhanyabad! 🙏`,
      ]
        .filter(Boolean)
        .join('\n');

      const directWaUrl = `https://wa.me/9779713888002?text=${encodeURIComponent(waInvoiceText)}`;
      setWhatsappLink(directWaUrl);

      // Trigger internal server notification webhook
      try {
        const notifyRes = await fetch('/api/orders/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderNumber: order.order_number,
            customerName: form.name,
            customerPhone: form.phone,
            customerEmail: form.email,
            shippingAddress: form.address,
            shippingCity: form.city,
            items: orderItems,
            total: finalRecordedTotal,
            subtotal,
            shippingFee: shipping,
            paymentMethod,
            isValley,
            hasReceipt: Boolean(receiptUrl),
            receiptUrl,
            paymentReference,
            trafficChannel: attr.traffic_channel,
            firstTouchChannel: attr.first_touch_channel,
            utmSource: attr.utm_source,
            utmMedium: attr.utm_medium,
            utmCampaign: attr.utm_campaign,
            landingPage: attr.landing_page,
            selfReportedSource: attr.self_reported_source,
          }),
        });
        const notifyData = await notifyRes.json();
        if (notifyData.whatsappLink) {
          setWhatsappLink(notifyData.whatsappLink);
        }
      } catch {
        // Non-blocking
      }

      trackEcommerceEvent('purchase', {
        transaction_id: order.order_number,
        value: finalRecordedTotal,
        shipping,
        discount,
        coupon: appliedCoupon?.code || undefined,
        payment_type: paymentMethod,
        traffic_channel: attr.traffic_channel,
        first_touch_channel: attr.first_touch_channel,
        utm_source: attr.utm_source,
        utm_medium: attr.utm_medium,
        utm_campaign: attr.utm_campaign,
        items: orderItems.map((it) => ({
          item_id: it.name,
          item_name: it.name,
          price: it.price,
          quantity: it.quantity,
        })),
      });

      clearCart();
      setPlaced(true);
    } catch (err: any) {
      setError(err.message || 'Failed to place order. Please try again.');
    } finally {
      submittingRef.current = false;
      setPlacing(false);
    }
  };

  // ----------------------------------------------------
  // ORDER SUCCESS SCREEN
  // ----------------------------------------------------
  if (placed && placedOrder) {
    const isOrderReady = Boolean(receiptUrl || paymentMethod === 'fonepay');
    const finalAmount = Number(placedOrder.total) || total;

    const cleanOrderNumber = placedOrder.order_number.replace(/[^a-zA-Z0-9_-]/g, '');
    const invoiceNumber = `INV-${cleanOrderNumber}`;
    const invoiceDownloadUrl = `https://naturesmud.com/api/orders/${encodeURIComponent(cleanOrderNumber)}/invoice`;

    const successItemsText = (savedOrderedItems.length > 0 ? savedOrderedItems : [
      { name: 'NaturesMud Himalayan Superfoods Package', weight: '100 GM', quantity: 1, price: total }
    ])
      .map((it, i) => {
        let rawWeight = it.weight ? String(it.weight).trim() : '';
        if (rawWeight && /^\d+(\.00)?$/.test(rawWeight)) {
          rawWeight = `${parseFloat(rawWeight)} GM`;
        }
        const weightDisplay = rawWeight ? ` (${rawWeight})` : '';
        return `  ${i + 1}. *${it.name}${weightDisplay}*\n     • Qty: ${it.quantity} × Rs. ${Number(it.price).toLocaleString()} = *Rs. ${(Number(it.price) * it.quantity).toLocaleString()}*`;
      })
      .join('\n');

    const directWaLines = [
      `*🧾 NATURE'S MUD NEPAL — OFFICIAL ORDER INVOICE*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `📄 *Invoice No:* #${invoiceNumber}`,
      `📦 *Order Reference:* #${cleanOrderNumber}`,
      `👤 *Customer:* ${form.name}`,
      `📱 *Mobile Phone:* ${form.phone}`,
      form.email ? `📧 *Email:* ${form.email}` : null,
      `📍 *Destination:* ${form.city} (${isValley ? 'Inside Kathmandu Valley' : 'Outside Valley Courier'})`,
      form.address ? `🏠 *Address:* ${form.address}` : null,
      ``,
      successItemsText ? `🛒 *Items Ordered:*\n${successItemsText}\n` : null,
      `━━━━━━━━━━━━━━━━━━━━`,
      `💰 *Subtotal:* Rs. ${Number(subtotal).toLocaleString()}`,
      discount > 0 ? `🏷️ *Promo Discount:* - Rs. ${Number(discount).toLocaleString()}` : null,
      `🚚 *Delivery Fee:* ${shipping === 0 ? 'FREE (Order > Rs. 3,000)' : `Rs. ${shipping}`}`,
      `💵 *GRAND TOTAL:* *Rs. ${Number(finalAmount).toLocaleString()}*`,
      `💳 *Payment Method:* ${paymentMethod === 'fonepay' ? 'FonePay QR Advance' : 'Cash on Delivery (COD)'}`,
      `📊 *Payment Status:* ${isOrderReady ? 'PAID / CONFIRMED' : 'COD / PENDING'}`,
      paymentReference ? `🔢 *Reference ID:* ${paymentReference}` : null,
      receiptUrl ? `🧾 *Receipt Slip:* ${receiptUrl}` : null,
      `━━━━━━━━━━━━━━━━━━━━`,
      `📥 *Download Official PDF Invoice:*`,
      `${invoiceDownloadUrl}`,
      ``,
      `Please find my official order invoice above. Kindly confirm dispatch & tracking details. Dhanyabad! 🙏`,
    ]
      .filter(Boolean)
      .join('\n');

    const effectiveWhatsAppLink =
      whatsappLink || `https://wa.me/9779713888002?text=${encodeURIComponent(directWaLines)}`;

    return (
      <>
        {/* Festive Firecrackers & Celebration Styles */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes firecracker-sparkle {
            0% { transform: scale(0.6) rotate(0deg); opacity: 0; }
            50% { transform: scale(1.2) rotate(180deg); opacity: 1; filter: drop-shadow(0 0 12px rgba(234,179,8,0.8)); }
            100% { transform: scale(0.8) rotate(360deg); opacity: 0; }
          }
          @keyframes confetti-flutter {
            0% { transform: translateY(-20px) rotate(0deg) scale(0.8); opacity: 0; }
            20% { opacity: 1; }
            80% { opacity: 0.9; }
            100% { transform: translateY(120px) rotate(720deg) scale(1.1); opacity: 0; }
          }
          @keyframes celebratory-glow {
            0%, 100% { transform: scale(1); filter: drop-shadow(0 0 15px rgba(45,90,39,0.3)); }
            50% { transform: scale(1.04); filter: drop-shadow(0 0 30px rgba(45,90,39,0.6)); }
          }
          .animate-sparkle-1 { animation: firecracker-sparkle 2.5s infinite ease-in-out; }
          .animate-sparkle-2 { animation: firecracker-sparkle 3s infinite 0.7s ease-in-out; }
          .animate-sparkle-3 { animation: firecracker-sparkle 2.8s infinite 1.4s ease-in-out; }
          .animate-confetti-1 { animation: confetti-flutter 4s infinite linear; }
          .animate-confetti-2 { animation: confetti-flutter 4.5s infinite 1.2s linear; }
          .animate-confetti-3 { animation: confetti-flutter 3.8s infinite 2.1s linear; }
          .animate-celebration-hero { animation: celebratory-glow 3s infinite ease-in-out; }
        `}} />

        <div className="py-12 sm:py-16 bg-[#FAF7F2] min-h-[90vh] flex items-center justify-center relative overflow-hidden">
          
          {/* Floating Celebratory Firecracker Particles & Confetti Ribbons */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {/* Top Left Bursts */}
            <div className="absolute top-12 left-10 text-2xl animate-sparkle-1">✨</div>
            <div className="absolute top-28 left-24 text-3xl animate-sparkle-2">🎆</div>
            <div className="absolute top-20 left-[15%] w-3 h-3 rounded-full bg-amber-400 animate-confetti-1" />
            <div className="absolute top-16 left-[22%] w-2.5 h-6 rounded-md bg-emerald-500 rotate-45 animate-confetti-2" />
            <div className="absolute top-36 left-[8%] text-xl animate-sparkle-3">🎉</div>

            {/* Top Right Bursts */}
            <div className="absolute top-10 right-12 text-3xl animate-sparkle-2">🎆</div>
            <div className="absolute top-24 right-20 text-2xl animate-sparkle-1">✨</div>
            <div className="absolute top-16 right-[18%] w-3 h-3 rounded-full bg-rose-500 animate-confetti-3" />
            <div className="absolute top-28 right-[25%] w-2.5 h-6 rounded-md bg-amber-500 -rotate-12 animate-confetti-1" />
            <div className="absolute top-40 right-[10%] text-xl animate-sparkle-3">🎊</div>
          </div>

          <div className="mx-auto max-w-3xl px-4 w-full relative z-10">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-2xl space-y-8 text-center">
              
              {/* Warm Greeting & Celebratory Hero */}
              <div className="space-y-4">
                <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-tr from-[#2D5A27] via-emerald-600 to-teal-500 flex items-center justify-center mx-auto shadow-2xl shadow-emerald-700/30 animate-celebration-hero">
                  <span className="absolute -top-3 -right-3 text-2xl animate-bounce">🎉</span>
                  <span className="absolute -bottom-2 -left-2 text-xl animate-pulse">✨</span>
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-[#2D5A27] text-xs font-black border border-emerald-200 shadow-xs">
                  <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" style={{ animationDuration: '4s' }} />
                  <span>{isOrderReady ? 'Payment Received · Order Ready for Packaging' : 'Order Placed Successfully · Cash on Delivery'}</span>
                </div>

                <div>
                  <h1 className="font-heading font-black text-2xl sm:text-4xl text-gray-900 tracking-tight">
                    Dhanyabad, {form.name}! 🙏
                  </h1>
                  <p className="text-gray-600 text-sm sm:text-base max-w-lg mx-auto mt-2">
                    Your Himalayan organic wellness package has been registered and is being freshly prepared with 0 additives & 0 preservatives.
                  </p>
                </div>

                {/* Order ID & Live Status Bar */}
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-gray-100 border border-gray-200 text-xs font-mono font-bold text-gray-800 shadow-2xs">
                    <span>Order No:</span>
                    <span className="text-[#2D5A27] font-black">{placedOrder.order_number}</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(placedOrder.order_number);
                        setCopiedField('order_id');
                        setTimeout(() => setCopiedField(null), 2000);
                      }}
                      className="p-1 hover:text-[#2D5A27] transition-colors cursor-pointer"
                      title="Copy Order ID"
                    >
                      {copiedField === 'order_id' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100/70 border border-emerald-200 text-emerald-900 text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                    {isValley ? '⚡ Inside Valley: 24–48 Hours Delivery' : '🚚 Outside Valley: 2–4 Days Courier'}
                  </span>
                </div>

                {/* 📦 Live Order Status Step Timeline (Mobile & Tab Optimized) */}
                <div className="bg-[#FAF7F2] rounded-2xl p-4 border border-emerald-200/80 text-left space-y-2 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#2D5A27]" /> Live Order Status
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#2D5A27] text-[11px] font-black border border-emerald-300">
                      🟢 In Preparation
                    </span>
                  </div>

                  {/* 4-Step Visual Progress Bar */}
                  <div className="pt-1">
                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#2D5A27] to-emerald-500 rounded-full w-[45%]" />
                    </div>
                    <div className="grid grid-cols-4 text-[10px] text-gray-500 mt-1.5 font-bold text-center">
                      <span className="text-[#2D5A27]">1. Placed ✓</span>
                      <span className="text-emerald-700 font-black">2. In Prep ⏳</span>
                      <span>3. Packaging</span>
                      <span>4. Dispatched</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ordered Items Summary */}
              <div className="bg-[#FAF7F2] rounded-3xl p-5 sm:p-7 border border-gray-200 text-left space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#2D5A27]" />
                    <h3 className="font-heading font-black text-sm text-gray-900">
                      Ordered Himalayan Superfoods
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-gray-500">
                    {savedOrderedItems.length > 0 ? `${savedOrderedItems.length} Item(s)` : 'Order Items'}
                  </span>
                </div>

                <div className="divide-y divide-gray-200/70 space-y-2">
                  {(savedOrderedItems.length > 0 ? savedOrderedItems : [
                    { name: 'NaturesMud Himalayan Superfoods Package', quantity: 1, price: total, image: '/products/sweet-potato-powder.jpg' }
                  ]).map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-4 pt-2.5 first:pt-0">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-xl bg-white border border-gray-200 overflow-hidden shrink-0 shadow-xs">
                          <Image
                            src={item.image || '/products/sweet-potato-powder.jpg'}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-xs sm:text-sm text-gray-900">{item.name}</p>
                          <p className="text-[11px] text-gray-500 font-medium">Quantity: <strong className="text-gray-800">{item.quantity}</strong></p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-xs sm:text-sm text-[#2D5A27]">
                          Rs. {(Number(item.price) * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery & Payment Summary Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                {/* Delivery Destination */}
                <div className="bg-[#FAF7F2] rounded-3xl p-5 border border-gray-200 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-500 pb-1 border-b border-gray-200">
                    <Truck className="w-3.5 h-3.5 text-[#2D5A27]" />
                    <span>Delivery Address</span>
                  </div>
                  <p className="font-bold text-sm text-gray-900">{form.name}</p>
                  <p className="text-xs text-gray-600">{form.address}, {form.city}, {form.province}</p>
                  <p className="text-xs font-mono font-bold text-gray-700 pt-1">Phone: {form.phone}</p>
                </div>

                {/* Payment Breakdown */}
                <div className="bg-[#FAF7F2] rounded-3xl p-5 border border-gray-200 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-500 pb-1 border-b border-gray-200">
                    <CreditCard className="w-3.5 h-3.5 text-[#2D5A27]" />
                    <span>Payment Summary</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Payment Mode:</span>
                    <span className="font-bold text-gray-900 uppercase">
                      {paymentMethod === 'fonepay' ? 'FonePay QR Advance' : 'Cash on Delivery (COD)'}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Delivery Charge:</span>
                    <span className="font-bold text-emerald-700">{shipping === 0 ? 'FREE' : `Rs. ${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black pt-2 border-t border-gray-200">
                    <span className="text-gray-900">Total Payable:</span>
                    <span className="text-[#2D5A27] text-base">{formatPrice(finalAmount)}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: WhatsApp Support, Invoice & My Orders */}
              <div className="space-y-3 pt-2">
                <a
                  href={effectiveWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                  <span>Chat on WhatsApp (+977-9713888002)</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={`/api/orders/${encodeURIComponent(cleanOrderNumber)}/invoice?download=1&name=${encodeURIComponent(form.name)}&phone=${encodeURIComponent(form.phone)}&address=${encodeURIComponent(form.address)}&city=${encodeURIComponent(form.city)}&subtotal=${subtotal}&shipping=${shipping}&discount=${discount}&total=${finalAmount}&payment=${paymentMethod}&items=${encodeURIComponent(JSON.stringify((savedOrderedItems.length > 0 ? savedOrderedItems : [{ name: 'NaturesMud Himalayan Superfoods', weight: '100 GM', quantity: 1, price: subtotal }]).map(it => ({ name: it.name, weight: it.weight, quantity: it.quantity, price: it.price }))))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={`NaturesMud-Invoice-${cleanOrderNumber}.pdf`}
                    className="py-3.5 px-4 rounded-2xl bg-[#2D5A27] hover:bg-[#23471e] text-white font-black text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF Invoice</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowInvoiceModal(true)}
                    className="py-3.5 px-4 rounded-2xl bg-white border-2 border-[#2D5A27] text-[#2D5A27] hover:bg-emerald-50 font-black text-sm flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>View &amp; Print</span>
                  </button>

                  <Link
                    href={`/track-order?number=${placedOrder.order_number}`}
                    className="py-3.5 px-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-2xs"
                  >
                    <Truck className="w-4 h-4" />
                    <span>My Orders &amp; Status</span>
                  </Link>
                </div>

                <div className="pt-2">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#2D5A27] transition-colors"
                  >
                    <span>Continue Exploring NaturesMud Organic Superfoods</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Invoice Modal */}
        {showInvoiceModal && (
          <OrderInvoice
            isModal
            onClose={() => setShowInvoiceModal(false)}
            order={{
              orderNumber: placedOrder.order_number || '#NM-ORDER',
              createdAt: placedOrder.created_at || new Date(),
              customerName: form.name,
              customerPhone: form.phone,
              customerEmail: form.email,
              shippingAddress: form.address,
              shippingCity: form.city,
              shippingProvince: form.province,
              deliveryRegion,
              items:
                savedOrderedItems && savedOrderedItems.length > 0
                  ? savedOrderedItems.map((it) => ({
                      name: it.name,
                      weight: it.weight,
                      quantity: it.quantity,
                      price: it.price,
                    }))
                  : Array.isArray(placedOrder.items) && placedOrder.items.length > 0
                  ? placedOrder.items
                  : [
                      {
                        name: 'NaturesMud Himalayan Superfoods Package',
                        weight: '100 GM',
                        quantity: 1,
                        price: subtotal,
                      },
                    ],
              subtotal,
              shippingFee: shipping,
              discount,
              total: finalAmount,
              paymentMethod,
              paymentStatus: isOrderReady ? 'paid' : 'pending',
              paymentReference,
              receiptUrl: receiptUrl || undefined,
            }}
          />
        )}
      </>
    );
  }

  // ----------------------------------------------------
  // HYDRATION & EMPTY CART
  // ----------------------------------------------------
  if (!mounted) {
    return (
      <div className="py-24 bg-[#FAF7F2] min-h-[70vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#2D5A27] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-24 bg-[#FAF7F2] min-h-[70vh] flex items-center justify-center">
        <div className="mx-auto max-w-lg px-4 text-center">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <Truck className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="font-heading font-black text-3xl text-gray-900 mb-2">Your cart is empty</h1>
          <p className="text-gray-600 text-sm mb-6">Explore our authentic Himalayan superfoods and powders.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#2D5A27] text-white rounded-full font-bold text-sm hover:bg-[#23471e] transition-colors shadow-md"
          >
            Browse Authentic Products
          </Link>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full px-4 py-3 border border-gray-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5A27]';

  return (
    <div className="py-10 bg-[#FAF7F2] min-h-screen text-[#2B2B2B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-500 mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-[#2D5A27]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/cart" className="hover:text-[#2D5A27]">Cart</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-[#2D5A27] font-bold">Checkout & Payment</li>
          </ol>
        </nav>

        <h1 className="font-heading font-black text-3xl sm:text-4xl text-gray-900 mb-8">
          Secure Checkout
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Shipping & Payment Details */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Destination / Delivery Region Selector */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
              <h2 className="font-heading font-black text-lg text-gray-900 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#2D5A27]" /> 1. Delivery Destination in Nepal
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  onClick={() => setDeliveryRegion('inside_valley')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    isValley ? 'border-[#2D5A27] bg-[#FAF7F2] shadow-sm' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-gray-900">Inside Kathmandu Valley</span>
                    <input
                      type="radio"
                      name="deliveryRegion"
                      checked={isValley}
                      onChange={() => setDeliveryRegion('inside_valley')}
                      className="accent-[#2D5A27]"
                    />
                  </div>
                  <p className="text-xs text-gray-500">Kathmandu, Lalitpur, Bhaktapur</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block">
                      Delivery: Rs. 100 (Free over Rs. 3,000)
                    </span>
                  </div>
                </label>

                <label
                  onClick={() => setDeliveryRegion('outside_valley')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    !isValley ? 'border-[#C9982A] bg-[#FAF7F2] shadow-sm' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-gray-900">Outside Kathmandu Valley</span>
                    <input
                      type="radio"
                      name="deliveryRegion"
                      checked={!isValley}
                      onChange={() => setDeliveryRegion('outside_valley')}
                      className="accent-[#C9982A]"
                    />
                  </div>
                  <p className="text-xs text-gray-500">Pokhara, Chitwan, Butwal, Biratnagar, etc.</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md inline-block">
                      Courier: Rs. 200 (Free over Rs. 3,000 · Advance FonePay)
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {/* 2. Customer Shipping Information */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="font-heading font-black text-lg text-gray-900 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#2D5A27]" /> 2. Customer & Delivery Address
                </h2>
                {currentUser ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#2D5A27] text-xs font-bold border border-emerald-200">
                    <User className="w-3.5 h-3.5" /> Registered Member ({currentUser.name})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
                    ⚡ Guest Checkout Enabled
                  </span>
                )}
              </div>

              {currentUser ? (
                <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-emerald-200/80 text-xs flex items-center justify-between text-emerald-950">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                    <span>
                      Welcome back, <strong>{currentUser.name}</strong>! Your registered contact details have been automatically filled below.
                    </span>
                  </div>
                  <Link
                    href="/account"
                    className="font-bold text-[#2D5A27] hover:underline shrink-0 ml-2 hidden sm:inline"
                  >
                    View Account
                  </Link>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs flex items-center justify-between text-amber-950">
                  <span>
                    No account? No problem! Complete your order as a guest below.
                  </span>
                  <Link
                    href="/account"
                    className="font-bold text-amber-900 hover:underline shrink-0 ml-2"
                  >
                    Log in / Register →
                  </Link>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                    placeholder="e.g. Sushil Shrestha"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Mobile Phone Number *
                  </label>
                  <input
                    id="phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass}
                    placeholder="98XXXXXXXX"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                    placeholder="sushil@example.com"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="address" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Full Street Address / Landmark *
                  </label>
                  <input
                    id="address"
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className={inputClass}
                    placeholder="House No, Tole, Chowk, Landmark (e.g. Near Kumari Bank)"
                  />
                </div>

                <div>
                  <label htmlFor="city" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    City / Town *
                  </label>
                  <input
                    id="city"
                    required
                    value={form.city}
                    onChange={handleCityChange}
                    className={inputClass}
                    placeholder="Kathmandu"
                  />
                </div>

                <div>
                  <label htmlFor="province" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Province
                  </label>
                  <select
                    id="province"
                    value={form.province}
                    onChange={(e) => setForm({ ...form, province: e.target.value })}
                    className={inputClass}
                  >
                    {['Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim', 'Koshi', 'Madhesh'].map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="note" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Order Note / Special Delivery Instructions (Optional)
                  </label>
                  <textarea
                    id="note"
                    rows={2}
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    className={inputClass}
                    placeholder="e.g. Please call before arriving or deliver between 2pm-5pm."
                  />
                </div>

                <div className="sm:col-span-2 pt-1">
                  <p className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    How did you find NatureMud today? (Optional)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SELF_REPORTED_SOURCES.map((sourceOption) => {
                      const active = selfReportedSource === sourceOption;
                      return (
                        <button
                          key={sourceOption}
                          type="button"
                          onClick={() => {
                            const nextVal = active ? '' : sourceOption;
                            setSelfReportedSourceState(nextVal);
                            setSelfReportedSource(nextVal);
                          }}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#2D5A27] text-white border-[#2D5A27]'
                              : 'bg-[#FAF7F2] text-gray-700 border-gray-200 hover:border-[#2D5A27]/60'
                          }`}
                        >
                          {sourceOption}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Payment Method & FonePay QR Scanner */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-5">
              <h2 className="font-heading font-black text-lg text-gray-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#2D5A27]" /> 3. Select Payment Method
              </h2>

              <div className="space-y-3">
                {/* FonePay QR Option */}
                <label
                  className={`flex items-start gap-3.5 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'fonepay'
                      ? 'border-[#2D5A27] bg-[#FAF7F2] shadow-sm'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="fonepay"
                    checked={paymentMethod === 'fonepay'}
                    onChange={() => setPaymentMethod('fonepay')}
                    className="accent-[#2D5A27] mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-gray-900">FonePay QR & Mobile Banking</span>
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                        Instant Scan
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Pay via any Nepal Banking App, FonePay, eSewa, Khalti, or ConnectIPS.
                    </p>
                  </div>
                  <QrCode className="w-6 h-6 text-[#2D5A27] shrink-0" />
                </label>

                {/* COD Option */}
                <label
                  className={`flex items-start gap-3.5 p-4 rounded-2xl border-2 transition-all ${
                    !isValley
                      ? 'border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed'
                      : paymentMethod === 'cod'
                      ? 'border-[#2D5A27] bg-[#FAF7F2] shadow-sm cursor-pointer'
                      : 'border-gray-200 hover:border-gray-300 cursor-pointer'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    disabled={!isValley}
                    checked={paymentMethod === 'cod'}
                    onChange={() => isValley && setPaymentMethod('cod')}
                    className="accent-[#2D5A27] mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-gray-900">Cash on Delivery (COD)</span>
                      {!isValley && (
                        <span className="text-[10px] font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded">
                          Inside Valley Only
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {isValley
                        ? 'Pay in cash when your fresh package arrives at your doorstep.'
                        : 'COD is not available for outside-valley courier shipments.'}
                    </p>
                  </div>
                  <Banknote className="w-6 h-6 text-gray-400 shrink-0" />
                </label>
              </div>

              {/* FonePay QR Scanner Container */}
              {paymentMethod === 'fonepay' && (
                <div className="mt-4 p-5 sm:p-6 rounded-2xl bg-[#FAF7F2] border border-[#2D5A27]/30 space-y-5 animate-in fade-in duration-300">
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    {/* Official QR Code Image */}
                    <div className="w-56 h-auto bg-white p-3 rounded-2xl border border-gray-300 shadow-md shrink-0 flex flex-col items-center">
                      <div className="relative w-48 h-56">
                        <Image
                          src="/images/krisha-fonepay-qr.png"
                          alt="Krisha Agri Line Pvt Ltd FonePay QR Scanner"
                          fill
                          className="object-contain"
                          priority
                        />
                      </div>
                      <span className="text-[10px] font-bold text-gray-500 mt-1">Scan to Pay via any Banking/Wallet App</span>
                    </div>

                    {/* Merchant & Terminal Details */}
                    <div className="flex-1 space-y-3 text-xs w-full">
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold uppercase text-[#2D5A27] tracking-wider">
                          Official Merchant Account
                        </span>
                        <h4 className="text-base font-black text-gray-900 font-heading">
                          KRISHA AGRI LINE PVT LTD
                        </h4>
                        <p className="text-gray-500">Bank Branch: KALANKI BRANCH</p>
                      </div>

                      <div className="p-2.5 rounded-xl bg-white border border-gray-200 flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase font-bold">Terminal Number</p>
                          <p className="font-mono font-bold text-gray-800 text-sm">2222410021365126</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyToClipboard('2222410021365126', 'terminal')}
                          className="px-2.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
                        >
                          {copiedField === 'terminal' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedField === 'terminal' ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>

                      <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-emerald-700 uppercase font-bold">Exact Payable Amount</p>
                          <p className="font-mono font-bold text-emerald-900 text-base">{formatPrice(total)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(String(total), 'amount')}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                        >
                          {copiedField === 'amount' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedField === 'amount' ? 'Copied' : 'Copy Amount'}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Step-by-Step Payment Slip Upload */}
                  <div className="pt-4 border-t border-gray-200/80 space-y-3">
                    <label className="block text-xs font-black uppercase text-gray-800 tracking-wider">
                      Upload Payment Screenshot / Slip Photo *
                    </label>

                    {receiptPreview ? (
                      <div className="p-3 rounded-2xl bg-white border border-emerald-300 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-gray-200 shrink-0">
                            <Image src={receiptPreview} alt="Receipt slip" fill className="object-cover" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-emerald-800 truncate">
                              {receiptFile?.name || 'Payment Receipt Uploaded'}
                            </p>
                            <p className="text-[11px] text-emerald-600">
                              {isUploadingReceipt ? 'Uploading receipt...' : '✓ Slip verified & attached to order'}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={removeReceipt}
                          className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                          title="Remove receipt"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 hover:border-[#2D5A27] bg-white rounded-2xl cursor-pointer transition-colors text-center space-y-2">
                        <Upload className="w-8 h-8 text-[#2D5A27]" />
                        <div>
                          <p className="text-xs font-bold text-gray-800">
                            Click to Upload or Drag & Drop Payment Slip
                          </p>
                          <p className="text-[11px] text-gray-500 mt-0.5">PNG, JPG, JPEG up to 10MB</p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleReceiptChange}
                          className="hidden"
                        />
                      </label>
                    )}

                    <div>
                      <label htmlFor="txn" className="block text-xs font-medium text-gray-600 mb-1">
                        Transaction ID / Reference Number (Optional)
                      </label>
                      <input
                        id="txn"
                        type="text"
                        value={paymentReference}
                        onChange={(e) => setPaymentReference(e.target.value)}
                        placeholder="e.g. FONE-9823412 or Bank Ref #"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs focus:ring-2 focus:ring-[#2D5A27]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Order Summary, Coupon & Action */}
          <div className="lg:col-span-5 space-y-6 sticky top-24">
            <div className="bg-white rounded-3xl p-6 border-2 border-emerald-500/30 shadow-sm space-y-6">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider mb-1">
                  🚚 Free Delivery &amp; Salt Offer Active
                </span>
                <h2 className="font-heading font-black text-xl text-gray-900">Order Summary</h2>
              </div>

              {/* Free Delivery & Free Salt Offer Status Box */}
              <div className="rounded-2xl bg-gradient-to-r from-[#143025] via-[#1f4831] to-[#1a3826] p-3.5 text-white text-xs space-y-1.5 border border-emerald-400/40">
                <p className="text-emerald-200 font-semibold">
                  {unlockedFreeShipping
                    ? '✓ FREE Delivery Unlocked (Order Over Rs. 3,000)!'
                    : `🚚 Add ${formatPrice(freeShippingThreshold - subtotal)} more for FREE Delivery!`}
                </p>
                <p className="text-rose-200 font-semibold">
                  {unlockedFreePinkSalt
                    ? '🧂 FREE Himalayan Pink Salt (200 GM) Gift Unlocked!'
                    : `🧂 Add ${formatPrice(freePinkSaltThreshold - subtotal)} more for FREE Pink Salt (200g)!`}
                </p>
              </div>

              {/* Items List */}
              <div className="space-y-3 max-h-72 overflow-y-auto divide-y divide-gray-100 pr-1">
                {items.map((item) => {
                  const product = resolveCartProduct(item);
                  if (!product) return null;

                  return (
                    <div key={item.productId} className="pt-3 first:pt-0 flex items-center gap-3">
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shrink-0">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                        <span className="absolute -top-1 -right-1 bg-[#2D5A27] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-900 truncate">{product.name}</p>
                        {product.weight && (
                          <p className="text-[11px] text-gray-500">
                            Net Wt: {/^\d+(\.00)?$/.test(product.weight.trim()) ? `${parseFloat(product.weight)} GM` : product.weight}
                          </p>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-gray-900 block">
                          {formatPrice(product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Complimentary Free Pink Salt Gift Row when subtotal >= Rs. 5,000 */}
                {unlockedFreePinkSalt && (
                  <div className="pt-3 flex items-center gap-3 bg-rose-50/70 p-2.5 rounded-xl border border-rose-200">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white border border-rose-200 shrink-0">
                      <Image src="/products/pink-salt.jpg" alt="Himalayan Pink Salt" fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[9px] font-black uppercase tracking-wider bg-rose-600 text-white px-1.5 py-0.5 rounded-full">
                        🧂 Free Salt Offer
                      </span>
                      <p className="text-xs font-bold text-gray-900 truncate mt-0.5">
                        Himalayan Pink Salt (200 GM)
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-black text-emerald-700 block">FREE</span>
                      <span className="text-[10px] text-gray-400 line-through">Rs. 250</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Coupon Code Box */}
              <div className="pt-3 border-t border-gray-200">
                {appliedCoupon ? (
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-[#2D5A27]" />
                      <div>
                        <p className="text-xs font-bold text-[#2D5A27]">
                          Code {appliedCoupon.code} Applied
                        </p>
                        <p className="text-[11px] text-emerald-700">
                          Saved {formatPrice(discount)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label htmlFor="coupon" className="block text-xs font-bold text-gray-700">
                      Apply Coupon / Promo Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="coupon"
                        type="text"
                        value={couponCodeInput}
                        onChange={(e) => setCouponCodeInput(e.target.value)}
                        placeholder="Enter promo code"
                        className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-xs uppercase focus:outline-none focus:ring-2 focus:ring-[#2D5A27]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        disabled={isValidatingCoupon || !couponCodeInput.trim()}
                        className="px-4 py-2 bg-gray-900 hover:bg-black disabled:opacity-50 text-white text-xs font-bold rounded-xl cursor-pointer transition-all"
                      >
                        {isValidatingCoupon ? 'Checking...' : 'Apply'}
                      </button>
                    </div>
                    {couponSuccess && <p className="text-[11px] text-emerald-600 font-medium">{couponSuccess}</p>}
                    {couponError && <p className="text-[11px] text-rose-600 font-medium">{couponError}</p>}
                  </div>
                )}
              </div>

              {/* Cost Calculation */}
              <div className="space-y-2 text-xs border-t border-gray-200 pt-4 text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">{formatPrice(subtotal)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Promo Discount ({appliedCoupon?.code})</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>
                    Delivery ({isValley ? 'Kathmandu Valley' : 'Outside Valley Courier'})
                  </span>
                  <span className="font-bold text-gray-900">
                    {shipping === 0 ? (
                      <span className="text-emerald-700 font-black">
                        FREE (Over {formatPrice(freeShippingThreshold)})
                      </span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>

                {unlockedFreePinkSalt && (
                  <div className="flex justify-between text-rose-700 font-bold">
                    <span>🎁 Free Himalayan Pink Salt (200 GM)</span>
                    <span>FREE (Rs. 0)</span>
                  </div>
                )}

                <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-black text-gray-900">
                  <span>Total Amount</span>
                  <span className="text-[#2D5A27] text-lg font-black">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={placing || isUploadingReceipt}
                className="w-full py-4 rounded-2xl bg-[#2D5A27] hover:bg-[#23471e] text-white font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Lock className="w-4 h-4" />
                <span>
                  {placing
                    ? 'Processing Order…'
                    : isUploadingReceipt
                    ? 'Uploading Receipt…'
                    : paymentMethod === 'fonepay'
                    ? `Confirm Payment & Place Order · ${formatPrice(total)}`
                    : `Place Cash on Delivery Order · ${formatPrice(total)}`}
                </span>
              </button>

              <div className="pt-2 text-center text-[11px] text-gray-500 space-y-1">
                <p className="flex items-center justify-center gap-1 font-semibold text-emerald-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> 100% Secure Himalayan Nutrition Checkout
                </p>
                <p>Questions? Call/WhatsApp: +977-9713888002</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}