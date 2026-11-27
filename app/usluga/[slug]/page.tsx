import { permanentRedirect, notFound } from "next/navigation";
import { services } from "@/data/services";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

/** Fallback, если next.config redirect не сработал — только 308. */
export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  permanentRedirect(`/polotsk/usluga/${slug}`);
}
