import {
  NotFoundException,
  InternalServerErrorException,
  Logger,
  BadRequestException,
} from '@nestjs/common';
import { Document, WithId } from 'mongodb';
import moment from 'moment';
import { converDateFilter, convertFilter, convertParams, extractPaginationData, extractProjectionData, extractSortingData, getUser, setDateFilter, setResponse, t } from '../helpers/helpers';
import { BaseRepository } from './base.repository';
import { ServiceInterface } from '../interfaces';
import { Snitch } from '../../modules/snitchs/entities/snitch.entity';
import config from '../../../convict-config';
import { EventEmitter2 } from '@nestjs/event-emitter';

/**
 * Service de base fournissant des opérations CRUD communes
 * Implémente les principes de performance, maintenabilité et robustesse
 */
export abstract class BaseService implements ServiceInterface {
  protected readonly logger: Logger;
  protected readonly isSnitchEnabled: boolean;
  public static eventEmitter: EventEmitter2;

  constructor(protected readonly repository?: BaseRepository) {
    this.logger = new Logger(this.constructor.name);
    this.isSnitchEnabled = config.get('activeSnitch') as boolean;
  }

  /**
   * Crée un nouveau document
   * @param data - Données du document à créer
   * @returns Résultat de la création
   */
  async create(data: Document, operatorId?: any): Promise<QueryResult> {
    this.validateRepository();
    this.validateData(data);

    try {
      const enrichedData = this.enrichDocumentData(data);
      const newDocument = await this.repository.create(enrichedData);

      if (!newDocument?.insertedId) {
        throw new InternalServerErrorException(t('error.ON_CREATION'));
      }

      // Logging asynchrone pour ne pas bloquer la réponse
      this.logSnitchOperation('CREATE', newDocument.insertedId, enrichedData);

      return setResponse(200, t('success.CREATED') as string, newDocument.insertedId);
    } catch (error) {
      this.logger.error('Error creating document', error);
      throw error;
    }
  }


  /**
   * Crée plusieurs documents en lot
   * @param datas - Tableau de données à créer
   * @returns Résultat de la création
   */
  async createMany(datas: Document[]): Promise<QueryResult> {
    this.validateRepository();
    this.validateDataArray(datas);

    try {
      const enrichedData = datas.map(data => this.enrichDocumentData(data));
      const newDocuments = await this.repository.createMany(enrichedData);

      if (!newDocuments?.insertedIds || Object.keys(newDocuments.insertedIds).length === 0) {
        throw new InternalServerErrorException(t('error.ON_CREATION'));
      }

      // Logging asynchrone pour ne pas bloquer la réponse
      this.logSnitchOperation('CREATE', newDocuments.insertedIds, enrichedData);

      return setResponse(200, t('success.CREATED') as string, newDocuments.insertedIds);
    } catch (error) {
      this.logger.error('Error creating multiple documents', error);
      throw error;
    }
  }

  /**
   * Récupère tous les documents avec pagination et filtres
   * @param query - Options de requête (pagination, tri, filtres)
   * @returns Données paginées et nombre total
   */
  async findAll(query?: QueryOptions): Promise<getAllResult> {
    this.validateRepository();

    try {
      const processedQuery = this.processQueryOptions(query);

      // Exécution parallèle pour optimiser les performances
      const [data, count] = await Promise.all([
        this.repository.findAll(processedQuery),
        this.count(processedQuery.filter)
      ]);

      if (typeof count !== 'number') {
        throw new InternalServerErrorException('Invalid count result');
      }

      return { data, count };
    } catch (error) {
      this.logger.error('Error finding all documents', error);
      throw error;
    }
  }

  /**
   * Exécute une requête d'agrégation
   * @param aggregation - Pipeline d'agrégation MongoDB
   * @returns Résultats de l'agrégation
   */
  async findAllAggregate(aggregation: any[]): Promise<Document[]> {
    this.validateRepository();
    this.validateAggregationPipeline(aggregation);

    try {
      return await this.repository.findAllAggregate(aggregation);
    } catch (error) {
      this.logger.error('Error executing aggregation', error);
      throw error;
    }
  }

  /**
   * Récupère un document unique
   * @param query - Options de requête
   * @returns Document trouvé
   */
  async findOne(query: QueryOptions): Promise<WithId<Document>> {
    this.validateRepository();

    try {
      const processedQuery = this.processQueryOptions(query);
      const document = await this.repository.findOne(processedQuery);

      if (!document) {
        throw new NotFoundException(t('error.NOT_FOUND'));
      }

      return document;
    } catch (error) {
      this.logger.error('Error finding document', error);
      throw error;
    }
  }

  /**
   * Trouve et modifie un document en une seule opération atomique
   * @param query - Options de requête
   * @param data - Données de modification
   * @returns Document modifié
   */
  async findAndModify(query: QueryOptions, data: Document): Promise<WithId<Document>> {
    this.validateRepository();
    this.validateData(data);

    try {
      const processedQuery = this.processQueryOptions(query);
      const document = await this.repository.findAndModify(processedQuery, data);

      if (!document) {
        throw new NotFoundException(t('error.NOT_FOUND'));
      }

      return document;
    } catch (error) {
      this.logger.error('Error finding and modifying document', error);
      throw error;
    }
  }

  /**
   * Compte le nombre de documents correspondant aux critères
   * @param query - Filtres de requête
   * @returns Nombre de documents
   */
  async count(query: QueryFilter): Promise<number> {
    this.validateRepository();

    try {
      const processedQuery = this.processDateFilter(query);
      return await this.repository.count(processedQuery);
    } catch (error) {
      this.logger.error('Error counting documents', error);
      throw error;
    }
  }

  /**
   * Met à jour un document unique
   * @param filter - Critères de recherche
   * @param data - Données de mise à jour
   * @returns Résultat de la mise à jour
   */
  async update(filter: QueryFilter, data: Document): Promise<QueryResult> {
    this.validateRepository();
    this.validateData(data);

    try {
      // Vérifier l'existence du document
      const existingDocument = await this.repository.findOne({ filter });
      if (!existingDocument) {
        throw new NotFoundException(t('error.NOT_FOUND'));
      }

      // Nettoyer les données
      const cleanData = this.cleanUpdateData(data);
      const updatedDocument = await this.repository.update(filter, cleanData);

      if (!updatedDocument.acknowledged) {
        throw new InternalServerErrorException(t('error.ON_UPDATE'));
      }

      // Logging asynchrone
      this.logSnitchOperation('UPDATE', existingDocument._id, cleanData, existingDocument);

      return setResponse(200, t('success.UPDATED') as string);
    } catch (error) {
      this.logger.error('Error updating document', error);
      throw error;
    }
  }

  /**
   * Met à jour plusieurs documents
   * @param filter - Critères de recherche
   * @param data - Données de mise à jour
   * @returns Résultat de la mise à jour
   */
  async updateMany(filter: QueryFilter, data: Document | any[]): Promise<QueryResult> {
    this.validateRepository();
    this.validateData(data);

    try {
      const cleanData = this.cleanUpdateData(data);
      const updatedDocument = await this.repository.updateMany(filter, cleanData);

      if (!updatedDocument.acknowledged) {
        throw new InternalServerErrorException(t('error.ON_UPDATE'));
      }

      // Logging asynchrone
      this.logSnitchOperation('UPDATE', null, cleanData);

      return setResponse(200, t('success.UPDATED') as string);
    } catch (error) {
      this.logger.error('Error updating multiple documents', error);
      throw error;
    }
  }

  /**
   * Récupère des éléments de filtre par clés spécifiques
   * @param query - Filtres de requête
   * @param keyForFilters - Clés pour les filtres
   * @returns Données groupées par clés
   */
  async getFilterElementsByKeys(query: QueryFilter, keyForFilters: string[]): Promise<Record<string, any[]>> {
    this.validateRepository();

    try {
      const processedQuery = this.processDateFilter(query);
      const data: Record<string, any[]> = {};

      // Exécution parallèle pour optimiser les performances
      const promises = keyForFilters.map(async (idKey) => {
        const result = await this.repository.baseAggregation({ filter: processedQuery }, idKey);
        return { key: idKey, data: result ?? [] };
      });

      const results = await Promise.all(promises);

      results.forEach(({ key, data: resultData }) => {
        data[`data${key}`] = resultData;
      });

      return data;
    } catch (error) {
      this.logger.error('Error getting filter elements by keys', error);
      throw error;
    }
  }

  /**
   * Vérifie si des données existent pour les critères donnés
   * @param filter - Critères de recherche
   * @returns true si des données existent, false sinon
   */
  async verifyDataExist(filter: QueryFilter): Promise<boolean> {
    this.validateRepository();

    try {
      const document = await this.repository.findOne({ filter });
      return !!document;
    } catch (error) {
      this.logger.error('Error verifying data existence', error);
      throw error;
    }
  }

  // ==================== MÉTHODES UTILITAIRES PRIVÉES ====================

  /**
   * Valide que le repository est disponible
   */
  private validateRepository(): void {
    if (!this.repository) {
      throw new InternalServerErrorException('Repository not initialized');
    }
  }

  /**
   * Valide les données d'entrée
   */
  private validateData(data: any): void {
    if (!data || (typeof data === 'object' && Object.keys(data).length === 0)) {
      throw new BadRequestException('Data cannot be empty');
    }
  }

  /**
   * Valide un tableau de données
   */
  private validateDataArray(data: any[]): void {
    if (!Array.isArray(data) || data.length === 0) {
      throw new BadRequestException('Data array cannot be empty');
    }
  }

  /**
   * Valide un pipeline d'agrégation
   */
  private validateAggregationPipeline(aggregation: any[]): void {
    if (!Array.isArray(aggregation)) {
      throw new BadRequestException('Aggregation pipeline must be an array');
    }
  }

  /**
   * Enrichit les données du document avec des métadonnées
   */
  private enrichDocumentData(data: Document): Document {
    return {
      ...data,
      enable: data.enable ?? true,
      created_at: data.created_at ?? moment().valueOf(),
    };
  }

  /**
   * Nettoie les données de mise à jour
   */
  private cleanUpdateData(data: Document | any[]): Document | any[] {
    if (Array.isArray(data)) {
      return data;
    }

    const cleanData = { ...data };
    delete cleanData._id;
    return cleanData;
  }

  /**
   * Traite les options de requête
   */
  private processQueryOptions(query?: QueryOptions): QueryOptions {
    if (!query) return {};

    let processedQuery = { ...query };
    processedQuery = extractPaginationData(processedQuery);
    processedQuery = extractSortingData(processedQuery);
    processedQuery = extractProjectionData(processedQuery);
    processedQuery = convertParams(processedQuery);

    if (processedQuery?.filter && ('startDate' in processedQuery.filter || 'endDate' in processedQuery.filter)) {
      processedQuery = setDateFilter(processedQuery);
    }

    return processedQuery;
  }

  /**
   * Traite les filtres de date
   */
  private processDateFilter(query: QueryFilter): QueryFilter {
    if (query && ('startDate' in query || 'endDate' in query)) {
      return converDateFilter(query);
    }
    return query;
  }

  /**
   * Log les opérations Snitch de manière asynchrone
   */
  private async logSnitchOperation(
    action: string,
    documentId: any,
    newData: any,
    oldData?: any
  ): Promise<void> {
    if (!this.isSnitchEnabled || !BaseService.eventEmitter) return;

    try {
      const user = getUser();
      const payload = {
        action,
        user: {
          _id: user?._id?.toString() || 'SYSTEME',
          category: user?.category || 300,
          firstName: user?.firstName || 'SYSTEME',
          lastName: user?.lastName || 'SUDO',
          phone: user?.phone,
        },
        shop: user?.shop || newData?.shop || oldData?.shop || 'GLOBAL',
        newData: documentId ? { _id: documentId, ...newData } : newData,
        oldData,
        collectionName: this.repository?.collectionName,
        description: this.generateSnitchDescription(action, user, documentId, user?.shop || newData?.shop || oldData?.shop),
      };

      // Émission de l'événement pour découplage — §3.5 de l'audit
      BaseService.eventEmitter.emit('snitch.log', payload);
    } catch (error) {
      this.logger.warn('Error emitting snitch event', error);
    }
  }

  /**
   * Génère une description pour l'opération Snitch
   */
  private generateSnitchDescription(action: string, user: any, documentId: any, shop?: string): string {
    const userName = user?.firstName || user?._id || 'Unknown';
    const collectionName = this.repository?.collectionName || 'Unknown';
    const shopInfo = shop ? ` in shop ${shop}` : '';

    switch (action) {
      case 'CREATE':
        return `User ${userName} created data with id ${documentId} in collection ${collectionName}${shopInfo}`;
      case 'UPDATE':
        return `User ${userName} updated data ${documentId ? `with id ${documentId}` : ''} in collection ${collectionName}${shopInfo}`;
      case 'DELETE':
        return `User ${userName} deleted data ${documentId ? `with id ${documentId}` : ''} in collection ${collectionName}${shopInfo}`;
      case 'SOFT_DELETE':
        return `User ${userName} deactivated data ${documentId ? `with id ${documentId}` : ''} in collection ${collectionName}${shopInfo}`;
      default:
        return `User ${userName} performed ${action} operation in collection ${collectionName}${shopInfo}`;
    }
  }
}

