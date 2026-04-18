import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import { useState } from "react";

export type AIProvider = "gemini" | "openai" | "ollama";

export interface Message {
  role: "user" | "assistant" | "model";
  content: string;
}

interface AIServiceConfig {
  provider: AIProvider;
  apiKey: string;
  baseUrl?: string;
  model?: string;
}

export function useAI() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (prompt: string, config: AIServiceConfig) => {
    if (!prompt.trim()) return;

    const { provider, apiKey, baseUrl, model } = config;
    
    // Normalize role for user
    const userMessage: Message = { role: provider === "gemini" ? "user" : "user", content: prompt };
    const newMessages: Message[] = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      let responseText = "";

      if (provider === "gemini") {
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
          model: model || "gemini-3-flash-preview",
          contents: newMessages.map(m => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }]
          })),
        });
        responseText = response.text || "No response.";
      } 
      else if (provider === "openai") {
        const openai = new OpenAI({ 
          apiKey, 
          dangerouslyAllowBrowser: true,
          baseURL: baseUrl || undefined 
        });

        // Map roles for OpenAI
        const chatMessages = newMessages.map(m => ({
          role: m.role === "model" ? "assistant" : m.role,
          content: m.content
        })) as any[];

        const completion = await openai.chat.completions.create({
          messages: chatMessages,
          model: model || "gpt-3.5-turbo",
        });

        responseText = completion.choices[0]?.message?.content || "No response.";
      } 
      else if (provider === "ollama") {
        const url = baseUrl || "http://localhost:11434/api/chat";
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: model || "llama3",
            messages: newMessages.map(m => ({
              role: m.role === "model" ? "assistant" : m.role,
              content: m.content
            })),
            stream: false
          })
        });

        if (!response.ok) throw new Error(`Ollama error: ${response.statusText}`);
        const data = await response.json();
        responseText = data.message?.content || data.response || "No response.";
      }

      setMessages(prev => [...prev, { role: provider === "gemini" ? "model" : "assistant", content: responseText }]);
    } catch (error: any) {
      console.error(`${provider} Error:`, error);
      let errorMessage = `Error: Could not connect to ${provider.toUpperCase()}.`;
      
      if (error?.message?.includes("API_KEY_INVALID") || error?.status === 401) {
        errorMessage = `❌ Invalid API Key: The provided ${provider.toUpperCase()} API key is incorrect.`;
      } else if (error?.message?.includes("quota") || error?.status === 429) {
        errorMessage = "⏳ Quota Exceeded: Too many requests. Please try again later.";
      } else if (provider === "ollama") {
        errorMessage = "🔌 Connection Error: Could not reach Ollama. Is it running locally with OLY_ORIGINS set?";
      }

      setMessages(prev => [...prev, { role: provider === "gemini" ? "model" : "assistant", content: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearMessages = () => setMessages([]);

  return { messages, sendMessage, isLoading, clearMessages };
}
