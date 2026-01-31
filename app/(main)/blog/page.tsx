import type { Metadata } from "next";
import { getLocalizedMetadata } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return getLocalizedMetadata({
    title: "metadata.blog.title",
    description: "metadata.blog.description",
  });
}


export default function Page() {
  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold">Blog</h1>
    </main>
  );
}
