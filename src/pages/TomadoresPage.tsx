import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'TOM-001', nome: 'Carlos Eduardo Mendes', cpf: '312.***.***.87', email: 'carlos.mendes@email.com', telefone: '(11) 98765-4321', score: 720, emprestimos: 2, status: 'Adimplente', desde: '03/01/2025' },
  { id: 'TOM-002', nome: 'Fernanda Barbosa', cpf: '489.***.***.12', email: 'fbarbosa@email.com', telefone: '(21) 91234-5678', score: 810, emprestimos: 1, status: 'Adimplente', desde: '15/02/2025' },
  { id: 'TOM-003', nome: 'Ricardo Souza Neto', cpf: '156.***.***.34', email: 'rsouza@email.com', telefone: '(31) 99988-7766', score: 650, emprestimos: 3, status: 'Adimplente', desde: '20/11/2024' },
  { id: 'TOM-004', nome: 'Juliana Alves', cpf: '527.***.***.91', email: 'juliana.alves@email.com', telefone: '(11) 97654-3210', score: 480, emprestimos: 1, status: 'Inadimplente', desde: '08/03/2024' },
  { id: 'TOM-005', nome: 'Marcelo Pinheiro', cpf: '741.***.***.55', email: 'm.pinheiro@email.com', telefone: '(51) 92233-4455', score: 770, emprestimos: 1, status: 'Inativo', desde: '12/09/2024' },
  { id: 'TOM-006', nome: 'Priscila Ramos', cpf: '384.***.***.78', email: 'priscila.r@email.com', telefone: '(71) 98811-2233', score: 860, emprestimos: 2, status: 'Adimplente', desde: '01/06/2025' },
  { id: 'TOM-007', nome: 'Diego Martins', cpf: '201.***.***.43', email: 'dmartins@email.com', telefone: '(11) 93344-5566', score: 730, emprestimos: 1, status: 'Adimplente', desde: '14/04/2025' },
  { id: 'TOM-008', nome: 'Ana Paula Ferreira', cpf: '668.***.***.29', email: 'anapaula.f@email.com', telefone: '(62) 91122-3344', score: 530, emprestimos: 2, status: 'Renegociação', desde: '22/07/2024' },
  { id: 'TOM-009', nome: 'Bruno Oliveira', cpf: '915.***.***.60', email: 'bruno.o@email.com', telefone: '(11) 94455-6677', score: 790, emprestimos: 1, status: 'Adimplente', desde: '30/01/2025' },
  { id: 'TOM-010', nome: 'Tatiane Costa', cpf: '432.***.***.17', email: 'tatiane.c@email.com', telefone: '(85) 96677-8899', score: 410, emprestimos: 1, status: 'Inativo', desde: '05/08/2024' },
]

const STATUS_OPTIONS = ['', 'Adimplente', 'Inadimplente', 'Renegociação', 'Inativo']

function statusClass(status: string) {
  if (status === 'Adimplente') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Inadimplente') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  if (status === 'Renegociação') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}

function scoreColor(score: number) {
  if (score >= 750) return 'text-success-600 dark:text-success-500'
  if (score >= 600) return 'text-warning-600 dark:text-warning-500'
  return 'text-error-600 dark:text-error-500'
}

export default function TomadoresPage() {
  usePageTitle('Tomadores — CredPanel')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.email.toLowerCase().includes(search.toLowerCase())) return false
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
          <h1 className="text-title-sm font-bold text-heading">Tomadores</h1>
          <p className="mt-1 text-sm text-muted">Clientes com contratos de crédito ativos ou históricos.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Cadastrar tomador
        </button>
      </div>

      <CardComponent
        title="Tomadores cadastrados"
        subtitle="Busque por nome ou e-mail; filtre por situação"
        icon="users"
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
            <span>Mostrando {filtered.length} de {ROWS.length} tomadores</span>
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
              {selected.length} {selected.length === 1 ? 'tomador selecionado' : 'tomadores selecionados'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">
                Excluir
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
                <th className="py-3 pr-4 font-medium">Nome</th>
                <th className="py-3 pr-4 font-medium">CPF</th>
                <th className="py-3 pr-4 font-medium">E-mail</th>
                <th className="py-3 pr-4 font-medium">Score</th>
                <th className="py-3 pr-4 font-medium">Contratos</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Cliente desde</th>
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
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.nome.split(' ').slice(0, 2).map((w) => w[0]).join('')}
                      </span>
                      <div>
                        <p className="font-medium text-heading">{row.nome}</p>
                        <p className="text-xs text-muted">{row.telefone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.cpf}</td>
                  <td className="py-3 pr-4 text-muted">{row.email}</td>
                  <td className="py-3 pr-4 font-semibold">
                    <span className={scoreColor(row.score)}>{row.score}</span>
                  </td>
                  <td className="py-3 pr-4">{row.emprestimos}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.desde}</td>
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
                  <td colSpan={9} className="py-8 text-center text-sm text-muted">
                    Nenhum tomador encontrado.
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
