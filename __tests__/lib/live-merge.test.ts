import { mergeLiveProductsWithCatalog, normalizeProduct, products as staticProducts } from '@/lib/data/products';

describe('Live catalog merge & product normalization', () => {
  it('includes brand-new admin products not present in static catalog', () => {
    const livePayload = [
      {
        id: 196,
        slug: 'naturesmud-flax-seeds-350gm',
        name: 'Naturesmud Flax Seeds 350gm',
        sku: 'NM-NATURESMUD_FLAX_SEEDS_35-33198',
        price: '480.00',
        compare_at_price: null,
        stock_quantity: 100,
        is_active: 1,
        is_featured: 1,
        weight: null,
        unit: 'PC',
        images: ['/uploads/flax-350.jpg'],
        category: { id: 2, name: 'Seeds', slug: 'seeds' },
      },
    ];

    const merged = mergeLiveProductsWithCatalog(livePayload);
    expect(merged).toHaveLength(1);
    expect(merged[0].slug).toBe('naturesmud-flax-seeds-350gm');
    expect(merged[0].price).toBe(480);
    expect(merged[0].stock).toBe(100);
    expect(merged[0].weight).toBe('350 GM');
    expect(merged[0].image).toBe('/uploads/flax-350.jpg');
    expect(merged[0].categorySlug).toBe('seeds');
    expect(merged[0].isFeatured).toBe(true);
    expect(merged[0].compareAtPrice).toBeUndefined();
  });

  it('prefers live DB edits over static baseline and does not resurrect deleted items', () => {
    const livePayload = [
      {
        id: 170,
        slug: 'dates-powder',
        name: 'Dates Powder',
        price: '450.00',
        compare_at_price: null,
        stock_quantity: 9,
        is_active: 1,
        images: ['/uploads/dates-live.jpg'],
        category: { id: 1, name: 'Powders', slug: 'powders' },
      },
    ];

    const merged = mergeLiveProductsWithCatalog(livePayload);
    expect(merged).toHaveLength(1);
    expect(merged[0].price).toBe(450);
    expect(merged[0].stock).toBe(9);
    expect(merged[0].image).toBe('/uploads/dates-live.jpg');
    expect(merged[0].compareAtPrice).toBeUndefined();
  });

  it('omits inactive live products and preserves static fallback only when API fails (null)', () => {
    expect(mergeLiveProductsWithCatalog([{ slug: 'test-off', name: 'Off', price: 100, is_active: 0 }])).toEqual([]);
    expect(mergeLiveProductsWithCatalog([])).toEqual([]);
    expect(mergeLiveProductsWithCatalog(null).length).toBe(staticProducts.length);
  });

  it('normalizes live JSON string images and respects stock_quantity = 0', () => {
    const prod = normalizeProduct({
      id: 201,
      slug: 'out-of-stock-test',
      name: 'Sample Jar 250g',
      price: 300,
      stock_quantity: 0,
      is_active: 1,
      images: JSON.stringify([{ url: '/uploads/sample.jpg', isPrimary: false }, { url: '/uploads/primary.jpg', isPrimary: true }]),
      meta_title: 'Custom Admin SEO Title',
      meta_description: 'Custom Admin Meta Description',
    });

    expect(prod.stock).toBe(0);
    expect(prod.inStock).toBe(false);
    expect(prod.image).toBe('/uploads/primary.jpg');
    expect(prod.weight).toBe('250 GM');
    expect(prod.seo_title).toBe('Custom Admin SEO Title');
    expect(prod.meta_description).toBe('Custom Admin Meta Description');
  });
});
