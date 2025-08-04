export const config = {
    jwtPrivateKey: <string>process.env.JWT_ENCRYPTION_KEY,

    postgres: {
        credentials: {
            uri: <string>process.env.PG_URI,
        },

        tables: {
            prospects: 'valley_prospects',
            messageSequences: 'valley_prospect_message_sequences',
            generatedMessages: 'valley_generated_message'
        }
    },

    port: process.env.PORT as unknown as number,

    environment: process.env.NODE_ENV || 'development',
    linkedIn: {
        apiKey: <string>process.env.BOT_LINKEDIN_API_KEY,
    },

    openApi: {
        apiKey: <string>process.env.OPENAI_API_KEY,
    },

    timeZone: <string>process.env.TIME_ZONE || 'UTC',
};