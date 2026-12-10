import type { VanillaApiItem, VanillaMeta } from "@/lib/docs/vanilla";

function ApiTable({
  title,
  items,
  accent,
}: {
  title: string;
  items: VanillaApiItem[];
  accent: string;
}) {
  return (
    <div className="space-y-3">
      <h3
        className="text-white/70 font-orbitron text-sm uppercase tracking-widest pl-2 border-l-2"
        style={{ borderColor: accent }}
      >
        {title}
      </h3>
      <div className="overflow-x-auto border border-white/10 rounded corner-cut-top-right bg-[#050505]">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="p-4 text-[#00f3ff] font-orbitron font-semibold whitespace-nowrap">
                Name
              </th>
              <th className="p-4 text-white/70 font-orbitron whitespace-nowrap">
                Type
              </th>
              <th className="p-4 text-white/70 font-orbitron whitespace-nowrap">
                Default
              </th>
              <th className="p-4 text-white/70 font-orbitron">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {items.map((item) => (
              <tr
                key={item.name}
                className="hover:bg-white/5 transition-colors"
              >
                <td className="p-4 whitespace-nowrap">
                  <code className="text-white font-mono bg-white/5 px-2 py-1 rounded text-xs border border-white/10">
                    {item.name}
                  </code>
                </td>
                <td className="p-4 whitespace-nowrap">
                  <code className="text-[#ff00ff] font-mono text-xs">
                    {item.type}
                  </code>
                </td>
                <td className="p-4 whitespace-nowrap">
                  {item.default ? (
                    <code className="text-[#00f3ff] font-mono text-xs bg-[#00f3ff]/10 px-1.5 py-0.5 rounded">
                      {item.default}
                    </code>
                  ) : (
                    <span className="text-white/60 italic">-</span>
                  )}
                </td>
                <td className="p-4 text-white/60 font-light">
                  {item.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function VanillaApiTables({ meta }: { meta: VanillaMeta }) {
  const attributes = meta.attributes ?? [];
  const cssVariables = meta.cssVariables ?? [];

  if (attributes.length === 0 && cssVariables.length === 0) return null;

  return (
    <div className="space-y-8 pt-8">
      <h2 className="text-2xl font-bold font-orbitron text-white mt-12 mb-6 border-b border-white/10 pb-2">
        HTML / CSS API
      </h2>
      {attributes.length > 0 && (
        <ApiTable title="Attributes" items={attributes} accent="#00f3ff" />
      )}
      {cssVariables.length > 0 && (
        <ApiTable
          title="CSS Variables"
          items={cssVariables}
          accent="#ff00ff"
        />
      )}
    </div>
  );
}
