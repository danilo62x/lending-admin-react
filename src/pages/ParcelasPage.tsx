import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'PAR-00101', contrato: 'EMP-00512', tomador: 'Carlos Eduardo Mendes', parcela: '1/24', vencimento: '10/07/2026', valor: '898,50', juros: '231,25', amortizacao: '667,25', status: 'Pendente' },
  { id: 'PAR-00102', contrato: 'EMP-00510', tomador: 'Ricardo Souza Neto', parcela: '3/12', vencimento: '08/07/2026', valor: '720,40', juros: '138,62', amortizacao: '581,78', status: 'Pendente' },
  { id: 'PAR-00103', contrato: 'EMP-00507', tomador: 'Priscila Ramos', parcela: '2/60', vencimento: '05/07/2026', valor: '604,17', juros: '182,00', amortizacao: '422,17', status: 'Pago' },
  { id: 'PAR-00104', contrato: 'EMP-00506', tomador: 'Diego Martins', parcela: '1/12', vencimento: '30/06/2026', valor: '8.019,58', juros: '1.445,00', amortizacao: '6.574,58', status: 'Pago' },
  { id: 'PAR-00105', contrato: 'EMP-00509', tomador: 'Juliana Alves', parcela: '2/18', vencimento: '20/06/2026', valor: '8.000,00', juros: '1.800,00', amortizacao: '6.200,00', status: 'Atrasado' },
  { id: 'PAR-00106', contrato: 'EMP-00504', tomador: 'Bruno Oliveira', parcela: '1/36', vencimento: '18/06/2026', valor: '1.312,22', juros: '350,00', amortizacao: '962,22', status: 'Pago' },
  { id: 'PAR-00107', contrato: 'EMP-00512', tomador: 'Carlos Eduardo Mendes', parcela: '2/24', vencimento: '10/08/2026', valor: '898,50', juros: '222,18', amortizacao: '676,32', status: 'Futura' },
  { id: 'PAR-00108', contrato: 'EMP-00509', tomador: 'Juliana Alves', parcela: '1/18', vencimento: '20/05/2026', valor: '8.000,00', juros: '1.800,00', amortizacao: '6.200,00', status: 'Atrasado' },
  { id: 'PAR-00109', contrato: 'EMP-00508', tomador: 'Marcelo Pinheiro', parcela: '6/6', vencimento: '01/06/2026', valor: '1.007,35', juros: '41,85', amortizacao: '965,50', status: 'Pago' },
  { id: 'PAR-00110', contrato: 'EMP-00505', tomador: 'Ana Paula Ferreira', parcela: '4/18', vencimento: '25/06/2026', valor: '884,17', juros: '212,40', amortizacao: '671,77', status: 'Renegociado' },
]

const STATUS_OPTIONS = ['', 'Pendente', 'Pago', 'Atrasado', 'Futura', 'Renegociado']

function statusClass(status: string) {
  if (status === 'Pago') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Atrasado') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  if (status === 'Futura') return 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
  return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
}

export default function ParcelasPage() {
  usePageTitle('Parcelas — CredPanel')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.tomador.toLowerCase().includes(search.toLowerCase()) && !r.contrato.toLowerCase().includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        return true
      }),
    [search, statusFilter]
  )

  const allSelected = filtered.length > 0 && filtered.every((r) => selected.includes(r.id))

  function toggleAll() {
    if (allSelected) setSelected([])
    else setSelected(filtered.map((r) => r.id))
  }

  function toggleRow(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Parcelas</h1>
          <p className="mt-1 text-sm text-muted">Controle de vencimentos, recebimentos e atrasos.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="dollar" size={16} /> Registrar pagamento
        </button>
      </div>

      <CardComponent
        title="Parcelas"
        subtitle="Busque por tomador ou contrato; filtre por situação"
        icon="tables"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s === '' ? 'Todos' : s}</option>
              ))}
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {ROWS.length} parcelas</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'parcela selecionada' : 'parcelas selecionadas'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Baixar
              </button>
              <button className="rounded-md border border-warning-300 bg-white px-2.5 py-1 text-xs font-medium text-warning-700 hover:bg-warning-50 dark:border-warning-500/40 dark:bg-transparent dark:text-warning-400 dark:hover:bg-warning-500/10">
                Renegociar
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="w-12 py-3">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  />
                </th>
                <th className="py-3 pr-4 font-medium">Parcela</th>
                <th className="py-3 pr-4 font-medium">Contrato</th>
                <th className="py-3 pr-4 font-medium">Tomador</th>
                <th className="py-3 pr-4 font-medium">Nº</th>
                <th className="py-3 pr-4 font-medium">Vencimento</th>
                <th className="py-3 pr-4 font-medium">Valor Total</th>
                <th className="py-3 pr-4 font-medium">Juros</th>
                <th className="py-3 pr-4 font-medium">Amortização</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(row.id)}
                      onChange={() => toggleRow(row.id)}
                      className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                    />
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.id}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-brand-600 dark:text-brand-400">{row.contrato}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.tomador}</td>
                  <td className="py-3 pr-4 text-muted">{row.parcela}</td>
                  <td className="py-3 pr-4 text-muted">{row.vencimento}</td>
                  <td className="py-3 pr-4 font-medium text-heading">R$ {row.valor}</td>
                  <td className="py-3 pr-4 text-muted">R$ {row.juros}</td>
                  <td className="py-3 pr-4 text-muted">R$ {row.amortizacao}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="eye" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="edit" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={11} className="py-8 text-center text-sm text-muted">
                    Nenhuma parcela encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
