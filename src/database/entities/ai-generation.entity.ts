import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    OneToMany,
    UpdateDateColumn,
    DeleteDateColumn
} from "typeorm";

import {MessageSequence} from "./message-sequence.entity";
import {config} from "../../config";
import {EntityHelper} from "../../utils";

export enum MODEL_NAMES {
    "GPT_40_MINI" = 'gpt-4o-mini',
}

@Entity({
    name: config.postgres.tables.generatedMessages,
    orderBy: {
        createdAt: "DESC"
    }
})
export class AIGeneratedMessages extends EntityHelper {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({type: "varchar", nullable: false})
    modelName!: string;

    @Column({type: "varchar", nullable: false})
    prompt!: string;

    @Column({type: "jsonb", nullable: false})
    output!: Record<string, unknown>;

    @Column({type: "jsonb", nullable: true})
    reasoning?: Record<string, unknown>;

    @Column({type: "integer", nullable: true})
    tokensUsed?: number;

    @Column({type: "numeric", precision: 10, scale: 4, nullable: true})
    costUsd?: number;

    @OneToMany(() => MessageSequence, (sequence) => sequence.aiGeneration)
    messageSequences!: MessageSequence[];

    @CreateDateColumn()
    createdAt?: Date;

    @UpdateDateColumn()
    updatedAt?: Date;

    @DeleteDateColumn()
    deletedAt?: Date;
}
