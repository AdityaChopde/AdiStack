import { notFound } from "next/navigation";
import { Inquiries, Manager, SettingsForm } from "@/components/admin/Manager";
import { resources } from "@/components/admin/config";

export default async function Page({ params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await params;
  if (resource === "settings") return <SettingsForm />;
  if (resource === "inquiries") return <Inquiries />;
  if (!Object.hasOwn(resources, resource)) notFound();
  return <Manager key={resource} name={resource as keyof typeof resources} />;
}
