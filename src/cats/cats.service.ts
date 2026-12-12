import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto.js';
import { UpdateCatDto } from './dto/update-cat.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cat } from './entities/cat.entity.js';
import { Breed } from '../breeds/entities/breed.entity.js';

@Injectable()
export class CatsService {
  constructor(
    @InjectRepository(Cat)
    private readonly catsRepository: Repository<Cat>,

    @InjectRepository(Breed)
    private readonly breedsRepository: Repository<Breed>,
  ) { }

  async create(createCatDto: CreateCatDto) {
    const breed = await this.breedsRepository.findOneBy({ name: createCatDto.breed });

    if (!breed) {
      throw new BadRequestException('Breed not found');
    }

    return await this.catsRepository.save({
      ...createCatDto,
      breed,
    });
  }

  async findAll() {
    return await this.catsRepository.find();
  }

  async findOne(id: number) {
    return await this.catsRepository.findOneBy({ id });
  }

  async update(id: number, updateCatDto: UpdateCatDto) {
    // return await this.catsRepository.update(id, updateCatDto);
    return ;
  } 

  async remove(id: number) {
    return await this.catsRepository.softDelete({ id });// se le pasa el Id
    // return await this.catsRepository.softRemove({ id });// se le pasa la instancia
  }
}
