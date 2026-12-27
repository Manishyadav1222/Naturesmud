'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useAdminAuth, PERMISSIONS } from '@/lib/admin/auth';
import { api, ApiClientError } from '@/lib/admin/api-client';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/admin/Card';
import { Badge } from '@/components/admin/Badge';
import { Button } from '@/components/admin/Button';
import { Select } from '@/components/admin/Select';
import { Skeleton } from '@/components/admin/Skeleton';
import { EmptyState } from '@/components/admin/EmptyState';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { formatNPR, formatDate, formatDateTime, timeAgo, cn } from '@/lib/admin/utils';
import {
  ArrowLeft,
  Printer,
  Download,
  Mail,
  Phone,
  MapPin,
  Package,
  ShoppingCart,
  Truck,
  CheckCircle2,
  XCircle,
  RotateCcw,
  CircleAlert,
  User,
  FileText,
  CreditCard,
  QrCode,
  ExternalLink,
  ShieldCheck,
  Eye,
  X,
  Send,
  MessageSquare,
  AlertCircle,
  RefreshCw,
  Trash2,
  Banknote,
  Clock,
} from 'lucide-react';
import { products } from '@/lib/data/products';
import { resolveImageUrl } from '@/lib/utils';

interface OrderItem {
  id: string;
  productId: string;
  productSku?: string | null;
  productName: string;
  productImage?: string | null;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

function getOrderItemImage(item: OrderItem): string {
  if (item.productImage && !item.productImage.includes('placeholder') && !item.productImage.includes('sweet-potato-powder')) {
    return resolveImageUrl(item.productImage);
  }
  const cleanSku = (item.productSku || '').toLowerCase().replace(/^(nm-|sku-)/, '').replace(/_/g, '-').trim();
  const cleanName = (item.productName || '').toLowerCase().trim();
  
  const matched = products.find(p => {
    const pSku = ((p as any).sku || '').toLowerCase().replace(/^(nm-|sku-)/, '').replace(/_/g, '-').trim();
    const pSlug = (p.slug || '').toLowerCase().trim();
    const pName = (p.name || '').toLowerCase().trim();

    return (
      (cleanSku && (pSku === cleanSku || pSlug === cleanSku)) ||
      (cleanName && (pName === cleanName || pSlug === cleanName || pName.includes(cleanName) || cleanName.includes(pName)))
    );
  });

  if (matched && matched.images && matched.images.length > 0) {
    return resolveImageUrl(matched.images[0]);
  }
  if (matched && matched.image) {
    return resolveImageUrl(matched.image);
  }
  return resolveImageUrl(item.productImage || '/products/sweet-potato-powder.jpg');
}

interface OrderDetail {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  receiptImage?: string | null;
  paymentReference?: string | null;
  isValley?: boolean;
  subtotal: number;
  shippingFee: number;
  discount: number;
  tax: number;
  grandTotal: number;
  note?: string | null;
  attribution?: {
    channel: string;
    firstChannel?: string;
    landingPage?: string;
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    referrerHost?: string;
    selfReported?: string;
    isTracked: boolean;
  };
  createdAt: string;
  updatedAt: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
  } | null;
  shippingAddress?: {
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string | null;
    city: string;
    state?: string | null;
    postalCode?: string | null;
    country: string;
  } | null;
  items: OrderItem[];
  statusHistory: {
    id: string;
    status: string;
    comment?: string | null;
    createdAt: string;
    changedBy?: { name: string } | null;
  }[];
}

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  CONFIRMED: 'bg-blue-50 text-blue-700 border-blue-200',
  PACKED: 'bg-purple-50 text-purple-700 border-purple-200',
  READY: 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold',
  PROCESSING: 'bg-emerald-50 text-emerald-800 border-emerald-300',
  SHIPPED: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  DELIVERED: 'bg-lime-50 text-lime-700 border-lime-200',
  CANCELLED: 'bg-red-50 text-red-700 border-red-200',
  RETURNED: 'bg-orange-50 text-orange-700 border-orange-200',
};

const PAYMENT_STYLES: Record<string, string> = {
  PAID: 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold',
  CONFIRMED_AFTER_DELIVERY: 'bg-emerald-100 text-emerald-950 border-emerald-400 font-black shadow-2xs',
  CONFIRMED_DELIVERY: 'bg-emerald-100 text-emerald-950 border-emerald-400 font-black',
  UNPAID: 'bg-rose-50 text-rose-700 border-rose-200',
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  REFUNDED: 'bg-blue-50 text-blue-700 border-blue-200',
  FAILED: 'bg-rose-50 text-rose-700 border-rose-200',
};

const PAYMENT_METHOD_OPTIONS = [
  { value: 'cod', label: '💵 COD (Cash on Delivery)' },
  { value: 'online_pay', label: '💳 Online Pay (FonePay / Card / QR)' },
];

const PAYMENT_STATUS_OPTIONS = [
  { value: 'UNPAID', label: '⏳ Unpaid / Pending' },
  { value: 'PAID', label: '💳 Paid (Online Pay Advance)' },
  { value: 'CONFIRMED_AFTER_DELIVERY', label: '✅ Confirmed' },
  { value: 'REFUNDED', label: '↩️ Refunded' },
];

const STATUS_OPTIONS = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'CONFIRMED', label: 'Confirmed' },
  { value: 'READY', label: 'Ready for Dispatch' },
  { value: 'PACKED', label: 'Packed' },
  { value: 'SHIPPED', label: 'Shipped' },
  { value: 'DELIVERED', label: 'Delivered' },
  { value: 'CANCELLED', label: 'Cancelled' },
  { value: 'RETURNED', label: 'Returned' },
];

const STATUS_ICONS: Record<string, React.ReactNode> = {
  PENDING: <CircleAlert className="h-5 w-5 text-amber-500" />,
  CONFIRMED: <CheckCircle2 className="h-5 w-5 text-blue-500" />,
  PACKED: <Package className="h-5 w-5 text-purple-500" />,
  READY: <CheckCircle2 className="h-5 w-5 text-emerald-600" />,
  PROCESSING: <Package className="h-5 w-5 text-emerald-600" />,
  SHIPPED: <Truck className="h-5 w-5 text-indigo-500" />,
  DELIVERED: <CheckCircle2 className="h-5 w-5 text-lime-500" />,
  CANCELLED: <XCircle className="h-5 w-5 text-red-500" />,
  RETURNED: <RotateCcw className="h-5 w-5 text-orange-500" />,
};

const STATUS_ORDER = ['PENDING', 'CONFIRMED', 'READY', 'SHIPPED', 'DELIVERED'];

export default function AdminOrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { hasPermission } = useAdminAuth();
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [showReturnDialog, setShowReturnDialog] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // WhatsApp Automation State
  const [waLog, setWaLog] = useState<any>(null);
  const [isSendingWa, setIsSendingWa] = useState(false);
  const [waFeedback, setWaFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [recipientTarget, setRecipientTarget] = useState<'admin' | 'customer'>('admin');

  const orderId = params?.id as string;
  const canManageOrders = hasPermission(PERMISSIONS.MANAGE_ORDERS);

  const fetchWhatsAppStatus = useCallback(async (orderNumber: string) => {
    try {
      const cleanNum = orderNumber.replace('#', '').trim();
      const res = await fetch(`/api/orders/${cleanNum}/whatsapp`);
      const data = await res.json();
      if (data.success && data.data) {
        setWaLog(data.data);
      }
    } catch {
      // Non-blocking
    }
  }, []);

  const fetchOrder = useCallback(async () => {
    if (!orderId) return;
    try {
      setIsLoading(true);
      setError(null);
      const res = await api.get<{ data: OrderDetail }>(`/orders/${orderId}`);
      setOrder(res.data);
      if (res.data?.orderNumber) {
        fetchWhatsAppStatus(res.data.orderNumber);
      }
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError('Failed to load order');
      }
    } finally {
      setIsLoading(false);
    }
  }, [orderId, fetchWhatsAppStatus]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  const constructWhatsAppMessage = (targetOrder: OrderDetail) => {
    const invoiceNum = `INV-${targetOrder.orderNumber.replace(/[^a-zA-Z0-9]/g, '')}`;
    const custName = targetOrder.customer?.name || targetOrder.shippingAddress?.fullName || 'Valued Customer';
    const custPhone = targetOrder.customer?.phone || targetOrder.shippingAddress?.phone || 'N/A';
    const destination = targetOrder.isValley ? 'Inside Kathmandu Valley (1-2 Days)' : 'Outside Valley Courier (2-4 Days)';
    const fullAddress = [targetOrder.shippingAddress?.addressLine1, targetOrder.shippingAddress?.city].filter(Boolean).join(', ');

    let itemsBreakdown = '';
    if (Array.isArray(targetOrder.items) && targetOrder.items.length > 0) {
      itemsBreakdown = targetOrder.items
        .map((it, idx) => `  ${idx + 1}. *${it.productName}* x${it.quantity} — Rs. ${Number(it.totalPrice).toLocaleString()}`)
        .join('\n');
    }

    const lines = [
      `*🌿 NATURESMUD NEPAL — ORDER DISPATCH*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `📦 *Order:* #${targetOrder.orderNumber}`,
      `📄 *Invoice:* #${invoiceNum}`,
      ``,
      `👤 *Customer:* ${custName}`,
      `📱 *Phone:* ${custPhone}`,
      `📍 *Region:* ${destination}`,
      `🏠 *Address:* ${fullAddress || 'Kathmandu, Nepal'}`,
      ``,
      `🛒 *Ordered Superfoods:*`,
      itemsBreakdown || '  (Package details in invoice)',
      ``,
      `━━━━━━━━━━━━━━━━━━━━`,
      `💰 *Subtotal:* Rs. ${Number(targetOrder.subtotal || targetOrder.grandTotal).toLocaleString()}`,
      `🚚 *Delivery Charge:* ${!targetOrder.shippingFee || targetOrder.shippingFee === 0 ? 'FREE' : `Rs. ${Number(targetOrder.shippingFee).toLocaleString()}`}`,
      `💵 *FINAL TOTAL:* *Rs. ${Number(targetOrder.grandTotal).toLocaleString()}*`,
      `💳 *Payment:* ${targetOrder.paymentMethod || 'COD'} (${targetOrder.paymentStatus || 'PENDING'})`,
      targetOrder.paymentReference ? `🔢 *Ref ID:* ${targetOrder.paymentReference}` : null,
      `━━━━━━━━━━━━━━━━━━━━`,
      `📥 *Official PDF Tax Invoice:* https://naturesmud.com/api/orders/${targetOrder.orderNumber.replace('#', '')}/invoice`,
      `🔒 *Admin Order Link:* https://naturesmud.com/admin/orders/${targetOrder.id}`,
    ];

    return lines.filter(Boolean).join('\n');
  };

  const handleSendWhatsApp = async (forceResend = false) => {
    if (!order) return;
    try {
      setIsSendingWa(true);
      setWaFeedback(null);

      const targetPhone = recipientTarget === 'admin'
        ? '9779713888002'
        : (order.customer?.phone || order.shippingAddress?.phone || '9779713888002');

      const messageText = constructWhatsAppMessage(order);
      const cleanTarget = targetPhone.replace(/[^0-9]/g, '');
      const directWaUrl = `https://wa.me/${cleanTarget}?text=${encodeURIComponent(messageText)}`;

      // 1. Open WhatsApp Web / App directly in a new tab immediately
      window.open(directWaUrl, '_blank');

      // 2. Sync to background server API
      const cleanNum = order.orderNumber.replace('#', '').trim();
      const res = await fetch(`/api/orders/${cleanNum}/whatsapp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          forceResend,
          recipientOverride: cleanTarget,
          recipientType: recipientTarget,
          orderData: {
            orderNumber: order.orderNumber,
            customerName: order.customer?.name || order.shippingAddress?.fullName || 'Valued Customer',
            customerPhone: order.customer?.phone || order.shippingAddress?.phone || '9800000000',
            customerEmail: order.customer?.email,
            shippingAddress: order.shippingAddress?.addressLine1 || 'Kathmandu, Nepal',
            shippingCity: order.shippingAddress?.city || 'Kathmandu',
            isValley: order.isValley,
            paymentMethod: order.paymentMethod,
            paymentStatus: order.paymentStatus,
            paymentReference: order.paymentReference,
            subtotal: order.subtotal,
            discount: order.discount,
            shippingFee: order.shippingFee,
            total: order.grandTotal,
            items: order.items,
          },
        }),
      });

      const data = await res.json();
      if (data.success) {
        setWaFeedback({ type: 'success', message: `WhatsApp opened & order logged for +${cleanTarget}!` });
        fetchWhatsAppStatus(order.orderNumber);
      } else {
        setWaFeedback({ type: 'success', message: `WhatsApp opened for +${cleanTarget}!` });
        fetchWhatsAppStatus(order.orderNumber);
      }
    } catch (err: any) {
      setWaFeedback({ type: 'error', message: err.message || 'WhatsApp network error' });
    } finally {
      setIsSendingWa(false);
    }
  };

  const handleStatusChange = async (status: string) => {
    if (!order || !canManageOrders) return;
    try {
      setIsUpdating(true);
      await api.patch(`/orders/${order.id}/status`, { status });
      setOrder((prev) => (prev ? { ...prev, status } : prev));
      fetchOrder();
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      }
    } finally {
      setIsUpdating(false);
    }
  };

  const handleApprovePayment = async () => {
    if (!order) return;
    try {
      setIsUpdating(true);
      await api.patch(`/orders/${order.id}/payment`, {
        paymentStatus: 'PAID',
        status: 'READY',
      });
      setOrder((prev) => (prev ? { ...prev, paymentStatus: 'PAID', status: 'READY' } : prev));
      fetchOrder();
    } catch (err: any) {
      setError(err.message || 'Failed to approve payment');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleUpdatePayment = async (updates: {
    paymentStatus?: string;
    paymentMethod?: string;
    status?: string;
    comment?: string;
  }) => {
    if (!order || !canManageOrders) return;
    try {
      setIsUpdating(true);
      setError(null);
      await api.patch(`/orders/${order.id}/payment`, updates);
      setOrder((prev) => (prev ? {
        ...prev,
        paymentStatus: updates.paymentStatus || prev.paymentStatus,
        paymentMethod: updates.paymentMethod || prev.paymentMethod,
        status: updates.status || prev.status,
      } : prev));
      setWaFeedback({
        type: 'success',
        message: updates.paymentStatus === 'CONFIRMED_AFTER_DELIVERY'
          ? '✅ Confirmed! (Order marked Delivered)'
          : updates.paymentStatus === 'PAID'
          ? '💳 Payment marked as Paid (Online Pay)!'
          : updates.paymentMethod
          ? `💵 Payment method updated to ${updates.paymentMethod.toUpperCase()}!`
          : 'Payment details updated successfully!',
      });
      fetchOrder();
    } catch (err: any) {
      setError(err.message || 'Failed to update payment');
    } finally {
      setIsUpdating(false);
    }
  };

  // 1-click Quick Action: Confirmed after the deliver
  const handleConfirmAfterDelivery = async () => {
    await handleUpdatePayment({
      paymentStatus: 'CONFIRMED_AFTER_DELIVERY',
      paymentMethod: 'cod',
      status: 'DELIVERED',
      comment: 'Payment confirmed after delivery (COD received upon courier delivery).',
    });
  };

  // 1-click Quick Action: Mark Online Pay (Paid)
  const handleMarkOnlinePayPaid = async () => {
    await handleUpdatePayment({
      paymentStatus: 'PAID',
      paymentMethod: 'online_pay',
      status: order?.status === 'PENDING' ? 'READY' : order?.status,
      comment: 'Payment verified and approved via Online Pay.',
    });
  };

  // 1-click Quick Action: Set as COD
  const handleSetAsCOD = async () => {
    await handleUpdatePayment({
      paymentMethod: 'cod',
      comment: 'Payment method set to Cash on Delivery (COD).',
    });
  };

  const handleCancelOrder = async () => {
    if (!order) return;
    try {
      setIsUpdating(true);
      await api.patch(`/orders/${order.id}/status`, { status: 'CANCELLED' });
      setOrder((prev) => (prev ? { ...prev, status: 'CANCELLED' } : prev));
      setShowCancelDialog(false);
      fetchOrder();
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      }
    } finally {
      setIsUpdating(false);
    }
  };

  const handleReturnOrder = async () => {
    if (!order) return;
    try {
      setIsUpdating(true);
      await api.patch(`/orders/${order.id}/status`, { status: 'RETURNED' });
      setOrder((prev) => (prev ? { ...prev, status: 'RETURNED' } : prev));
      setShowReturnDialog(false);
      fetchOrder();
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      }
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteOrder = async () => {
    if (!order) return;
    try {
      setIsDeleting(true);
      await api.delete(`/orders/${order.id}`);
      setShowDeleteDialog(false);
      router.push('/admin/orders');
    } catch (err: any) {
      setError(err.message || 'Failed to delete order');
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 pb-12">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-28 w-full rounded-2xl" />
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
          <Skeleton className="h-96 lg:col-span-2 rounded-2xl" />
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <EmptyState
        title="Order Not Found"
        description={error || 'The requested order could not be located.'}
        action={{ label: 'Back to Orders', onClick: () => router.push('/admin/orders') }}
      />
    );
  }

  const isCancelled = order.status === 'CANCELLED';
  const isReturned = order.status === 'RETURNED';
  const currentStatusIndex = STATUS_ORDER.indexOf(order.status);

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/admin/orders" className="p-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-gray-700">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-black text-gray-900 tracking-tight font-heading">
                Order {order.orderNumber}
              </h1>
              <Badge className={STATUS_STYLES[order.status] || 'bg-gray-100 text-gray-700'}>
                {order.status}
              </Badge>
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  order.isValley
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-900 border border-amber-200'
                }`}
              >
                {order.isValley ? 'Inside Valley' : 'Outside Valley Courier'}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">Placed on {formatDateTime(order.createdAt)}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Download Official PDF Invoice */}
          <a
            href={`/api/orders/${encodeURIComponent(order.orderNumber.replace(/[^a-zA-Z0-9_-]/g, ''))}/invoice?download=1`}
            target="_blank"
            download={`NaturesMud-Invoice-${order.orderNumber.replace(/[^a-zA-Z0-9_-]/g, '')}.pdf`}
            className="px-3 py-2 rounded-xl bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#2D5A27]" />
            <span>Download Invoice</span>
          </a>

          {/* Official WhatsApp Business Cloud API Action */}
          <Button
            size="sm"
            onClick={() => handleSendWhatsApp(waLog?.status === 'SENT')}
            disabled={isSendingWa}
            className={`text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all ${
              waLog?.status === 'SENT'
                ? 'bg-[#1A3826] hover:bg-[#152e20]'
                : waLog?.status === 'FAILED'
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-[#25D366] hover:bg-[#20ba5a]'
            }`}
          >
            {isSendingWa ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            <span>
              {isSendingWa
                ? 'Sending...'
                : waLog?.status === 'SENT'
                ? 'Resend WhatsApp'
                : 'Send WhatsApp'}
            </span>
          </Button>

          {order.customer?.phone && (
            <a
              href={`https://wa.me/${order.customer.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                `Namaste ${order.customer.name}! This is NaturesMud regarding your order ${order.orderNumber}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp Customer</span>
            </a>
          )}

          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="w-4 h-4 mr-1.5" /> Print
          </Button>

          {!isCancelled && !isReturned && canManageOrders && (
            <Button variant="outline" size="sm" onClick={() => setShowCancelDialog(true)} className="text-rose-600 hover:bg-rose-50">
              Cancel Order
            </Button>
          )}

          {canManageOrders && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDeleteDialog(true)}
              className="text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200"
            >
              <Trash2 className="w-4 h-4 mr-1.5" />
              Delete Order
            </Button>
          )}
        </div>
      </div>

      {/* WhatsApp Action Feedback Toast/Banner */}
      {waFeedback && (
        <div
          className={`p-3 rounded-2xl text-xs font-bold flex items-center justify-between gap-3 ${
            waFeedback.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {waFeedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600" />
            )}
            <span>{waFeedback.message}</span>
          </div>
          <button
            onClick={() => setWaFeedback(null)}
            className="text-gray-400 hover:text-gray-600 text-xs font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Status & Payment Action Banner */}
      <Card className="border-l-4 border-l-[#2D5A27] bg-white shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
            {/* Left: Order Status */}
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2D5A27]/10 shrink-0">
                {STATUS_ICONS[order.status] || <Package className="h-6 w-6 text-[#2D5A27]" />}
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Order Status</p>
                <div className="mt-1 flex items-center gap-3">
                  <span className="text-lg font-black text-gray-900">{order.status}</span>
                  {canManageOrders && !isCancelled && !isReturned && (
                    <Select
                      value={order.status}
                      onChange={(e) => handleStatusChange(e.target.value)}
                      options={STATUS_OPTIONS}
                      className="w-44 text-xs font-bold"
                      disabled={isUpdating}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Middle: Payment Choices (COD, Online Pay, Confirmed after delivery) */}
            <div className="flex flex-wrap items-center gap-5 border-t xl:border-t-0 xl:border-l border-gray-100 pt-4 xl:pt-0 xl:pl-6">
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Payment Method</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg border ${
                    (order.paymentMethod || '').toLowerCase() === 'cod'
                      ? 'bg-amber-50 text-amber-900 border-amber-300'
                      : 'bg-emerald-50 text-emerald-900 border-emerald-300'
                  }`}>
                    {(order.paymentMethod || '').toLowerCase() === 'cod' ? '💵 COD' : '💳 Online Pay'}
                  </span>
                  {canManageOrders && (
                    <Select
                      value={(order.paymentMethod || 'cod').toLowerCase()}
                      onChange={(e) => handleUpdatePayment({ paymentMethod: e.target.value })}
                      options={PAYMENT_METHOD_OPTIONS}
                      className="w-44 text-xs font-bold"
                      disabled={isUpdating}
                    />
                  )}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Payment Status</p>
                <div className="mt-1 flex items-center gap-2">
                  <Badge className={PAYMENT_STYLES[order.paymentStatus] || 'bg-gray-100 text-gray-700'}>
                    {order.paymentStatus === 'CONFIRMED_AFTER_DELIVERY' ? '✅ Confirmed' : order.paymentStatus}
                  </Badge>
                  {canManageOrders && (
                    <Select
                      value={order.paymentStatus}
                      onChange={(e) => handleUpdatePayment({ paymentStatus: e.target.value })}
                      options={PAYMENT_STATUS_OPTIONS}
                      className="w-52 text-xs font-bold"
                      disabled={isUpdating}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Right: Quick Action Buttons */}
            {canManageOrders && (
              <div className="flex flex-wrap items-center gap-2 border-t xl:border-t-0 border-gray-100 pt-4 xl:pt-0">
                {order.paymentStatus !== 'CONFIRMED_AFTER_DELIVERY' && (
                  <Button
                    size="sm"
                    onClick={handleConfirmAfterDelivery}
                    disabled={isUpdating}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm cursor-pointer"
                    title="Mark that customer paid cash upon receiving delivery"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>✅ Confirmed</span>
                  </Button>
                )}

                {order.paymentStatus !== 'PAID' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleMarkOnlinePayPaid}
                    disabled={isUpdating}
                    className="border-emerald-300 text-emerald-800 hover:bg-emerald-50 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                    title="Mark Online Pay Advance Received"
                  >
                    <CreditCard className="w-4 h-4 text-emerald-600" />
                    <span>Online Pay (Paid)</span>
                  </Button>
                )}

                {(order.paymentMethod || '').toLowerCase() !== 'cod' && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleSetAsCOD}
                    disabled={isUpdating}
                    className="text-gray-600 hover:text-gray-900 font-bold text-xs flex items-center gap-1 cursor-pointer"
                    title="Switch Payment Method to Cash on Delivery (COD)"
                  >
                    <Banknote className="w-3.5 h-3.5 text-gray-500" />
                    <span>Set as COD</span>
                  </Button>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Main Order Content */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-12">
        {/* Left 8 Cols: Items & Slip Inspection */}
        <div className="lg:col-span-8 space-y-6">
          {/* FonePay Receipt Slip Verification Box */}
          {order.receiptImage && (
            <Card className="border border-emerald-300 bg-emerald-50/40 overflow-hidden shadow-sm">
              <CardHeader className="bg-emerald-100/50 pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-bold text-emerald-950 flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-[#2D5A27]" />
                    Customer Payment Receipt Slip
                  </CardTitle>
                  <span className="text-xs font-bold text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
                    FonePay / Mobile Banking Slip Attached
                  </span>
                </div>
              </CardHeader>
              <CardContent className="p-5 space-y-4">
                <div className="flex flex-col sm:flex-row items-start gap-5">
                  {/* Thumbnail */}
                  <div
                    onClick={() => setShowReceiptModal(true)}
                    className="relative w-40 h-52 rounded-xl overflow-hidden border-2 border-emerald-300 shadow-md cursor-pointer group bg-black shrink-0"
                  >
                    <Image
                      src={order.receiptImage}
                      alt="Customer payment slip"
                      fill
                      className="object-cover group-hover:opacity-80 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-bold transition-opacity">
                      <Eye className="w-5 h-5 mr-1" /> Enlarge
                    </div>
                  </div>

                  {/* Details & Info */}
                  <div className="flex-1 space-y-3 text-xs text-gray-700">
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Payment Details</p>
                      <p className="text-gray-500">Uploaded by customer at checkout.</p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-emerald-200 space-y-1">
                      <p className="text-gray-500 font-medium">Merchant Account:</p>
                      <p className="font-bold text-gray-900">KRISHA AGRI LINE PVT LTD (KALANKI BRANCH)</p>
                      <p className="text-gray-500">Terminal: <span className="font-mono font-bold">2222410021365126</span></p>
                    </div>

                    {order.paymentReference && (
                      <div className="p-2.5 rounded-xl bg-white border border-emerald-200">
                        <p className="text-gray-500 font-medium">Customer Transaction Ref / ID:</p>
                        <p className="font-mono font-bold text-[#2D5A27] text-sm">{order.paymentReference}</p>
                      </div>
                    )}

                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => setShowReceiptModal(true)}
                        className="px-3 py-1.5 rounded-lg bg-[#2D5A27] text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5" /> View Full Slip
                      </button>
                      <a
                        href={order.receiptImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-800 font-bold text-xs flex items-center gap-1.5 hover:bg-gray-50"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Open in New Tab
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Order Items Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-bold text-gray-900 font-heading">
                Ordered Products ({order.items?.length || 0})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-3 text-left">Product</th>
                      <th className="px-6 py-3 text-left">Unit Price</th>
                      <th className="px-6 py-3 text-left">Qty</th>
                      <th className="px-6 py-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100 text-xs">
                    {order.items?.map((item) => (
                      <tr key={item.id}>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gray-100 relative overflow-hidden shrink-0 border border-gray-200">
                              <Image
                                src={getOrderItemImage(item)}
                                alt={item.productName}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-bold text-gray-900">{item.productName}</p>
                              <p className="text-gray-400 text-[11px]">SKU: {item.productSku || 'NM-001'}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-700">{formatNPR(item.unitPrice)}</td>
                        <td className="px-6 py-4 font-bold text-gray-900">{item.quantity}</td>
                        <td className="px-6 py-4 text-right font-black text-gray-900">{formatNPR(item.totalPrice)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals Summary */}
              <div className="p-6 bg-[#FAF7F2] border-t border-gray-200 space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">{formatNPR(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charge ({order.isValley ? 'Kathmandu Valley' : 'Outside Valley Courier'})</span>
                  <span className="font-bold text-gray-900">{formatNPR(order.shippingFee)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Discount</span>
                    <span>-{formatNPR(order.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-gray-200 text-sm font-black text-gray-900">
                  <span>Grand Total</span>
                  <span className="text-[#2D5A27]">{formatNPR(order.grandTotal)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right 4 Cols: Payment Choice & Verification, WhatsApp Audit, Customer, Shipping & History */}
        <div className="lg:col-span-4 space-y-6">
          {/* Payment & Collection Choice Card */}
          <Card className="border border-emerald-300 bg-white shadow-sm overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 pb-3 border-b border-emerald-200">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-bold text-emerald-950 flex items-center gap-1.5 font-heading uppercase tracking-wider">
                  <CreditCard className="w-3.5 h-3.5 text-[#2D5A27]" />
                  Payment & Collection
                </CardTitle>
                <Badge className={PAYMENT_STYLES[order.paymentStatus] || 'bg-gray-100 text-gray-700'}>
                  {order.paymentStatus === 'CONFIRMED_AFTER_DELIVERY' ? '✅ Confirmed' : order.paymentStatus}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-4 space-y-3.5 text-xs">
              {/* Payment Method Toggle: COD vs Online Pay */}
              <div className="space-y-1.5">
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Payment Method:</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleUpdatePayment({ paymentMethod: 'cod' })}
                    disabled={isUpdating || !canManageOrders}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      (order.paymentMethod || '').toLowerCase() === 'cod'
                        ? 'border-amber-400 bg-amber-50 text-amber-950 font-bold shadow-2xs ring-1 ring-amber-300'
                        : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      <Banknote className="w-3.5 h-3.5 text-amber-600" />
                      <span>COD</span>
                    </div>
                    <p className="text-[10px] text-gray-500 font-normal mt-0.5">Cash on Delivery</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleUpdatePayment({ paymentMethod: 'online_pay' })}
                    disabled={isUpdating || !canManageOrders}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      (order.paymentMethod || '').toLowerCase() !== 'cod'
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-950 font-bold shadow-2xs ring-1 ring-emerald-300'
                        : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Online Pay</span>
                    </div>
                    <p className="text-[10px] text-gray-500 font-normal mt-0.5">FonePay / QR / Card</p>
                  </button>
                </div>
              </div>

              {/* Payment Status Choices: Unpaid, Online Pay, Confirmed */}
              <div className="space-y-1.5 pt-2 border-t border-gray-100">
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Payment Choices & Status:</p>
                <div className="space-y-2">
                  {/* Choice 1: Confirmed */}
                  <button
                    type="button"
                    onClick={handleConfirmAfterDelivery}
                    disabled={isUpdating || !canManageOrders}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      order.paymentStatus === 'CONFIRMED_AFTER_DELIVERY'
                        ? 'border-emerald-600 bg-emerald-50/90 text-emerald-950 font-bold shadow-xs ring-2 ring-emerald-500/20'
                        : 'border-gray-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/30 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${order.paymentStatus === 'CONFIRMED_AFTER_DELIVERY' ? 'text-emerald-700' : 'text-gray-400'}`} />
                      <div>
                        <p className="text-xs font-bold leading-tight text-gray-900">✅ Confirmed</p>
                        <p className="text-[10px] text-gray-500 font-normal">Cash collected upon successful delivery</p>
                      </div>
                    </div>
                    {order.paymentStatus === 'CONFIRMED_AFTER_DELIVERY' ? (
                      <span className="text-[10px] font-black text-emerald-800 bg-emerald-200/80 px-2 py-0.5 rounded-full shrink-0">ACTIVE</span>
                    ) : (
                      <span className="text-[10px] text-emerald-700 font-bold shrink-0">Select</span>
                    )}
                  </button>

                  {/* Choice 2: Online Pay (Paid) */}
                  <button
                    type="button"
                    onClick={handleMarkOnlinePayPaid}
                    disabled={isUpdating || !canManageOrders}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      order.paymentStatus === 'PAID'
                        ? 'border-teal-600 bg-teal-50/90 text-teal-950 font-bold shadow-xs ring-2 ring-teal-500/20'
                        : 'border-gray-200 bg-white hover:border-teal-300 hover:bg-teal-50/30 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <CreditCard className={`w-4 h-4 shrink-0 ${order.paymentStatus === 'PAID' ? 'text-teal-700' : 'text-gray-400'}`} />
                      <div>
                        <p className="text-xs font-bold leading-tight text-gray-900">Online Pay (Paid)</p>
                        <p className="text-[10px] text-gray-500 font-normal">Verified digital payment / advance</p>
                      </div>
                    </div>
                    {order.paymentStatus === 'PAID' ? (
                      <span className="text-[10px] font-black text-teal-800 bg-teal-200/80 px-2 py-0.5 rounded-full shrink-0">PAID</span>
                    ) : (
                      <span className="text-[10px] text-teal-700 font-bold shrink-0">Select</span>
                    )}
                  </button>

                  {/* Choice 3: COD Unpaid / Pending */}
                  <button
                    type="button"
                    onClick={() => handleUpdatePayment({ paymentStatus: 'UNPAID', paymentMethod: 'cod' })}
                    disabled={isUpdating || !canManageOrders}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      order.paymentStatus === 'UNPAID' || order.paymentStatus === 'PENDING'
                        ? 'border-amber-500 bg-amber-50/90 text-amber-950 font-bold shadow-xs ring-2 ring-amber-400/20'
                        : 'border-gray-200 bg-white hover:border-amber-300 hover:bg-amber-50/30 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Clock className={`w-4 h-4 shrink-0 ${(order.paymentStatus === 'UNPAID' || order.paymentStatus === 'PENDING') ? 'text-amber-600' : 'text-gray-400'}`} />
                      <div>
                        <p className="text-xs font-bold leading-tight text-gray-900">COD (Unpaid / Pending)</p>
                        <p className="text-[10px] text-gray-500 font-normal">Cash pending collection at doorstep</p>
                      </div>
                    </div>
                    {(order.paymentStatus === 'UNPAID' || order.paymentStatus === 'PENDING') ? (
                      <span className="text-[10px] font-black text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-full shrink-0">PENDING</span>
                    ) : (
                      <span className="text-[10px] text-amber-700 font-bold shrink-0">Select</span>
                    )}
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Official WhatsApp Business Platform Delivery Status & Audit Log */}
          <Card className="border border-emerald-300 bg-gradient-to-br from-emerald-50/40 via-white to-emerald-50/20 overflow-hidden shadow-md">
            <CardHeader className="bg-emerald-100/60 pb-3 border-b border-emerald-200">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-bold text-emerald-950 flex items-center gap-1.5 font-heading uppercase tracking-wider">
                  <MessageSquare className="w-3.5 h-3.5 text-[#2D5A27]" />
                  WhatsApp Direct Dispatch
                </CardTitle>
                <Badge
                  className={`text-[10px] font-bold ${
                    waLog?.status === 'SENT'
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : waLog?.status === 'QUEUED'
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : waLog?.status === 'FAILED'
                      ? 'bg-rose-100 text-rose-800 border-rose-300'
                      : 'bg-gray-100 text-gray-600 border-gray-200'
                  }`}
                >
                  {waLog?.status || 'READY_TO_SEND'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-4 space-y-3.5 text-xs">
              
              {/* Recipient Target Choice */}
              <div className="space-y-1.5 bg-white p-2.5 rounded-xl border border-emerald-200 shadow-2xs">
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Select Recipient:</p>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setRecipientTarget('admin')}
                    className={`px-2.5 py-1.5 rounded-lg font-bold text-[11px] border transition-all text-left ${
                      recipientTarget === 'admin'
                        ? 'bg-[#2D5A27] text-white border-[#2D5A27] shadow-xs'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <p className="leading-tight">My Testing Number</p>
                    <p className="text-[10px] opacity-80 font-mono">+977-9713888002</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRecipientTarget('customer')}
                    className={`px-2.5 py-1.5 rounded-lg font-bold text-[11px] border transition-all text-left ${
                      recipientTarget === 'customer'
                        ? 'bg-[#2D5A27] text-white border-[#2D5A27] shadow-xs'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <p className="leading-tight truncate">Customer Phone</p>
                    <p className="text-[10px] opacity-80 font-mono truncate">
                      {order.customer?.phone || order.shippingAddress?.phone || 'No phone'}
                    </p>
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-gray-500">
                  <span>Target Phone:</span>
                  <span className="font-mono font-bold text-gray-900">
                    +{recipientTarget === 'admin' ? '9779713888002' : (order.customer?.phone || order.shippingAddress?.phone || '9779713888002').replace(/[^0-9]/g, '')}
                  </span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Message Type:</span>
                  <span className="font-bold text-gray-900">Official Order Invoice</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Invoice PDF:</span>
                  <a
                    href={`/api/orders/${encodeURIComponent(order.orderNumber.replace(/[^a-zA-Z0-9_-]/g, ''))}/invoice`}
                    target="_blank"
                    className="font-bold text-[#2D5A27] hover:underline flex items-center gap-1"
                  >
                    <span>INV-{order.orderNumber.replace(/[^a-zA-Z0-9_-]/g, '')}.pdf</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>

                {waLog?.sentAt && (
                  <div className="flex justify-between text-gray-500">
                    <span>Last Dispatched:</span>
                    <span className="text-gray-900 font-medium">{formatDateTime(waLog.sentAt)}</span>
                  </div>
                )}
              </div>

              {waFeedback && (
                <div className={`p-2.5 rounded-xl border text-[11px] font-bold ${
                  waFeedback.type === 'success' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-rose-50 text-rose-800 border-rose-200'
                }`}>
                  {waFeedback.message}
                </div>
              )}

              {/* Primary 1-Click WhatsApp Button */}
              <div className="pt-2 border-t border-emerald-200 space-y-2">
                <Button
                  size="sm"
                  onClick={() => handleSendWhatsApp(true)}
                  disabled={isSendingWa}
                  className="w-full py-2.5 text-xs font-black bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {isSendingWa
                      ? 'Opening WhatsApp...'
                      : recipientTarget === 'admin'
                      ? '💬 Send / Open on My WhatsApp (+977-9713888002)'
                      : '💬 Send / Open Customer WhatsApp'}
                  </span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Customer Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold text-gray-900 font-heading">Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2D5A27]/10 flex items-center justify-center text-[#2D5A27] shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{order.customer?.name || order.shippingAddress?.fullName || 'Customer'}</p>
                  <p className="text-gray-500">{order.customer?.email || 'No email provided'}</p>
                </div>
              </div>

              {(order.customer?.phone || order.shippingAddress?.phone) && (
                <div className="flex items-center gap-2 text-gray-700 font-medium pt-1">
                  <Phone className="w-3.5 h-3.5 text-gray-400" />
                  <span>{order.customer?.phone || order.shippingAddress?.phone}</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Customer Acquisition Source Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold text-gray-900 font-heading">How Customer Reached Site</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-gray-700">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Primary Channel:</span>
                <span className={`font-bold px-2.5 py-0.5 rounded-full border ${
                  order.attribution?.isTracked
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-gray-100 text-gray-600 border-gray-200'
                }`}>
                  {order.attribution?.channel || 'Untracked (Pre-Attribution)'}
                </span>
              </div>
              {order.attribution?.firstChannel && order.attribution.firstChannel !== order.attribution.channel && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">First Visit:</span>
                  <span className="font-semibold text-gray-900">{order.attribution.firstChannel}</span>
                </div>
              )}
              {order.attribution?.landingPage && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-gray-500 shrink-0">Landing Page:</span>
                  <span className="font-mono text-[11px] text-gray-800 truncate">{order.attribution.landingPage}</span>
                </div>
              )}
              {order.attribution?.utmCampaign && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-gray-500 shrink-0">Campaign:</span>
                  <span className="font-mono text-[11px] text-gray-800 truncate">{order.attribution.utmCampaign}</span>
                </div>
              )}
              {order.attribution?.selfReported && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-gray-500 shrink-0">Customer Reported:</span>
                  <span className="font-semibold text-[#2D5A27]">{order.attribution.selfReported}</span>
                </div>
              )}
              {order.note && (
                <div className="pt-2 border-t border-gray-100">
                  <span className="text-gray-500 block mb-0.5">Order Note:</span>
                  <p className="text-gray-800 font-medium">{order.note}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold text-gray-900 font-heading">Delivery Address</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-gray-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#2D5A27] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold text-gray-900">{order.shippingAddress?.fullName}</p>
                  <p>{order.shippingAddress?.addressLine1}</p>
                  <p className="font-semibold text-[#2D5A27]">
                    {order.shippingAddress?.city}, {order.shippingAddress?.state || 'Nepal'}
                  </p>
                  <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                    {order.isValley ? 'Inside Valley Delivery' : 'Outside Valley Courier Dispatch'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Status History */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold text-gray-900 font-heading">Status History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              {order.statusHistory?.map((h) => (
                <div key={h.id} className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <Badge className={STATUS_STYLES[h.status] || 'bg-gray-100 text-gray-700 text-[10px]'}>
                      {h.status}
                    </Badge>
                    <span className="text-[10px] text-gray-400">{timeAgo(h.createdAt)}</span>
                  </div>
                  {h.comment && <p className="text-gray-600 leading-snug">{h.comment}</p>}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Full Resolution Receipt Modal */}
      {showReceiptModal && order.receiptImage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl overflow-hidden max-w-xl w-full shadow-2xl relative">
            <div className="p-4 bg-gray-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold">
                <QrCode className="w-4 h-4 text-[#EBC164]" />
                <span>Payment Slip · {order.orderNumber}</span>
              </div>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="p-1 rounded-lg hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-gray-100 max-h-[75vh] overflow-y-auto flex items-center justify-center">
              <img
                src={order.receiptImage}
                alt="Full receipt slip"
                className="max-h-[70vh] w-auto object-contain rounded-xl shadow-md"
              />
            </div>

            <div className="p-4 bg-white border-t border-gray-200 flex items-center justify-between gap-3">
              <span className="text-xs text-gray-500 font-mono">
                Ref: {order.paymentReference || 'None entered'}
              </span>
              <Button
                size="sm"
                onClick={() => {
                  handleApprovePayment();
                  setShowReceiptModal(false);
                }}
                disabled={order.paymentStatus === 'PAID'}
                className="bg-[#2D5A27] text-white font-bold text-xs"
              >
                {order.paymentStatus === 'PAID' ? 'Already Verified (PAID)' : 'Approve & Mark Paid'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Dialog */}
      <ConfirmDialog
        open={showCancelDialog}
        onClose={() => setShowCancelDialog(false)}
        onConfirm={handleCancelOrder}
        title="Cancel Order"
        description="Are you sure you want to cancel this order?"
        confirmLabel="Cancel Order"
        cancelLabel="Keep Order"
        variant="danger"
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteOrder}
        title="Delete Order Permanently"
        description={`Are you sure you want to permanently delete order #${order.orderNumber}? This will remove all items and status history. This action cannot be undone.`}
        confirmLabel={isDeleting ? 'Deleting...' : 'Delete Order'}
        cancelLabel="Keep Order"
        variant="danger"
        loading={isDeleting}
      />
    </div>
  );
}