// src/services/openai.service.ts
// Minimalan klijent za OpenAI "simplify text" slučaj.
// Ključ se može čitati iz process.env (Vite/CRA build-time) ili preko utils/env.ts.

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

const DEFAULT_OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";
// Model zamenite po potrebi (npr. "gpt-4o-mini"). Ideja je da ovo bude lako promenljivo.
const DEFAULT_MODEL = "gpt-4o-mini";

export class OpenAIService {
  private apiKey: string;
  private apiUrl: string;
  private model: string;

  constructor(opts?: { apiKey?: string; apiUrl?: string; model?: string }) {
    // Preferira se čitanje iz process.env u build-time-u (npr. import.meta.env.VITE_OPENAI_API_KEY)
    this.apiKey =
      opts?.apiKey ||
      (typeof process !== "undefined" &&
      process?.env?.OPENAI_API_KEY
        ? (process.env.OPENAI_API_KEY as string)
        : "YOUR_OPENAI_API_KEY");
    this.apiUrl = opts?.apiUrl || DEFAULT_OPENAI_API_URL;
    this.model = opts?.model || DEFAULT_MODEL;
  }

  /**
   * Vraća pojednostavljenu verziju prosleđenog teksta (sa jasnim stilom).
   */
  async getSimplifiedText(text: string): Promise<string> {
    if (!text || !text.trim()) return "";

    const messages: ChatMessage[] = [
      {
        role: "system",
        content:
          "You are a writing assistant that simplifies text while preserving meaning and key facts. Use clear, concise language.",
      },
      { role: "user", content: `Simplify this text:\n\n${text}` },
    ];

    try {
      const res = await fetch(this.apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          temperature: 0.2,
        }),
      });

      if (!res.ok) {
        const errTxt = await res.text().catch(() => "");
        throw new Error(
          `OpenAI request failed (${res.status}): ${errTxt || res.statusText}`
        );
      }

      const data = await res.json();
      const content =
        data?.choices?.[0]?.message?.content ??
        data?.choices?.[0]?.text ??
        "";
      return content.trim();
    } catch (error: any) {
      // Minimalno ali korisno error-handling: bubble up sa jasnom porukom.
      throw new Error(
        `Greška pri komunikaciji sa OpenAI: ${error?.message || String(error)}`
      );
    }
  }
}

export default new OpenAIService();