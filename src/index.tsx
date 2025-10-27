import React from "react";
import { createRoot } from "react-dom/client";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { AppProvider } from "./context/AppContext";
import App from "./taskpane/App";

// Deklariši Office kao globalnu varijablu
declare global {
  interface Window {
    Office: any;
  }
}

// Čekaj da Office.js bude spreman
if (typeof window !== "undefined" && window.Office) {
  window.Office.onReady(() => {
    const container = document.getElementById("root");
    if (container) {
      const root = createRoot(container);
      root.render(
        <FluentProvider theme={webLightTheme}>
          <AppProvider>
            <App />
          </AppProvider>
        </FluentProvider>
      );
    }
  });
} else {
  // Fallback za development
  const container = document.getElementById("root");
  if (container) {
    const root = createRoot(container);
    root.render(
      <FluentProvider theme={webLightTheme}>
        <AppProvider>
          <App />
        </AppProvider>
      </FluentProvider>
    );
  }
}
