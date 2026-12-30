import { WorkPage, workMetadata, workParams } from "@/components/work-page";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return workParams("es");
}

export async function generateMetadata({ params }: Props) {
  return workMetadata("es", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <WorkPage locale="es" slug={(await params).slug} />;
}
