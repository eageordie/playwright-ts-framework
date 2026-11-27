import { test, expect } from '@fixtures/index';
import { ErrorBody, Product, ProductList } from '@api/types';

test.describe('Products API', () => {
  test('list supports pagination @smoke', async ({ productsApi }) => {
    const first: ProductList = await (await productsApi.list(10, 0)).json();
    const second: ProductList = await (await productsApi.list(10, 10)).json();

    expect(first.products).toHaveLength(10);
    expect(second.skip).toBe(10);
    expect(first.total).toBeGreaterThan(20);

    const firstIds = first.products.map((p) => p.id);
    expect(second.products.some((p) => firstIds.includes(p.id))).toBe(false);
  });

  test('product has the expected fields and types', async ({ productsApi }) => {
    const res = await productsApi.byId(1);
    expect(res.status()).toBe(200);

    const product: Product = await res.json();
    expect(product).toMatchObject({
      id: 1,
      title: expect.any(String),
      category: expect.any(String),
      price: expect.any(Number),
      stock: expect.any(Number),
    });
    expect(product.price).toBeGreaterThan(0);
    expect(product.rating).toBeGreaterThanOrEqual(0);
    expect(product.rating).toBeLessThanOrEqual(5);
  });

  test('unknown product returns 404', async ({ productsApi }) => {
    const res = await productsApi.byId(0);
    expect(res.status()).toBe(404);

    const body: ErrorBody = await res.json();
    expect(body.message).toBe("Product with id '0' not found");
  });

  test('search returns only matching products', async ({ productsApi }) => {
    const body: ProductList = await (await productsApi.search('phone')).json();

    expect(body.products.length).toBeGreaterThan(0);
    for (const p of body.products) {
      expect(`${p.title} ${p.description} ${p.category}`.toLowerCase()).toContain('phone');
    }
  });

  test('category filter returns only that category', async ({ productsApi }) => {
    const body: ProductList = await (await productsApi.byCategory('smartphones')).json();

    expect(body.products.length).toBeGreaterThan(0);
    expect(new Set(body.products.map((p) => p.category))).toEqual(new Set(['smartphones']));
  });

  test('add, update and delete are echoed back', async ({ productsApi }) => {
    // The demo API does not persist writes: it returns what the object would look like
    const created: Product = await (await productsApi.add({ title: 'QA test product', price: 19.99 })).json();
    expect(created.id).toBeTruthy();
    expect(created.title).toBe('QA test product');

    const updated = await productsApi.update(1, { price: 9.99 });
    expect(updated.status()).toBe(200);
    expect((await updated.json()).price).toBe(9.99);

    const deleted = await productsApi.remove(1);
    expect(deleted.status()).toBe(200);
    expect((await deleted.json()).isDeleted).toBe(true);
  });
});
