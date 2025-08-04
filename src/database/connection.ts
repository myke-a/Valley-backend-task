import { AppDataSource } from '../data-source';

export const connectDB = async () => {
    try {
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
        }
        console.log('📦 Database connected successfully!');
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

