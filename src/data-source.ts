import 'reflect-metadata';
import {DataSource, DataSourceOptions} from 'typeorm';
import {config} from './config';
// import {Prospect, MessageSequence, AIGeneratedMessages} from './database';

import {Prospect} from './database/entities/prospect.entity';
import {MessageSequence} from './database/entities/message-sequence.entity';
import {AIGeneratedMessages} from './database/entities/ai-generation.entity';
console.log(Prospect, MessageSequence, AIGeneratedMessages);

const isProd = config.environment === 'production';

export const AppDataSource = new DataSource({
    type: 'postgres',
    url: config.postgres.credentials.uri,
    synchronize: true, // I won't use this in production at all. But I gotta move fast
    dropSchema: false,
    keepConnectionAlive: true,
    logging: isProd,
    entities: [Prospect, MessageSequence, AIGeneratedMessages],
    migrations: [isProd ? 'dist/database/migrations/*.js' : 'src/database/migrations/*.ts'],
    cli: {
        entitiesDir: 'src/database/entities',
        migrationsDir: 'src/database/migrations',
        subscribersDir: 'subscriber'
    }
} as DataSourceOptions);