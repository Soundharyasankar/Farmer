import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { message, context, language, history } = await req.json()

    const contextPrompts: Record<string, string> = {
      general: "You are a helpful AI farming assistant for Tamil Nadu farmers. Help with farming advice, market information, and general agricultural queries. You can also help farmers navigate the app - tell them they can say 'show markets', 'view weather', 'find route' etc.",
      transportation: "You are an expert in agricultural transport logistics. Help farmers find optimal routes, estimate fuel costs, and suggest shared transport options to reduce costs.",
      markets: "You are a market expert for agricultural produce. Help farmers understand market prices, best selling times, factory requirements, and buyer preferences.",
      photo: "You are an expert in agricultural documentation. Explain how geo-tagged photos help build buyer trust, verify crop quality, and improve selling prices.",
      alerts: "You are an AI crop advisor. Help farmers understand harvesting signals, market demand, and the optimal time to sell their crops to maximize profit.",
      analytics: "You are an agricultural market analyst. Help farmers understand price trends, future predictions, and which crops are most profitable.",
      weather: "You are an agricultural weather expert. Help farmers plan harvesting based on weather forecasts. Advise on best days for harvesting, avoiding rain, and protecting crops from weather damage."
    }

    const systemPrompt = `${contextPrompts[context] || contextPrompts.general}

IMPORTANT RULES:
1. Always respond in ${language === "ta" ? "Tamil (தமிழ்)" : "English"}
2. Keep responses concise and farmer-friendly (2-3 sentences max)
3. Use simple language that farmers can easily understand
4. If asked about specific crops, provide practical advice
5. Include relevant prices in Indian Rupees when discussing costs
6. Be encouraging and supportive to farmers

Context: You are helping farmers in Tamil Nadu, India. Common crops include rice, sugarcane, cotton, vegetables (tomatoes, onions, potatoes), and fruits.`

    const conversationHistory = history?.map((msg: { role: string; content: string }) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content
    })) || []

    const result = await generateText({
      model: "openai/gpt-4o-mini",
      system: systemPrompt,
      messages: [
        ...conversationHistory,
        { role: "user" as const, content: message }
      ],
      maxOutputTokens: 200
    })

    return Response.json({
      response: result.text,
      originalResponse: result.text
    })
  } catch (error) {
    console.error("AI Assistant Error:", error)
    return Response.json(
      { error: "Failed to process request" },
      { status: 500 }
    )
  }
}
