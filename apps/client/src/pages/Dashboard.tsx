export default function Dashboard() {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4">Dashboard</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-4">
          <div className="text-zinc-500 text-sm">Total Applications</div>
          <div className="text-2xl font-bold">12</div>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <div className="text-zinc-500 text-sm">Interviews</div>
          <div className="text-2xl font-bold">3</div>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <div className="text-zinc-500 text-sm">Offers</div>
          <div className="text-2xl font-bold">1</div>
        </div>
      </div>
    </section>
  );
}
