import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Cat } from '../../cats/entities/cat.entity.js';
@Entity()
export class Breed {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: 'varchar', length: 100})
    name: string; 

    @OneToMany(() => Cat, (cat) => cat.breed )
    cats: Cat[];
}

