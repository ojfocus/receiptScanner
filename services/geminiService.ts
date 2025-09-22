import { GoogleGenAI, Type } from "@google/genai";
import type { Category } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-2.5-flash';

const prompt = `
Analyze the provided grocery receipt image. The currency is British Pounds (£).
Identify the store or supermarket name (e.g., Tesco, Sainsbury's, etc.).
Identify a unique transaction number, receipt ID, or serial number.
Identify each item, its price, and categorize it into common grocery categories (e.g., Produce, Dairy & Eggs, Meat & Seafood, Bakery, Pantry, Frozen Foods, Beverages, Snacks, Household).
Also, identify the date of the receipt and provide it in YYYY-MM-DD format.

Calculate the total spending for each category and the grand total for the receipt.

Provide the output in a structured JSON format according to the provided schema. Ensure all prices are numerical values. If a price is not found for an item, set it to 0.
`;

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        storeName: {
            type: Type.STRING,
            description: "The name of the store or supermarket."
        },
        transactionId: {
            type: Type.STRING,
            description: "A unique transaction or receipt number from the receipt."
        },
        receiptDate: {
            type: Type.STRING,
            description: "The date of the receipt in YYYY-MM-DD format."
        },
        grandTotal: {
            type: Type.NUMBER,
            description: "The final total amount of the receipt in British Pounds (£)."
        },
        categories: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    categoryName: {
                        type: Type.STRING,
                        description: "The name of the grocery category (e.g., 'Produce', 'Dairy & Eggs')."
                    },
                    items: {
                        type: Type.ARRAY,
                        description: "A list of items within this category.",
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                name: {
                                    type: Type.STRING,
                                    description: "The name of the grocery item."
                                },
                                price: {
                                    type: Type.NUMBER,
                                    description: "The price of the item. Should be a number."
                                }
                            },
                            required: ["name", "price"]
                        }
                    },
                    total: {
                        type: Type.NUMBER,
                        description: "The sum of prices for all items in this category."
                    }
                },
                required: ["categoryName", "items", "total"]
            }
        }
    },
    required: ["storeName", "transactionId", "receiptDate", "grandTotal", "categories"]
};

interface GeminiResponse {
    storeName: string;
    transactionId: string;
    receiptDate: string;
    grandTotal: number;
    categories: Category[];
}

export const analyzeReceipt = async (base64Image: string, mimeType: string): Promise<{ date: string; total: number; categories: Category[]; storeName: string; transactionId: string; }> => {
    try {
        const imagePart = {
            inlineData: {
                data: base64Image,
                mimeType: mimeType,
            },
        };

        const textPart = {
            text: prompt,
        };

        const response = await ai.models.generateContent({
            model: model,
            contents: { parts: [imagePart, textPart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const data: GeminiResponse = JSON.parse(jsonText);

        // Basic validation of the parsed data structure
        if (!data.receiptDate || !data.categories || typeof data.grandTotal !== 'number' || !data.storeName || !data.transactionId) {
            throw new Error("Invalid response format from API. Missing required fields.");
        }
        
        const validatedCategories: Category[] = data.categories.filter(category => 
            typeof category.categoryName === 'string' &&
            typeof category.total === 'number' &&
            Array.isArray(category.items) &&
            category.items.every((item: any) => typeof item.name === 'string' && typeof item.price === 'number')
        );

        if (validatedCategories.length !== data.categories.length) {
             console.warn("Some categories in the response had an invalid structure and were filtered out.");
        }

        return {
            date: data.receiptDate,
            total: data.grandTotal,
            categories: validatedCategories,
            storeName: data.storeName,
            transactionId: data.transactionId,
        };

    } catch (error) {
        console.error("Error analyzing receipt with Gemini API:", error);
        throw new Error("Failed to process the receipt with AI. Please check the console for more details.");
    }
};
