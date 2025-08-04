import {z} from "zod";

export const generateSequenceSchema = z.object({
    prospectUrl: z
        .string()
        .url("prospectUrl must be a valid URL")
        .min(1, "prospectUrl is required"),

    tovConfig: z.object({
        formality: z.number().min(0).max(1, "formality must be between 0 and 1"),
        warmth: z.number().min(0).max(1, "warmth must be between 0 and 1"),
        directness: z.number().min(0).max(1, "directness must be between 0 and 1"),
    }),

    companyContext: z
        .string()
        .min(1, "companyContext is required")
        .max(500, "companyContext must be less than 500 characters"),

    sequenceLength: z
        .number()
        .min(1, "sequenceLength must be at least 1")
        .max(10, "sequenceLength must be less than or equal to 10"),
});

export type GenerateSequenceInput = z.infer<typeof generateSequenceSchema>;
