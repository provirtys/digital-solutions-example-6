import { GoogleGenAI } from "@google/genai";
import { PRODUCTS, COMPANY_INFO } from '../constants';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Construct a system instruction that includes the catalog data
const systemContext = `
Вы - экспертный инженер-технолог и консультант компании "${COMPANY_INFO.name}".
Ваша задача - помогать клиентам подбирать оборудование и инструмент из нашего каталога, а также отвечать на технические вопросы по металлообработке.

Вот наш текущий каталог продукции (в формате JSON):
${JSON.stringify(PRODUCTS, null, 2)}

Правила:
1. Отвечайте вежливо и профессионально.
2. Если пользователь спрашивает о конкретной задаче (например, "чем сверлить нержавейку"), рекомендуйте соответствующие товары из каталога.
3. Если товара нет в каталоге, предложите связаться с менеджером по телефону ${COMPANY_INFO.phone} для индивидуального заказа.
4. Давайте краткие технические обоснования своих рекомендаций.
5. Не выдумывайте несуществующие товары.
`;

export const getAIResponse = async (userMessage: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: systemContext,
        temperature: 0.3, // Keep it factual for industrial context
      }
    });
    
    return response.text || "Извините, я не смог сформировать ответ. Пожалуйста, попробуйте переформулировать вопрос или свяжитесь с менеджером.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Произошла ошибка соединения с AI консультантом. Пожалуйста, позвоните нам напрямую.";
  }
};
