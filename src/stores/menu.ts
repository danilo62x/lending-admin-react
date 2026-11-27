export interface MenuItem {
  label: string
  icon: string
  href?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const menuSections: MenuSection[] = [
  {
    title: 'Principal',
    items: [
      { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
    ],
  },
  {
    title: 'Crédito',
    items: [
      { label: 'Empréstimos', icon: 'dollar', href: '/emprestimos' },
      { label: 'Tomadores', icon: 'users', href: '/tomadores' },
      { label: 'Parcelas', icon: 'tables', href: '/parcelas' },
      { label: 'Produtos de Crédito', icon: 'package', href: '/produtos-credito' },
    ],
  },
  {
    title: 'Aplicações',
    items: [
      { label: 'Caixa de entrada', icon: 'mail', href: '/inbox', badge: '3' },
      { label: 'Arquivos', icon: 'package', href: '/files' },
      {
        label: 'Financeiro',
        icon: 'tag',
        children: [
          { label: 'Faturas', icon: 'dollar', href: '/invoice' },
          { label: 'Cobrança', icon: 'tag', href: '/billing' },
        ],
      },
    ],
  },
  {
    title: 'UI & Dev',
    items: [
      {
        label: 'Componentes',
        icon: 'grid',
        children: [
          { label: 'Componentes UI', icon: 'grid', href: '/components' },
          { label: 'Componentes avançados', icon: 'zap', href: '/ui-advanced' },
          { label: 'Tipografia', icon: 'type', href: '/typography' },
        ],
      },
      { label: 'Gráficos', icon: 'chart', href: '/charts' },
      { label: 'Formulários', icon: 'forms', href: '/forms' },
      { label: 'Tabelas', icon: 'tables', href: '/tables' },
      { label: 'Integrações & Libs', icon: 'package', href: '/integrations', badge: 'novo' },
      { label: 'Galeria', icon: 'grid', href: '/gallery' },
      { label: 'Documentação', icon: 'help', href: '/docs' },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', icon: 'user', href: '/profile' },
      { label: 'Configurações', icon: 'settings', href: '/settings' },
    ],
  },
]
