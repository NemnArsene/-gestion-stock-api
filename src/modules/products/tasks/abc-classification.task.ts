import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ProductRepository } from '../repository/product.repository';
import { SaleRepository } from '../../sales/repository/sale.repository';

@Injectable()
export class ABCClassificationTask {
  private readonly logger = new Logger(ABCClassificationTask.name);

  constructor(
    private readonly productRepository: ProductRepository,
    private readonly saleRepository: SaleRepository,
  ) {}

  /**
   * Analyse ABC nocturne — §6.3 de l'audit.
   * Classifie les produits par importance stratégique basée sur le CA des 30 derniers jours.
   */
  @Cron(CronExpression.EVERY_DAY_AT_3AM)
  async handleABCClassification() {
    this.logger.log('Starting ABC Classification analysis...');
    
    try {
      const since = new Date();
      since.setDate(since.getDate() - 30);

      // 1. Récupérer le CA par produit sur les 30 derniers jours
      const salesStats = await this.saleRepository.getRevenuePerProduct(since);
      
      if (salesStats.length === 0) {
        this.logger.warn('No sales data found for ABC analysis');
        return;
      }

      // 2. Trier par CA décroissant
      const sortedSales = salesStats.sort((a, b) => b.revenue - a.revenue);
      const totalRevenue = sortedSales.reduce((sum, item) => sum + item.revenue, 0);

      let accumulatedRevenue = 0;
      const updates = sortedSales.map((item, index) => {
        accumulatedRevenue += item.revenue;
        const percentage = (accumulatedRevenue / totalRevenue) * 100;
        
        let classification: 'A' | 'B' | 'C' = 'C';
        if (percentage <= 80) classification = 'A';
        else if (percentage <= 95) classification = 'B';

        return {
          productId: item._id,
          abcClass: classification,
          revenueRank: index + 1
        };
      });

      // 3. Mettre à jour les produits (en batch si possible ou boucle)
      for (const update of updates) {
        await this.productRepository.update(
          { _id: update.productId },
          { abcClassification: update.abcClass } as any
        );
      }

      this.logger.log(`ABC Analysis complete. Processed ${updates.length} products.`);
    } catch (error) {
      this.logger.error('ABC Classification failed', error);
    }
  }
}
