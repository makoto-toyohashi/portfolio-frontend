import contactConfigData from "@/data/contact-config.json";
export type ContactMode = "demo" | "production";

export type ContactConfig = {
  defaultMode: ContactMode;
  productionEnabled: boolean;
  acceptingProjects: boolean;
  github: string;
  endpoint: string;
  demoDelay: number;
};

export const contactConfig: ContactConfig = { ...contactConfigData, defaultMode: contactConfigData.defaultMode === "production" ? "production" : "demo" };
