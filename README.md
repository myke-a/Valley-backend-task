# Valley linkedIn Outreach API Backend

An AI-powered backend that generates **personalized LinkedIn outreach sequences** based on a prospect’s LinkedIn
profile, company context, and configurable tone-of-voice.

## Overview

This backend service:

1. Accepts a **LinkedIn prospect URL**, **tone-of-voice config**, **company context**, and **sequence length**.
2. Retrieves the prospect’s LinkedIn profile data.
3. Converts tone-of-voice parameters into **natural language** for AI prompt engineering.
4. Calls the **OpenAI API** to generate a messaging sequence.
5. Stores:
    - The **Prospect** (with embedded TOV config)
    - The **AI generation metadata**
    - The **Message sequence**
6. Returns:
    - Generated messages
    - AI's thinking process
    - Confidence scores
    - Prospect analysis

---

## Database Schema Decisions and Why

I use three main tables:

### **Prospects**

- Stores LinkedIn profile details and raw profile JSONB.
- Embedded `tovConfig` JSONB instead of a separate `tov_configs` table.
- **Why Denormalized/embed `tov_configs`?**
    - **Access pattern**: Most reads start from `linkedinUrl` and always need TOV → avoids join.
    - **Performance**: Reduces query complexity and speeds up materialized view caching.
    - **Flexibility**: JSONB allows adding new TOV fields without migrations.

### **AI Generations**

- Stores:
    - Model name
    - Prompt
    - AI output JSONB
    - AI reasoning JSONB
    - Token usage & estimated cost
- Enables reproducibility and debugging of AI outputs.

### **Message Sequences**

- Stores the generated campaign:
    - Messages array (JSONB)
    - Company context
    - Sequence length
- Linked to both `prospects` and `ai_generations`.

---

## How I Approached Prompt Engineering

- **Numeric TOV → Natural Language**:
    - Example mappings:
        - `formality: 0.8` → `"formal"`
        - `warmth: 0.6` → `"warm and friendly"`
        - `directness: 0.7` → `"straight to the point"`
- **Explicit JSON Output**:
    - AI instructed to return only valid JSON:
      ```json
      {
        "messages": [...],
        "thinking": "...",
        "confidence_scores": [...],
        "prospect_analysis": "..."
      }
      ```
- **Prospect Context**:
    - LinkedIn profile and company context passed to AI to personalize output.
- **Reasoning Field**:
    - AI explains *why* it structured the messages this way for transparency.

---

## AI Integration Patterns and Error Handling

- **Pre-validation**:
    - Input validated with **Zod** before calling AI.
- **Post-validation**:
    - AI output validated against a strict Zod schema before saving.
- **Error handling**:
    - If LinkedIn scraping fails → return error immediately.
    - If AI output is invalid JSON → reject before storing.
    - If DB save fails → rollback transaction.
- **Token & cost tracking**:
    - Store AI token usage and estimated cost for every generation.

---

## API Design Choices and Data Validation

### **Endpoint**

`POST /api/generate-sequence`

**Request Body** (camelCase):

```json
{
  "prospectUrl": "https://linkedin.com/in/myke-a-in",
  "tovConfig": {
    "formality": 0.8,
    "warmth": 0.6,
    "directness": 0.7
  },
  "companyContext": "We help SaaS companies automate sales",
  "sequenceLength": 3
}
```

**Response Body**:

```json
{
  "messages": [
    {
      "step": 1,
      "subject": "Enhancing Your Development Process with AI",
      "body": "Dear Myke, I hope this message finds you well..."
    },
    {
      "step": 2,
      "subject": "Exploring AI Solutions for Software Development",
      "body": "Hello Myke, I wanted to reach out..."
    },
    {
      "step": 3,
      "subject": "Accelerating Product Delivery with AI Tools",
      "body": "Dear Myke, I hope you are doing well..."
    }
  ],
  "thinking": "The sequence builds rapport, aligns our offer with their expertise, and ends with a clear CTA.",
  "confidence_scores": [
    0.92,
    0.88,
    0.85
  ],
  "prospect_analysis": "Research Software Engineer with expertise in distributed systems and analytics."
}
```
## Things I will improve with time
- **Zod Validation Error Messages**: format zod error messages to be more client side friendly and actionable.
- **Error handling**: Improve error messages and handling for better handling on the client side.
- **Rate limiting**: Implement rate limiting to prevent abuse of the API.
- **Open AI Output validation**: Improve validation of AI output to ensure it meets expectations.
- **Improve Open AI prompts**: Improve prompt to give consistent result.

