import { Router } from 'express';
import { authenticate } from '../middlewares/auth';
import { requireMinRole } from '../middlewares/rbac';
import { laravelDb, pool, extractOrderAttribution } from '../services/laravelDb';

const router = Router();

// All order routes require authentication
router.use(authenticate);

// GET /api/admin/orders/new — stub so the Next.js page doesn't get a 404
// when the admin navigates to the "Create New Order" page
router.get('/new', requireMinRole('VIEWER'), (_req, res) => {
  res.json({ data: null, message: 'New order form — no server data required' });
});

// GET /api/admin/orders - List orders with filters
router.get('/', requireMinRole('VIEWER'), async (req, res, next) => {
  try {
    const { page, limit, search, status, paymentStatus, paymentMethod, sortBy, sortOrder } = req.query;
    let result;
    try {
      result = await laravelDb.getOrders({
        page: page ? Number(page) : undefined,
        limit: limit ? Number(limit) : undefined,
        search: search?.toString(),
        status: status?.toString(),
        paymentStatus: paymentStatus?.toString(),
        paymentMethod: paymentMethod?.toString(),
        sortBy: sortBy?.toString(),
        sortOrder: sortOrder?.toString(),
      });
    } catch (dbErr: any) {
      // Graceful degradation: if MySQL/Laravel DB is unavailable, return empty state
      console.warn('[orders] laravelDb.getOrders failed:', dbErr?.message);
      result = { data: [], pagination: { page: 1, limit: 20, total: 0, totalPages: 0 } };
    }

    // Map to frontend expected format
    res.json({
      data: result.data.map((order: any) => {
        const attr = extractOrderAttribution(order);
        return {
          id: String(order.id),
          orderNumber: order.order_number || `#${String(order.id).padStart(6, '0')}`,
          status: (order.status || 'PENDING').toUpperCase(),
          paymentStatus: (order.payment_status || 'UNPAID').toUpperCase(),
          paymentMethod: order.payment_method,
          receiptImage: order.receipt_image || null,
          paymentReference: order.payment_reference || null,
          isValley: typeof order.is_valley !== 'undefined' ? Boolean(order.is_valley) : true,
          subtotal: Number(order.subtotal),
          shippingFee: Number(order.shipping_fee || 0),
          discount: Number(order.discount || 0),
          total: Number(order.total),
          grandTotal: Number(order.total),
          attribution: attr,
          createdAt: order.created_at,
          updatedAt: order.created_at,
          customer: {
            id: order.user_id ? String(order.user_id) : null,
            name: order.shipping_name || 'Guest',
            email: order.shipping_email || '',
          },
          items: Array.isArray(order.items) ? order.items : [],
        };
      }),
      pagination: {
        page: result.pagination.page,
        limit: result.pagination.limit,
        total: result.pagination.total,
        totalPages: result.pagination.totalPages,
      },
    });
  } catch (err) {
    next(err);
  }
});


// GET /api/admin/orders/stats - Order statistics
router.get('/stats', requireMinRole('VIEWER'), async (req, res, next) => {
  try {
    const stats = await laravelDb.getDashboardStats();
    res.json({
      data: {
        byStatus: stats.ordersByStatus,
        total: stats.totalOrders,
        pending: stats.pendingOrders,
        today: stats.ordersToday,
        revenue: stats.totalRevenue,
        revenueToday: stats.revenueToday,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/orders/:id - Get single order
router.get('/:id', requireMinRole('VIEWER'), async (req, res, next) => {
  try {
    const order = await laravelDb.getOrderById(String(req.params.id));
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const attr = extractOrderAttribution(order);
    res.json({
      data: {
        id: String(order.id),
        orderNumber: order.order_number || '#' + String(order.id).padStart(6, '0'),
        status: (order.status || 'PENDING').toUpperCase(),
        paymentStatus: (order.payment_status || 'UNPAID').toUpperCase(),
        paymentMethod: order.payment_method,
        receiptImage: order.receipt_image || null,
        paymentReference: order.payment_reference || null,
        isValley: typeof order.is_valley !== 'undefined' ? Boolean(order.is_valley) : true,
        subtotal: Number(order.subtotal),
        shippingFee: Number(order.shipping_fee || 0),
        discount: Number(order.discount || 0),
        tax: Number(order.tax || 0),
        grandTotal: Number(order.total),
        note: attr.cleanNotes,
        attribution: attr,
        createdAt: order.created_at,
        updatedAt: order.updated_at || order.created_at,
        customer: {
          id: order.user_id ? String(order.user_id) : null,
          name: order.user_name || order.shipping_name || 'Guest',
          email: order.user_email || order.shipping_email || '',
          phone: order.user_phone || order.shipping_phone || '',
        },
        shippingAddress: {
          fullName: order.shipping_name || 'Guest',
          phone: order.shipping_phone,
          addressLine1: order.shipping_address || '',
          addressLine2: '',
          city: order.shipping_city || '',
          state: order.shipping_zone || '',
          postalCode: '',
          country: order.shipping_country || 'Nepal',
        },
        items: (order.items || []).map((item: any) => ({
          id: String(item.id),
          productId: item.product_id ? String(item.product_id) : null,
          productSku: item.product_sku || null,
          productName: item.product_name,
          productImage: item.product_image || '/products/sweet-potato-powder.jpg',
          quantity: Number(item.quantity),
          unitPrice: Number(item.unit_price || 0),
          totalPrice: Number(item.line_total || 0),
        })),
        statusHistory: (order.status_history || []).map((h: any) => ({
          id: String(h.id),
          status: (h.status || '').toUpperCase(),
          comment: h.note || null,
          createdAt: h.created_at,
          changedBy: h.changed_by_name ? { name: h.changed_by_name } : null,
        })),
      },
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/orders/:id/payment - Approve/Verify payment or update payment choices (COD, Online Pay, Confirmed after delivery)
router.patch('/:id/payment', requireMinRole('ADMIN'), async (req, res, next) => {
  try {
    const { paymentStatus, paymentMethod, status, comment } = req.body;
    const orderId = req.params.id;

    const normPayStatus = paymentStatus ? String(paymentStatus).toLowerCase() : null;
    const normPayMethod = paymentMethod ? String(paymentMethod).toLowerCase() : null;
    const normOrderStatus = status ? String(status).toLowerCase() : null;

    const updates: string[] = ['updated_at = NOW()'];
    const params: any[] = [];

    if (normPayStatus) {
      updates.push('payment_status = ?');
      params.push(normPayStatus);
      if (normPayStatus === 'paid' || normPayStatus === 'confirmed_after_delivery') {
        updates.push('paid_at = COALESCE(paid_at, NOW())');
      }
    }

    if (normPayMethod) {
      updates.push('payment_method = ?');
      params.push(normPayMethod);
    }

    if (normOrderStatus) {
      updates.push('status = ?');
      params.push(normOrderStatus);
      if (normOrderStatus === 'delivered') {
        updates.push('delivered_at = COALESCE(delivered_at, NOW())');
      }
    }

    params.push(orderId);

    await pool.query(
      `UPDATE orders SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    let historyNote = comment;
    if (!historyNote) {
      if (normPayStatus === 'confirmed_after_delivery') {
        historyNote = 'Payment confirmed after delivery (COD received).';
      } else if (normPayStatus === 'paid') {
        historyNote = `Payment marked as Paid (${normPayMethod === 'cod' ? 'COD' : 'Online Pay'}).`;
      } else if (normPayMethod) {
        historyNote = `Payment method set to ${normPayMethod.toUpperCase()}.`;
      } else {
        historyNote = `Payment status updated to ${paymentStatus || 'updated'}.`;
      }
    }

    const historyStatus = normOrderStatus || 'confirmed';
    await pool.query(
      `INSERT INTO order_status_histories (order_id, status, note, created_at, updated_at)
       VALUES (?, ?, ?, NOW(), NOW())`,
      [orderId, historyStatus, historyNote]
    );

    res.json({ success: true, message: 'Payment details updated successfully.' });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/orders/:id/status - Update order status
router.patch('/:id/status', requireMinRole('ADMIN'), async (req, res, next) => {
  try {
    const { status, comment } = req.body;
    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }
    const result = await laravelDb.updateOrderStatus(
      String(req.params.id),
      status,
      comment,
      req.user?.name
    );
    res.json({ data: result });
  } catch (err: any) {
    if (err.message?.includes('Invalid status')) {
      return res.status(400).json({ message: err.message });
    }
    if (err.message?.includes('not found')) {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
});

// PUT /api/admin/orders/:id - Edit order
router.put('/:id', requireMinRole('ADMIN'), async (req, res, next) => {
  try {
    const result = await laravelDb.updateOrder(String(req.params.id), req.body);
    if (!result) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json({ data: result });
  } catch (err: any) {
    if (err.message?.includes('not found')) {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
});

// DELETE /api/admin/orders/:id - Delete single order
router.delete('/:id', requireMinRole('ADMIN'), async (req, res, next) => {
  try {
    const result = await laravelDb.deleteOrder(String(req.params.id));
    res.json({
      success: true,
      message: 'Order deleted successfully.',
      data: result,
    });
  } catch (err: any) {
    if (err.message?.includes('not found')) {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
});

// POST /api/admin/orders/bulk-delete - Delete multiple orders
router.post('/bulk-delete', requireMinRole('ADMIN'), async (req, res, next) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'Order IDs array is required' });
    }
    const results = await laravelDb.deleteOrders(ids.map(String));
    res.json({
      success: true,
      message: `${results.length} orders deleted successfully.`,
      data: results,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
