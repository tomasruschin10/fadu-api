import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { OfferCategory } from '../../../models/offerCategory.entity';
import { SharedService } from 'src/modules/shared/shared.service';
import { ImageRepository } from './imageRepository.service';
import { Offer } from 'src/models/offer.entity';
@Injectable()
export class OfferCategoryRepository {
    constructor(
        @Inject('OFFER_CATEGORY_REPOSITORY')
        private offerCategorysRepository: Repository<OfferCategory>,
        private sharedService: SharedService,
        private imageRepository: ImageRepository
    ) { }

    // Normaliza imágenes según la nueva lógica
    private readonly normalizeImages = async <T extends Record<string, any>>(itemOrItems: T | T[]): Promise<T | T[]> => {
        // Convertir a array si es un solo objeto
        const items = Array.isArray(itemOrItems) ? itemOrItems : [itemOrItems];

        const normalizedItems = await Promise.all(items.map(async (item) => {
            if (Array.isArray(item.images)) {
                if (item.images.length > 1) {
                    return item; // Si tiene varias imágenes, lo dejamos igual
                } else if (item.images.length === 1) {
                    return { ...item, image: item.images[0], images: undefined }; // Si tiene una imagen, cambiamos 'images' a 'image'
                }
            }

            // Si no tiene imágenes pero tiene un image_id, buscar una imagen en la BD
            if ((!item.images || item.images.length === 0) && item.image_id) {
                const fallbackImage = await this.imageRepository.getById(item.image_id);
                return { ...item, image: fallbackImage || null };
            }

            return item;
        }));

        // Si el input original era un solo objeto, devolver un solo objeto
        return Array.isArray(itemOrItems) ? normalizedItems : normalizedItems[0];
    };


    async create(request): Promise<any> {
        //save offerCategory
        const offerCategory = await this.offerCategorysRepository.create(request)
        await this.offerCategorysRepository.save(offerCategory)

        //return
        //Hacer una id en el getAll del repositorio de OfferCategories
        return offerCategory
    }

    async getAll(
      career_id: number,
      search: string
    ): Promise<OfferCategory[] | string> {
      // Inicializar el constructor de consultas
      const queryBuilder = this.offerCategorysRepository
        .createQueryBuilder("o")
        .leftJoinAndSelect("o.offers", "oo")
        .leftJoinAndSelect("oo.images", "ooi")
        .leftJoinAndSelect("oo.partner", "oop");
    
      // Excluir categorías específicas
      queryBuilder.where("o.id NOT IN (:...excludedIds)", {
        excludedIds: [1, 2],
      });
    
      // Filtrar por career_id si se proporciona
      if (career_id) {
        queryBuilder.andWhere("(oo.career_id = :career_id OR oo.career_id IS NULL)", { career_id });
      }

    
      // Filtrar por término de búsqueda si se proporciona
      if (search) {
        const searchQuery = search.trim();
        if (searchQuery.length > 0) {
          queryBuilder.andWhere(
            "(oo.title LIKE :search OR oo.description LIKE :search)",
            { search: `%${searchQuery}%` }
          );
        }
      }
    
      // Agregar un filtro para incluir solo categorías con ofertas aprobadas
      queryBuilder.andWhere("oo.approved = :approved", { approved: true });
    
      const queryResult = await queryBuilder.orderBy("o.id", "DESC").getMany();


      // Normalizar las imágenes dentro de cada oferta
      for (const category of queryResult) {
        if (category.offers && category.offers.length > 0) {
          category.offers = await this.normalizeImages(category.offers) as Offer[];
        }
      }
    
      return queryResult;
    }
    

/*     async getAll(role_id, career_id, search): Promise<OfferCategory[] | string> {
        let where ='o.id != 1 AND o.id != 2'
        let query

        if(career_id) where+=` AND oo.career_id = ${career_id}`
        if(search) where+=` AND (oo.title LIKE '%${search}%' OR oo.description LIKE '%${search}%')`

        if (role_id == 1) {
            query = await this.offerCategorysRepository.createQueryBuilder('o')
                .getMany()
        } else {
            query = await this.offerCategorysRepository.createQueryBuilder('o')
                .leftJoinAndSelect('o.offers', 'oo')
                .leftJoinAndSelect('oo.image', 'ooi')
                .leftJoinAndSelect('oo.partner', 'oop')
                .where(where)
                .orderBy('o.id', 'DESC')
                .getMany()
        }

        return query;
    } */


    async getById(id): Promise<OfferCategory | string> {
        const offerCategory = await this.offerCategorysRepository.createQueryBuilder('o')
            .leftJoinAndSelect('o.offers', 'oo')
            .where(`o.id = ${id}`)
            .getOne()
        if (!offerCategory) {
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);
        }
        return offerCategory;
    }


    async update(id: number, request): Promise<any> {
        let offerCategory = await this.offerCategorysRepository.findOne(id);
        if (!offerCategory)
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);

        offerCategory = await this.sharedService.updateObject(offerCategory, request)

        await this.offerCategorysRepository.save(offerCategory);

        return offerCategory;
    }

    async delete(id): Promise<any> {
        const offerCategory = await this.offerCategorysRepository.findOne(id);
        if (!offerCategory)
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);
        await this.offerCategorysRepository.delete(offerCategory.id);

        return offerCategory;

    }

}
