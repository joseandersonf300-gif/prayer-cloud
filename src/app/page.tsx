import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data, error } = await supabase
    .from("prayer_requests")
    .select("*");

  return (
    <main style={{ padding: "20px" }}>
      <h1>Prayer Cloud</h1>

      <h2>Dados retornados:</h2>

      <pre>
        {JSON.stringify(data, null, 2)}
      </pre>

      {error && (
        <p>Erro: {error.message}</p>
      )}
    </main>
  );
}