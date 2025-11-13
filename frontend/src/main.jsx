import React from "react";
import ReactDOM from "react-dom/client";
import './index.css'
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { router } from "./Router/Router";
import { LanguageProvider } from "./context/LanguageContext";
const queryClient = new QueryClient()


const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
<QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <RouterProvider router={router} />,
    </LanguageProvider>
</QueryClientProvider>
);