import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'PRD-001', nome: 'Crédito Pessoal', categoria: 'Varejo PF', taxaMin: '1,99%', taxaMax: '3,99%', prazoMin: 6, prazoMax: 48, valorMin: '1.000,00', valorMax: '50.000,00', garantia: 'Sem garantia', status: 'Ativo' },
  { id: 'PRD-002', nome: 'Consignado Público', categoria: 'Consignado', taxaMin: '1,10%', taxaMax: '1,49%', prazoMin: 12, prazoMax: 96, valorMin: '2.000,00', valorMax: '200.000,00', garantia: 'Margem consignável', status: 'Ativo' },
  { id: 'PRD-003', nome: 'Consignado Privado', categoria: 'Consignado', taxaMin: '1,49%', taxaMax: '2,10%', prazoMin: 12, prazoMax: 72, valorMin: '1.500,00', valorMax: '100.000,00', garantia: 'Margem consignável', status: 'Ativo' },
  { id: 'PRD-004', nome: 'Capital de Giro', categoria: 'PJ', taxaMin: '1,30%', taxaMax: '2,50%', prazoMin: 3, prazoMax: 24, valorMin: '10.000,00', valorMax: '500.000,00', garantia: 'Alienação fiduciária', status: 'Ativo' },
  { id: 'PRD-005', nome: 'Antecipação de Recebíveis', categoria: 'PJ', taxaMin: '0,99%', taxaMax: '1,80%', prazoMin: 1, prazoMax: 12, valorMin: '5.000,00', valorMax: '1.000.000,00', garantia: 'Recebíveis', status: 'Ativo' },
  { id: 'PRD-006', nome: 'Crédito Imobiliário', categoria: 'Imóveis', taxaMin: '0,75%', taxaMax: '0,99%', prazoMin: 60, prazoMax: 360, valorMin: '100.000,00', valorMax: '5.000.000,00', garantia: 'Hipoteca / Alienação', status: 'Ativo' },
  { id: 'PRD-007', nome: 'Microcrédito Produtivo', categoria: 'MEI / ME', taxaMin: '1,50%', taxaMax: '2,20%', prazoMin: 3, prazoMax: 24, valorMin: '500,00', valorMax: '21.000,00', garantia: 'Aval', status: 'Ativo' },
  { id: 'PRD-008', nome: 'Crédito Estudantil', categoria: 'Educação', taxaMin: '0,80%', taxaMax: '1,20%', prazoMin: 12, prazoMax: 60, valorMin: '3.000,00', valorMax: '60.000,00', garantia: 'Fiança', status: 'Suspenso' },
  { id: 'PRD-009', nome: 'CDC Veículos', categoria: 'Veículos', taxaMin: '1,35%', taxaMax: '2,00%', prazoMin: 12, prazoMax: 60, valorMin: '15.000,00', valorMax: '300.000,00', garantia: 'Alienação fiduciária', status: 'Ativo' },
  { id: 'PRD-010', nome: 'Cheque Especial PJ', categoria: 'PJ', taxaMin: '5,00%', taxaMax: '8,00%', prazoMin: 1, prazoMax: 1, valorMin: '1.000,00', valorMax: '50.000,00', garantia: 'Sem garantia', status: 'Descontinuado' },
]

const STATUS_OPTIONS = ['', 'Ativo', 'Suspenso', 'Descontinuado']
const CATEGORIA_OPTIONS = ['', 'Varejo PF', 'Consignado', 'PJ', 'Imóveis', 'MEI / ME', 'Educação', 'Veículos']

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Suspenso') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
}

export default function ProdutosCreditoPage() {
  usePageTitle('Produtos de Crédito — CredPanel')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [categoriaFilter, setCategoriaFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        if (categoriaFilter && r.categoria !== categoriaFilter) return false
        return true
      }),
    [search, statusFilter, categoriaFilter]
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
          <h1 className="text-title-sm font-bold text-heading">Produtos de Crédito</h1>
          <p className="mt-1 text-sm text-muted">Catálogo de linhas de crédito oferecidas pela instituição.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Novo produto
        </button>
      </div>

      <CardComponent
        title="Linha de produtos"
        subtitle="Busque por nome; filtre por status ou categoria"
        icon="package"
        toolbar={
          <div className="flex flex-wrap items-center gap-2">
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
              value={categoriaFilter}
              onChange={(e) => setCategoriaFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              {CATEGORIA_OPTIONS.map((s) => (
                <option key={s} value={s}>{s === '' ? 'Categoria' : s}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s === '' ? 'Status' : s}</option>
              ))}
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {ROWS.length} produtos</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'produto selecionado' : 'produtos selecionados'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
              <button className="rounded-md border border-warning-300 bg-white px-2.5 py-1 text-xs font-medium text-warning-700 hover:bg-warning-50 dark:border-warning-500/40 dark:bg-transparent dark:text-warning-400 dark:hover:bg-warning-500/10">
                Suspender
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
                <th className="py-3 pr-4 font-medium">Produto</th>
                <th className="py-3 pr-4 font-medium">Categoria</th>
                <th className="py-3 pr-4 font-medium">Taxa (a.m.)</th>
                <th className="py-3 pr-4 font-medium">Prazo</th>
                <th className="py-3 pr-4 font-medium">Valor mín.</th>
                <th className="py-3 pr-4 font-medium">Valor máx.</th>
                <th className="py-3 pr-4 font-medium">Garantia</th>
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
                  <td className="py-3 pr-4">
                    <p className="font-medium text-heading">{row.nome}</p>
                    <p className="text-xs text-muted font-mono">{row.id}</p>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                      {row.categoria}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-heading">{row.taxaMin}</span>
                    <span className="text-muted"> – {row.taxaMax}</span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.prazoMin}–{row.prazoMax}x</td>
                  <td className="py-3 pr-4">R$ {row.valorMin}</td>
                  <td className="py-3 pr-4">R$ {row.valorMax}</td>
                  <td className="py-3 pr-4 text-muted text-xs">{row.garantia}</td>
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
                    Nenhum produto encontrado.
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
