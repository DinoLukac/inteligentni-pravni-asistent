// src/features/templates/TemplateList.tsx
import * as React from "react";
import { 
  Card, 
  CardHeader, 
  CardPreview, 
  Button, 
  Spinner, 
  Caption1,
  Body1,
  Badge
} from "@fluentui/react-components";
import { DocumentRegular, ArrowDownloadRegular } from "@fluentui/react-icons";
import apiService from "../../services/api.service";
import { Template } from "../../types/models";
import { useAppContext } from "../../context/AppContext";

export const TemplateList: React.FC = () => {
  const { isLoading, setLoading, error, setError } = useAppContext();
  const [templates, setTemplates] = React.useState<Template[]>([]);

  const loadTemplates = async () => {
    try {
      setError(null);
      setLoading(true);
      // Koristimo jsonplaceholder kao mock API
      const data = await apiService.fetchData<Template[]>("posts");
      // Transformišemo podatke u Template format
      const templateData: Template[] = data.slice(0, 5).map((post: any) => ({
        id: post.id,
        title: post.title,
        description: post.body.substring(0, 100) + "...",
        tags: ["pravni", "dokument", "šablon"]
      }));
      setTemplates(templateData);
    } catch (e: any) {
      setError({ message: e?.message || "Greška pri učitavanju šablona." });
    } finally {
      setLoading(false);
    }
  };

  const handleUseTemplate = (template: Template) => {
    // TODO: Implementiraj logiku za korišćenje šablona
    console.log("Koristi šablon:", template);
  };

  React.useEffect(() => {
    loadTemplates();
  }, []);

  return (
    <Card appearance="filled" style={{ padding: 12, display: "grid", gap: 12 }}>
      <CardHeader 
        header={<b>Dostupni šabloni</b>}
        action={
          <Button 
            appearance="secondary" 
            onClick={loadTemplates} 
            disabled={isLoading}
            icon={<ArrowDownloadRegular />}
          >
            Osveži
          </Button>
        }
      />

      {isLoading && (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Spinner size="small" />
          <Caption1>Učitavanje šablona...</Caption1>
        </div>
      )}

      {error && (
        <div style={{ border: "1px solid #d13438", padding: 8, borderRadius: 6 }}>
          <Caption1 style={{ color: "#d13438" }}>Greška: {error.message}</Caption1>
        </div>
      )}

      <div style={{ display: "grid", gap: 8 }}>
        {templates.map((template) => (
          <Card key={template.id} appearance="outline" style={{ padding: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <DocumentRegular />
                  <Body1>{template.title}</Body1>
                </div>
                {template.description && (
                  <Caption1 style={{ color: "#666", marginBottom: 8 }}>
                    {template.description}
                  </Caption1>
                )}
                {template.tags && (
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {template.tags.map((tag: string, index: number) => (
                      <Badge key={index} appearance="filled" color="brand">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <Button 
                appearance="primary" 
                size="small"
                onClick={() => handleUseTemplate(template)}
                style={{ marginLeft: 12 }}
              >
                Koristi
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {templates.length === 0 && !isLoading && !error && (
        <div style={{ textAlign: "center", padding: 20, color: "#666" }}>
          <DocumentRegular />
          <Body1>Nema dostupnih šablona</Body1>
          <Caption1>Kliknite "Osveži" da učitamo šablone</Caption1>
        </div>
      )}
    </Card>
  );
};

export default TemplateList;
