import { devOnly } from "@/examples/dev-only";
import { Business } from "@/examples/business-layout";
import DetailExample from "@/examples/DetailExample";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  devOnly();
  const { id } = await params;
  return (
    <Business>
      <DetailExample id={id} />
    </Business>
  );
}
