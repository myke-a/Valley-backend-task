import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
    UpdateDateColumn, DeleteDateColumn, Index
} from "typeorm";
import {Prospect} from "./prospect.entity";
import {AIGeneratedMessages} from "./ai-generation.entity";
import {config} from "../../config";
import {EntityHelper} from "../../utils";

@Entity({
    name: config.postgres.tables.messageSequences,
    orderBy: {
        createdAt: 'DESC'
    }
})
export class MessageSequence extends EntityHelper {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({type: "varchar", nullable: false})
    prospectId!: string;

    @ManyToOne(() => Prospect, (prospect) => prospect.messageSequences, {onDelete: "CASCADE"})
    @JoinColumn({name: "prospectId"})
    prospect!: Prospect;

    @Column({type: "varchar", nullable: false})
    aiGenerationId?: string;

    @ManyToOne(() => AIGeneratedMessages, (gen) => gen.messageSequences, {nullable: true, onDelete: "SET NULL"})
    @JoinColumn({name: "aiGenerationId"})
    aiGeneration?: AIGeneratedMessages;

    // why do I save this on here...
    // The same prospect might have different campaigns for different companies or sales angles.
    // This allows us to keep track of the context for each sequence.
    @Column({type: "varchar", nullable: false})
    companyContext!: string;

    @Column({type: "jsonb"})
    sequence!: Array<{ step: number; text: string }>;

    @Column({type: "integer"})
    sequenceLength!: number;

    @CreateDateColumn()
    createdAt?: Date;

    @UpdateDateColumn()
    updatedAt?: Date;

    @DeleteDateColumn()
    deletedAt?: Date;
}
