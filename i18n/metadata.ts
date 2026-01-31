import type { Metadata } from "next";
import { getRequestLocale } from "./server";
import { resources } from "./resources";

type MetadataKeys = {
  title: string;
  description: string;
  titleFallback?: string;
  descriptionFallback?: string;
  messages?: Record<string, unknown>;
};

const getByKey = (obj: unknown, key: string): string | undefined => {
  const path = key.split(".");
  return path.reduce<Record<string, unknown> | undefined>((acc, part) => {
    if (acc && typeof acc === "object") {
      return acc[part] as Record<string, unknown> | undefined;
    }
    return undefined;
  }, obj as Record<string, unknown> | undefined) as unknown as string | undefined;
};

export const getLocalizedMetadata = async (keys: MetadataKeys): Promise<Metadata> => {
  const locale = await getRequestLocale();
  const messages = keys.messages ?? resources[locale].translation;
  const resolvedTitle = getByKey(messages, keys.title);
  const resolvedDescription = getByKey(messages, keys.description);
  const title = resolvedTitle ?? keys.titleFallback ?? keys.title ?? "";
  const description =
    resolvedDescription ?? keys.descriptionFallback ?? keys.description ?? "";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  };
};
