type AppRow = {
  id: string;
  roleTitle: string;
  company: string;
  status: "SAVED"|"APPLIED"|"OA"|"PHONE"|"ONSITE"|"OFFER"|"REJECTED";
  deadline?: string;
};

const mock: AppRow[] = [
  { id: "1", roleTitle: "SWE Intern", company: "Stripe", status: "APPLIED", deadline: "2025-10-01" },
  { id: "2", roleTitle: "Backend Intern", company: "NVIDIA", status: "OA" },
];

export default function Applications() {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4">Applications</h2>
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-zinc-100">
            <tr>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Company</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {mock.map(a => (
              <tr key={a.id} className="border-t">
                <td className="p-3">{a.roleTitle}</td>
                <td className="p-3">{a.company}</td>
                <td className="p-3">
                  <span className="rounded-full bg-blue-50 text-blue-700 px-2 py-1 text-xs">{a.status}</span>
                </td>
                <td className="p-3">{a.deadline ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
