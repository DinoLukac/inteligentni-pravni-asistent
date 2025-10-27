// src/features/ai-suggester/AiSuggester.tsx
import * as React from "react";
import { Button, Spinner, Textarea, Caption1, Card, CardHeader } from "@fluentui/react-components";
import OfficeService from "../../services/office.service";
import openAI from "../../services/openai.service";
import { useAppContext } from "../../context/AppContext";

export const AiSuggester: React.FC = () => {
  const { isLoading, setLoading, error, setError, lastAiResult, setLastAiResult } = useAppContext();
  const [input, setInput] = React.useState<string>("");         // prikaz selektovanog teksta
  const [output, setOutput] = React.useState<string>("");        // AI rezultat

  const handleGetSelection = async () => {
    try {
      setError(null);
      setLoading(true);
      const selected = await OfficeService.getSelectedText();
      setInput(selected);
    } catch (e: any) {
      setError({ message: e?.message || "Neuspješno čitanje selekcije." });
    } finally {
      setLoading(false);
    }
  };

  const handleSimplify = async () => {
    if (!input?.trim()) {
      setError({ message: "Nema teksta za pojednostavljivanje." });
      return;
    }
    try {
      setError(null);
      setLoading(true);
      const simplified = await openAI.getSimplifiedText(input);
      setOutput(simplified);
      setLastAiResult(simplified);
    } catch (e: any) {
      setError({ message: e?.message || "Greška pri pozivu OpenAI." });
    } finally {
      setLoading(false);
    }
  };

  const handleInsert = async () => {
    try {
      setError(null);
      setLoading(true);
      const toInsert = output?.trim() || lastAiResult?.trim() || "";
      if (!toInsert) {
        setError({ message: "Nema rezultata za upis u dokument." });
        return;
      }
      await OfficeService.insertTextWithStyle(toInsert);
    } catch (e: any) {
      setError({ message: e?.message || "Neuspješan upis u dokument." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card appearance="filled" style={{ gap: 12, padding: 12, display: "grid" }}>
      <CardHeader header={<b>AI Suggester — Pojednostavi selektovani tekst</b>} />
      <div style={{ display: "flex", gap: 8 }}>
        <Button appearance="primary" onClick={handleGetSelection} disabled={isLoading}>
          Preuzmi selekciju iz Word-a
        </Button>
        <Button onClick={handleSimplify} disabled={isLoading}>
          Pojednostavi tekst
        </Button>
        <Button onClick={handleInsert} disabled={isLoading}>
          Ubaci rezultat u dokument
        </Button>
      </div>

      {isLoading && (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Spinner size="small" />
          <Caption1>Obrada u toku...</Caption1>
        </div>
      )}

      {error && (
        <div style={{ border: "1px solid #d13438", padding: 8, borderRadius: 6 }}>
          <Caption1 style={{ color: "#d13438" }}>Greška: {error.message}</Caption1>
        </div>
      )}

      <div style={{ display: "grid", gap: 8 }}>
        <label>Ulaz (selekcija):</label>
        <Textarea value={input} onChange={(_, d) => setInput(d.value)} resize="vertical" />
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <label>AI izlaz (pojednostavljeno):</label>
        <Textarea value={output} onChange={(_, d) => setOutput(d.value)} resize="vertical" />
      </div>
    </Card>
  );
};

export default AiSuggester;