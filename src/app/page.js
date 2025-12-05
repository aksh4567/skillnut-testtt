import { Base } from "@/components/Base";

export default async function Page() {
  const res = await fetch("http://localhost:3000/api/images", { cache: "no-store" });
  const data = await res.json();

  return (
    <main className="p-8">
      <Base name={data.name} count={data.count} images={data.images} />
    </main>
  );
}




