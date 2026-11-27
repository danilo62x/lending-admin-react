import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'EMP-00512', tomador: 'Carlos Eduardo Mendes', produto: 'Crédito Pessoal', valor: '18.500,00', parcelas: 24, taxa: '2,5% a.m.', status: 'Ativo', data: '10/06/2026' },
  { id: 'EMP-00511', tomador: 'Fernanda Barbosa', produto: 'Consignado Privado', valor: '42.000,00', parcelas: 48, taxa: '1,8% a.m.', status: 'Em análise', data: '09/06/2026' },
  { id: 'EMP-00510', tomador: 'Ricardo Souza Neto', produto: 'Crédito Pessoal', valor: '7.200,00', parcelas: 12, taxa: '3,2% a.m.', status: 'Ativo', data: '08/06/2026' },
  { id: 'EMP-00509', tomador: 'Juliana Alves', produto: 'Capital de Giro', valor: '120.000,00', parcelas: 18, taxa: '1,5% a.m.', status: 'Inadimplente', data: '05/06/2026' },
  { id: 'EMP-00508', tomador: 'Marcelo Pinheiro', produto: 'Crédito Pessoal', valor: '5.000,00', parcelas: 6, taxa: '3,5% a.m.', status: 'Liquidado', data: '01/06/2026' },
  { id: 'EMP-00507', tomador: 'Priscila Ramos', produto: 'Consignado Público', valor: '28.000,00', parcelas: 60, taxa: '1,3% a.m.', status: 'Ativo', data: '28/05/2026' },
  { id: 'EMP-00506', tomador: 'Diego Martins', produto: 'Capital de Giro', valor: '85.000,00', parcelas: 12, taxa: '1,7% a.m.', status: 'Ativo', data: '25/05/2026' },
  { id: 'EMP-00505', tomador: 'Ana Paula Ferreira', produto: 'Crédito Pessoal', valor: '12.000,00', parcelas: 18, taxa: '2,9% a.m.', status: 'Renegociado', data: '20/05/2026' },
  { id: 'EMP-00504', tomador: 'Bruno Oliveira', produto: 'Consignado Privado', valor: '35.000,00', parcelas: 36, taxa: '2,0% a.m.', status: 'Ativo', data: '18/05/2026' },
  { id: 'EMP-00503', tomador: 'Tatiane Costa', produto: 'Crédito Pessoal', valor: '9.800,00', parcelas: 12, taxa: '3,1% a.m.', status: 'Cancelado', data: '15/05/2026' },
]

const STATUS_OPTIONS = ['', 'Ativo', 'Em análise', 'Inadimplente', 'Liquidado', 'Renegociado', 'Cancelado']

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em análise') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Inadimplente') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  if (status === 'Liquidado') return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
  if (status === 'Renegociado') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function EmprestimosPage() {
  usePageTitle('Empréstimos — CredPanel')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.tomador.toLowerCase().includes(search.toLowerCase()) && !r.id.toLowerCase().includes(search.toLowerCase())) return false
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
          <h1 className="text-title-sm font-bold text-heading">Empréstimos</h1>
          <p className="mt-1 text-sm text-muted">Listagem de todos os contratos de crédito.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Novo empréstimo
        </button>
      </div>

      <CardComponent
        title="Contratos"
        subtitle="Filtre por status ou busque pelo tomador / contrato"
        icon="dollar"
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
            <span>Mostrando {filtered.length} de {ROWS.length} contratos</span>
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
              {selected.length} {selected.length === 1 ? 'contrato selecionado' : 'contratos selecionados'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">
                Cancelar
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
                <th className="py-3 pr-4 font-medium">Contrato</th>
                <th className="py-3 pr-4 font-medium">Tomador</th>
                <th className="py-3 pr-4 font-medium">Produto</th>
                <th className="py-3 pr-4 font-medium">Valor</th>
                <th className="py-3 pr-4 font-medium">Parcelas</th>
                <th className="py-3 pr-4 font-medium">Taxa</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data</th>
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
                  <td className="py-3 pr-4 font-medium text-heading">{row.tomador}</td>
                  <td className="py-3 pr-4">{row.produto}</td>
                  <td className="py-3 pr-4">R$ {row.valor}</td>
                  <td className="py-3 pr-4">{row.parcelas}x</td>
                  <td className="py-3 pr-4 text-muted">{row.taxa}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.data}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="eye" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="edit" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                        <IconBase name="trash" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-sm text-muted">
                    Nenhum contrato encontrado.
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
