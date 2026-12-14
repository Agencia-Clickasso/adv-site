import type { PerguntaTable } from "@/lib/perguntas"

type PerguntaTableBlockProps = {
  table: PerguntaTable
}

export default function PerguntaTableBlock({ table }: PerguntaTableBlockProps) {
  return (
    <div className="space-y-3">
      {table.caption ? <p className="text-sm font-medium text-[#7f5b39]">{table.caption}</p> : null}
      <div className="overflow-x-auto rounded-[1.2rem] border border-[#dcc3a4]">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead className="bg-[#efe2cf] text-[#5c4126]">
            <tr>
              {table.head.map((cell) => (
                <th key={cell} scope="col" className="px-4 py-3 font-semibold">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.join("|")} className="border-t border-[#e4d3bb]">
                {row.map((cell) => (
                  <td key={cell} className="px-4 py-3 align-top text-slate-700">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
