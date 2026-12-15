import { AuthScreen } from "@/components/AuthScreen";

export const dynamic = "force-dynamic";

export default async function AuthPathPage({
  params,
}: {
  params: Promise<{ path: string }>;
}) {
  const { path } = await params;

  return (
    <section className="flex min-h-[78vh] items-center justify-center bg-[#0b0a09] px-5 py-20">
      <AuthScreen mode={path} />
    </section>
  );
}
