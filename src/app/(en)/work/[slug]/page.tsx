import { WorkPage, workMetadata, workParams } from "@/components/work-page";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return workParams("en");
}

export async function generateMetadata({ params }: Props) {
  return workMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <WorkPage locale="en" slug={(await params).slug} />;
}
