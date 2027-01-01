import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { AppContextProvider } from "./context/AppContext.jsx";
import { ClerkProvider } from "@clerk/clerk-react";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "./store/store";
import { Toaster } from "react-hot-toast";
import AppErrorBoundary from "./components/Common/AppErrorBoundary";
const PUBLISHABLE_KEY =
  "pk_test_bGVuaWVudC1idWZmYWxvLTUzLmNsZXJrLmFjY291bnRzLmRldiQ";

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl={"/"}>
      <ReduxProvider store={store}>
        <AppErrorBoundary>
          <AppContextProvider>
            <App />
          </AppContextProvider>
        </AppErrorBoundary>
      </ReduxProvider>
    </ClerkProvider>
  </BrowserRouter>
);
