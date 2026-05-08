"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureIndexes = ensureIndexes;
async function ensureIndexes(db) {
    try {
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
    }
    catch (error) {
        console.warn('⚠️ [Database] Erreur lors de la création des index:', error.message);
    }
}
//# sourceMappingURL=indexes.js.map