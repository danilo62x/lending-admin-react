import { usePageTitle } from '@/hooks/usePageTitle'
import StatsCard from '@/components/ui/StatsCard'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const DESEMBOLSO_MENSAL = [
  { label: 'Jan', value: 62, amount: '2.480.000' },
  { label: 'Fev', value: 74, amount: '2.960.000' },
  { label: 'Mar', value: 55, amount: '2.200.000' },
  { label: 'Abr', value: 88, amount: '3.520.000' },
  { label: 'Mai', value: 95, amount: '3.800.000' },
  { label: 'Jun', value: 71, amount: '2.840.000' },
]

const STATUS_CARTEIRA = [
  { label: 'Em dia', qtd: '987', delta: '+4,2%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Em atraso', qtd: '142', delta: '+1,8%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Liquidados', qtd: '531', delta: '+12,3%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Renegociados', qtd: '68', delta: '-0,5%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Cancelados', qtd: '24', delta: '-2,1%', bg: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400' },
]

const EMPRESTIMOS_RECENTES = [
  { id: 'EMP-00512', nome: 'Carlos Eduardo Mendes', initials: 'CE', produto: 'Crédito Pessoal', valor: '18.500,00', status: 'Ativo', data: 'Hoje, 10:15' },
  { id: 'EMP-00511', nome: 'Fernanda Barbosa', initials: 'FB', produto: 'Consignado Privado', valor: '42.000,00', status: 'Em análise', data: 'Hoje, 09:03' },
  { id: 'EMP-00510', nome: 'Ricardo Souza Neto', initials: 'RS', produto: 'Crédito Pessoal', valor: '7.200,00', status: 'Ativo', data: 'Ontem, 17:48' },
  { id: 'EMP-00509', nome: 'Juliana Alves', initials: 'JA', produto: 'Capital de Giro', valor: '120.000,00', status: 'Inadimplente', data: 'Ontem, 14:22' },
  { id: 'EMP-00508', nome: 'Marcelo Pinheiro', initials: 'MP', produto: 'Crédito Pessoal', valor: '5.000,00', status: 'Liquidado', data: '25/06/2026' },
]

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em análise') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Inadimplente') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  if (status === 'Liquidado') return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
  return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
}

export default function DashboardPage() {
  usePageTitle('Dashboard — CredPanel')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Visão geral da carteira de crédito — últimos 30 dias.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <IconBase name="plus" size={16} /> Novo empréstimo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Empréstimos Ativos" value="1.284" icon="dollar" accent="brand" trend="up" trendValue="8,4%" />
        <StatsCard title="Tomadores" value="847" icon="users" accent="success" trend="up" trendValue="5,2%" />
        <StatsCard title="Carteira Total" value="R$ 42,5M" icon="shopping-bag" accent="warning" trend="up" trendValue="3,7%" />
        <StatsCard title="Taxa Média (a.m.)" value="2,8%" icon="chart" accent="info" trend="down" trendValue="0,1 p.p." />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <CardComponent title="Desembolsos mensais" subtitle="Volume liberado por mês (R$)" icon="chart" className="xl:col-span-2">
          <div className="space-y-4">
            {DESEMBOLSO_MENSAL.map((row) => (
              <div key={row.label} className="flex items-center gap-4">
                <span className="w-12 text-xs font-medium text-muted">{row.label}</span>
                <div className="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div className="bg-brand-500 transition-all" style={{ width: `${row.value}%` }} />
                </div>
                <span className="w-28 text-right text-sm font-medium text-heading">R$ {row.amount}</span>
              </div>
            ))}
          </div>
        </CardComponent>

        <CardComponent title="Status da Carteira" subtitle="Distribuição por situação" icon="tables">
          <ul className="space-y-4">
            {STATUS_CARTEIRA.map((src) => (
              <li key={src.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${src.bg}`}>
                    {src.label.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-heading">{src.label}</p>
                    <p className="text-xs text-muted">{src.qtd} contratos</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold ${src.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'}`}>
                  {src.delta}
                </span>
              </li>
            ))}
          </ul>
        </CardComponent>
      </div>

      <CardComponent title="Empréstimos recentes" subtitle="Últimas operações registradas" icon="dollar">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="py-3 pr-4 font-medium">Contrato</th>
                <th className="py-3 pr-4 font-medium">Tomador</th>
                <th className="py-3 pr-4 font-medium">Produto</th>
                <th className="py-3 pr-4 font-medium">Valor</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {EMPRESTIMOS_RECENTES.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.id}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.initials}
                      </span>
                      <span className="text-heading">{row.nome}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">{row.produto}</td>
                  <td className="py-3 pr-4 font-medium text-heading">R$ {row.valor}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.data}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
