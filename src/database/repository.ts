import {AppDataSource} from '../data-source';
import {MessageSequence, AIGeneratedMessages, Prospect} from "./entities";

export const ProspectDb = AppDataSource.getRepository<Prospect>(Prospect);
export const MessageSequenceDb = AppDataSource.getRepository<MessageSequence>(MessageSequence);
export const AiGeneratedMessagesDb = AppDataSource.getRepository<AIGeneratedMessages>(AIGeneratedMessages);