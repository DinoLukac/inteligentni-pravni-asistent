// src/services/office.service.ts
// Apstrakcija nad Office.js da ostatak app-a ne zavisi od konkretnih API poziva.
// Target: Word (web + desktop). Koristimo Word.run i load/sync pattern.

// Deklariši globalne tipove za Office.js
declare global {
  interface Window {
    Office: any;
    Word: any;
  }
}

export class OfficeService {
  /**
   * Provjerava da li je Office i Word API spreman.
   */
  static isReady(): boolean {
    // Office je globalno dostupan u Add-in kontekstu kad je taskpane mountovan.
    // Ovaj check štiti pozive u ranoj fazi.
    return typeof window !== "undefined" && 
           typeof window.Office !== "undefined" && 
           !!window.Office.context;
  }

  /**
   * Vraća selektovani tekst iz Word dokumenta.
   * Ako nema selekcije, vraća prazan string.
   */
  static async getSelectedText(): Promise<string> {
    if (!this.isReady()) throw new Error("Office nije spreman.");

    return window.Word.run(async (context: any) => {
      const selection = context.document.getSelection();
      selection.load("text"); // "text" property se mora učitati
      await context.sync();

      // Ako nema selekcije, text može biti "".
      return selection.text || "";
    });
  }

  /**
   * Ubacuje predati tekst na mjesto trenutne selekcije.
   * Ako nema selekcije, ubacuje se na trenutnu caret poziciju.
   */
  static async insertText(text: string): Promise<void> {
    if (!this.isReady()) throw new Error("Office nije spreman.");
    if (!text || !text.trim()) return;

    return window.Word.run(async (context: any) => {
      const selection = context.document.getSelection();
      // "Replace" zamjenjuje selekciju; "Start/End" dodaju prije/poslije
      selection.insertText(text, window.Word.InsertLocation.replace);
      await context.sync();
    });
  }

  /**
   * Zamjenjuje selekciju novim tekstom i primjenjuje basic formatting.
   */
  static async insertTextWithStyle(text: string): Promise<void> {
    if (!this.isReady()) throw new Error("Office nije spreman.");
    if (!text || !text.trim()) return;

    return window.Word.run(async (context: any) => {
      const selection = context.document.getSelection();
      const range = selection.insertText(text, window.Word.InsertLocation.replace);
      range.font.name = "Segoe UI";
      range.font.size = 11;
      await context.sync();
    });
  }
}

export default OfficeService;
