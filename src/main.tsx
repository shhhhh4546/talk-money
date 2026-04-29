import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { AppProvider, useApp } from "@/context/AppContext";
import { MainApp } from "@/components/MainApp";
import { Onboarding } from "@/components/Onboarding";

function Root() {
  const { onboarded } = useApp();
  return onboarded ? <MainApp /> : <Onboarding />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProvider>
      <Root />
    </AppProvider>
  </StrictMode>
);
