import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    OneToMany,
    UpdateDateColumn,
    DeleteDateColumn, Index
} from "typeorm";

import {EntityHelper} from "../../utils";
import {config} from "../../config";
import {MessageSequence} from "./message-sequence.entity";

export interface ToneOfVoice {
    formality: number;
    warmth: number;
    directness: number;
}

@Entity({
    name: config.postgres.tables.prospects,
    orderBy: {
        createdAt: 'DESC'
    }
})
export class Prospect extends EntityHelper {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Index({unique: true}) // This ensure fast access time for lookups by profile URL
    @Column({type: "varchar", unique: true, nullable: false})
    linkedinProfileUrl!: string;

    @Column({type: "varchar", nullable: false})
    fullName!: string;

    @Column({type: "varchar", nullable: true})
    headline?: string;

    @Column({type: "varchar", nullable: true})
    location?: string;

    @Column({type: "jsonb", nullable: true})
    rawProfile?: Record<string, unknown>;


    @Column({type: "jsonb", nullable: false})
    tovConfig!: ToneOfVoice; // Tone of voice configuration.
    // why do I embed/denormalize my tov config??
    // primary access pattern is mainly through profile URL which makes tovConfig always available
    // and I don't have to do a join to get the tov config.
    // Helps with materialized views and caching as on postgres internal
    // jsonb make it flexible to accept new tov fields without migrations or changing entity structure/updating the codes.
    // for example, if I want to add a new field like "humorLevel" in the future,

    @OneToMany(() => MessageSequence, (sequence) => sequence.prospect)
    messageSequences!: MessageSequence[];

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date;

    @DeleteDateColumn()
    deletedAt!: Date
}
