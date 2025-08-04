import axios from "axios";

export class LinkedInApiService {
    private username = "awoniranopeyemi@gmail.com"; // fixed username
    private apiKey: string;
    private apiEndPoint = "http://api.scraping-bot.io/scrape/data-scraper";
    private readonly auth: string;

    constructor(apiKey: string) {
        if (!apiKey) throw new Error("SCRAPINGBOT_API_KEY is required");
        this.apiKey = apiKey;
        this.auth = "Basic " + Buffer.from(`${this.username}:${this.apiKey}`).toString("base64");
    }

    private sleep(ms: number) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async getProfile(linkedInUrl: string) {
        const createJob = await axios.post(
            this.apiEndPoint,
            {
                scraper: "linkedinProfile", // For personal profiles
                url: linkedInUrl
            },
            {
                headers: {
                    Accept: "application/json",
                    Authorization: this.auth
                }
            }
        );

        const responseId = createJob.data.responseId;

        let finalData: any;
        const timeout = Date.now() + 120000; // 2 min timeout

        //  Poll every 5 seconds until done or timeout
        do {
            await this.sleep(5000);

            const responseUrl =
                `http://api.scraping-bot.io/scrape/data-scraper-response?scraper=linkedinProfile&responseId=${responseId}`;

            console.log("🔄 Polling response URL:", responseUrl);

            const pollResponse = await axios.get(responseUrl, {
                headers: {
                    Accept: "application/json",
                    Authorization: this.auth
                }
            });

            finalData = pollResponse.data;


            if (finalData.status === "done") {
                console.log("LinkedIn profile scraped successfully");
                break;
            }
        } while ((finalData == null || finalData.status === "pending") && Date.now() < timeout);

        if (!finalData) {
            console.warn("ScrapingBot did not return any data.");
            return null
        }

        return {
            fullName: finalData[0].name || "",
            headline: finalData[0].position || "",
            location: finalData[0].location || "",
            rawProfile: finalData[0]
        };
    }
}
