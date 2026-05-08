"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("../../src/database");
const mongodb_1 = require("mongodb");
const common_1 = require("./common");
const database = database_1.MongoDatabase.getInstance();
async function insertData() {
    console.log('--- Démarrage de l\'insertion des données métier ---');
    const db = await database.getDatabase();
    try {
        (0, common_1.setLoader)('Insertion des boutiques...');
        const shopsCollection = db.collection('shops');
        await shopsCollection.deleteMany({});
        const shops = [
            { _id: new mongodb_1.ObjectId(), id: 'TRADEX', name: 'Tradex PK14', location: 'Douala, PK14', description: 'Station Tradex PK14', active: true, created_at: Date.now() },
            { _id: new mongodb_1.ObjectId(), id: 'SHELL', name: 'Shell Akwa', location: 'Douala, Akwa', description: 'Station Shell Akwa', active: true, created_at: Date.now() },
        ];
        await shopsCollection.insertMany(shops);
        (0, common_1.stopLoader)(true);
        (0, common_1.setLoader)('Insertion des catégories...');
        const categoriesCollection = db.collection('categories');
        await categoriesCollection.deleteMany({});
        const categories = [
            { _id: new mongodb_1.ObjectId(), name: 'Électroménager', shop: 'TRADEX', active: true, created_at: Date.now() },
            { _id: new mongodb_1.ObjectId(), name: 'Boissons', shop: 'TRADEX', active: true, created_at: Date.now() },
            { _id: new mongodb_1.ObjectId(), name: 'Téléphonie', shop: 'TRADEX', active: true, created_at: Date.now() },
            { _id: new mongodb_1.ObjectId(), name: 'Épicerie', shop: 'TRADEX', active: true, created_at: Date.now() },
            { _id: new mongodb_1.ObjectId(), name: 'Électroménager', shop: 'SHELL', active: true, created_at: Date.now() },
            { _id: new mongodb_1.ObjectId(), name: 'Boissons', shop: 'SHELL', active: true, created_at: Date.now() },
            { _id: new mongodb_1.ObjectId(), name: 'Téléphonie', shop: 'SHELL', active: true, created_at: Date.now() },
        ];
        await categoriesCollection.insertMany(categories);
        (0, common_1.stopLoader)(true);
        (0, common_1.setLoader)('Insertion des produits...');
        const productsCollection = db.collection('products');
        await productsCollection.deleteMany({});
        const tradexElectro = categories.find(c => c.name === 'Électroménager' && c.shop === 'TRADEX')?._id;
        const shellElectro = categories.find(c => c.name === 'Électroménager' && c.shop === 'SHELL')?._id;
        const products = [
            {
                _id: new mongodb_1.ObjectId(),
                code: 'TV001',
                categoryId: tradexElectro?.toString(),
                type: 'Audiovisuel',
                name: 'TV Smart 32 pouces',
                unit: 'Unité',
                referencePrice: 95000,
                minStockAlert: 5,
                defaultMargin: 0.15,
                restockLeadTime: 7,
                abcClass: 'A',
                shop: 'TRADEX',
                active: true,
                created_at: Date.now()
            },
            {
                _id: new mongodb_1.ObjectId(),
                code: 'VEN001',
                categoryId: tradexElectro?.toString(),
                type: 'Climatisation',
                name: 'Ventilateur Binatone',
                unit: 'Unité',
                referencePrice: 25000,
                minStockAlert: 10,
                defaultMargin: 0.20,
                restockLeadTime: 5,
                abcClass: 'B',
                shop: 'TRADEX',
                active: true,
                created_at: Date.now()
            },
            {
                _id: new mongodb_1.ObjectId(),
                code: 'TV001',
                categoryId: shellElectro?.toString(),
                type: 'Audiovisuel',
                name: 'TV Smart 32 pouces',
                unit: 'Unité',
                referencePrice: 95000,
                minStockAlert: 3,
                defaultMargin: 0.18,
                restockLeadTime: 10,
                abcClass: 'A',
                shop: 'SHELL',
                active: true,
                created_at: Date.now()
            }
        ];
        await productsCollection.insertMany(products);
        (0, common_1.stopLoader)(true);
        (0, common_1.setLoader)('Insertion des fournisseurs...');
        const suppliersCollection = db.collection('suppliers');
        await suppliersCollection.deleteMany({});
        const suppliers = [
            { _id: new mongodb_1.ObjectId(), name: 'SAMSUNG Cameroon', phone: '670000000', shop: 'TRADEX', active: true, created_at: Date.now() },
            { _id: new mongodb_1.ObjectId(), name: 'BINATONE Africa', phone: '690000000', shop: 'TRADEX', active: true, created_at: Date.now() },
        ];
        await suppliersCollection.insertMany(suppliers);
        (0, common_1.stopLoader)(true);
        (0, common_1.setLoader)('Insertion des niveaux de stock...');
        const stockLevelsCollection = db.collection('stock_levels');
        await stockLevelsCollection.deleteMany({});
        const stockLevels = products.map(p => ({
            productId: p._id.toString(),
            shop: p.shop,
            quantity: p.code === 'TV001' ? 10 : 25,
            averageCost: p.referencePrice,
            stockValue: (p.code === 'TV001' ? 10 : 25) * p.referencePrice,
            avgDailySales: 0.5,
            lastUpdated: new Date()
        }));
        await stockLevelsCollection.insertMany(stockLevels);
        (0, common_1.stopLoader)(true);
        (0, common_1.setLoader)('Insertion des entrées de stock...');
        const stockEntriesCollection = db.collection('stock_entries');
        await stockEntriesCollection.deleteMany({});
        const stockEntries = products.map((p, index) => ({
            _id: new mongodb_1.ObjectId(),
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + index * 1000000),
            productId: p._id.toString(),
            shop: p.shop,
            quantityReceived: p.code === 'TV001' ? 12 : 30,
            unitPurchasePrice: p.referencePrice,
            supplierId: suppliers.find(s => s.shop === p.shop)?._id?.toString() || null,
            deliveryNoteNumber: `BL-2026-00${index + 1}`,
            remarks: 'Mock data entry',
            deleted: false,
            created_at: Date.now()
        }));
        await stockEntriesCollection.insertMany(stockEntries);
        (0, common_1.stopLoader)(true);
        (0, common_1.setLoader)('Insertion des ventes...');
        const salesCollection = db.collection('sales');
        await salesCollection.deleteMany({});
        const sales = products.map((p, index) => {
            const quantitySold = p.code === 'TV001' ? 2 : 5;
            const marginApplied = 0.20;
            const averageCostUnit = p.referencePrice;
            const unitSalePrice = Math.round(averageCostUnit * (1 + marginApplied));
            const totalRevenue = quantitySold * unitSalePrice;
            const totalCost = quantitySold * averageCostUnit;
            const grossProfit = totalRevenue - totalCost;
            return {
                _id: new mongodb_1.ObjectId(),
                date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + index * 1000000),
                productId: p._id.toString(),
                shop: p.shop,
                quantitySold,
                marginApplied,
                averageCostUnit,
                unitSalePrice,
                totalRevenue,
                totalCost,
                grossProfit,
                profitMarginPct: totalRevenue > 0 ? grossProfit / totalRevenue : 0,
                remainingStock: (p.code === 'TV001' ? 10 : 25) - quantitySold,
                client: 'Client Anonyme',
                paymentMethod: 'cash',
                operator: new mongodb_1.ObjectId().toString(),
                validated: false,
                deleted: false,
                created_at: Date.now()
            };
        });
        await salesCollection.insertMany(sales);
        (0, common_1.stopLoader)(true);
        (0, common_1.setLoader)('Insertion des mouvements...');
        const movementsCollection = db.collection('movements');
        await movementsCollection.deleteMany({});
        const movements = [];
        stockEntries.forEach(entry => {
            movements.push({
                _id: new mongodb_1.ObjectId(),
                date: entry.date,
                shop: entry.shop,
                productId: entry.productId,
                type: 'IN',
                quantity: entry.quantityReceived,
                averageCost: entry.unitPurchasePrice,
                totalValue: entry.quantityReceived * entry.unitPurchasePrice,
                stockBefore: 0,
                stockAfter: entry.quantityReceived,
                operator: entry.supplierId || new mongodb_1.ObjectId().toString(),
                sourceId: entry._id.toString(),
                sourceType: 'stock_entry',
                deleted: false,
                created_at: entry.created_at
            });
        });
        sales.forEach(sale => {
            const entry = stockEntries.find(e => e.productId === sale.productId);
            movements.push({
                _id: new mongodb_1.ObjectId(),
                date: sale.date,
                shop: sale.shop,
                productId: sale.productId,
                type: 'OUT',
                quantity: sale.quantitySold,
                averageCost: sale.averageCostUnit,
                totalValue: sale.totalRevenue,
                unitSalePrice: sale.unitSalePrice,
                totalRevenue: sale.totalRevenue,
                profit: sale.grossProfit,
                profitMarginPct: sale.profitMarginPct,
                stockBefore: entry.quantityReceived,
                stockAfter: entry.quantityReceived - sale.quantitySold,
                operator: sale.operator,
                sourceId: sale._id.toString(),
                sourceType: 'sale',
                deleted: false,
                created_at: sale.created_at
            });
        });
        await movementsCollection.insertMany(movements);
        (0, common_1.stopLoader)(true);
        console.log('✅ Données métier insérées avec succès.');
        process.exit(0);
    }
    catch (err) {
        console.error('❌ Erreur lors de l\'insertion des données :', err);
        process.exit(1);
    }
}
insertData();
//# sourceMappingURL=insert-data.js.map