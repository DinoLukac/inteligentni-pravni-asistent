import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { AppProvider } from "../context/AppContext";
import AiSuggester from "../features/ai-suggester/AiSuggester";
import TemplateList from "../features/templates/TemplateList";
import AuthButton from "../features/auth/AuthButton";

const App: React.FC = () => {
  return (
    <FluentProvider theme={webLightTheme}>
      <AppProvider>
        <div style={{ padding: 12, display: "grid", gap: 16 }}>
          <AuthButton />
          <AiSuggester />
          <TemplateList />
        </div>
      </AppProvider>
    </FluentProvider>
  );
};

export default App;
