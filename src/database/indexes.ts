import { Db } from 'mongodb';

/**
 * Crée tous les index MongoDB recommandés — §3.3 de l'audit.
 * À appeler au démarrage de l'application, après connexion à la base.
 * Les index sont créés en mode idempotent (background, ignoreErrors si existants).
 */
export async function ensureIndexes(db: Db): Promise<void> {
  try {
    // ─── Collection SALES ─────────────────────────────────────────────────────
    await db.collection('sales').createIndexes([
      {
        key: { shop: 1, created_at: -1 },
        name: 'shop_date',
        background: true,
      },
      {
        key: { shop: 1, productId: 1, created_at: -1 },
        name: 'shop_product_date',
        background: true,
      },
      {
        key: { shop: 1, validated: 1 },
        name: 'shop_validated',
        background: true,
      },
    ]);

    // ─── Collection MOVEMENTS ─────────────────────────────────────────────────
    await db.collection('movements').createIndexes([
      {
        key: { shop: 1, date: -1 },
        name: 'shop_date',
        background: true,
      },
      {
        key: { shop: 1, productId: 1, date: -1 },
        name: 'shop_product_date',
        background: true,
      },
      {
        key: { shop: 1, type: 1 },
        name: 'shop_type',
        background: true,
      },
    ]);

    // ─── Collection STOCK_LEVELS ──────────────────────────────────────────────
    await db.collection('stock_levels').createIndexes([
      {
        key: { productId: 1, shop: 1 },
        name: 'product_shop_unique',
        unique: true,
        background: true,
      },
      {
        key: { shop: 1, quantity: 1 },
        name: 'shop_qty_alerts',
        background: true,
      },
    ]);

    // ─── Collection PRODUCTS ──────────────────────────────────────────────────
    await db.collection('products').createIndexes([
      {
        key: { shop: 1, category: 1 },
        name: 'shop_category',
        background: true,
      },
      {
        key: { shop: 1, active: 1 },
        name: 'shop_active',
        background: true,
      },
    ]);

    // ─── Collection USERS ─────────────────────────────────────────────────────
    await db.collection('users').createIndexes([
      {
        key: { email: 1 },
        name: 'email_unique',
        unique: true,
        sparse: true,
        background: true,
      },
    ]);

    console.log('✅ [Database] Index MongoDB vérifiés et créés avec succès');
  } catch (error) {
    // Ne pas bloquer le démarrage si les index échouent
    console.warn('⚠️ [Database] Erreur lors de la création des index:', error.message);
  }
}
