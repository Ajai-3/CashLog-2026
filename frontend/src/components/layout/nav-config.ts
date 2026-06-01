import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  ArrowLeftRight,
  Tags,
  Repeat,
  PiggyBank,
  Target,
  Landmark,
  Bell,
  BarChart3,
  Download,
  Settings,
  TrendingUp,
  Wallet,
  LineChart,
} from 'lucide-react'
import { APP_PATHS } from '@/constants/app-routes'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
}

export interface NavGroup {
  id: string
  label: string
  icon: LucideIcon
  items: NavItem[]
  defaultOpen?: boolean
}

/** Standalone links (not in a collapsible group) */
export const topNavItems: NavItem[] = [
  { to: APP_PATHS.Dashboard, label: 'Dashboard', icon: LayoutDashboard },
]

export const navGroups: NavGroup[] = [
  {
    id: 'transactions',
    label: 'Transactions',
    icon: ArrowLeftRight,
    defaultOpen: true,
    items: [
      { to: APP_PATHS.TransactionsIncome, label: 'Income', icon: Wallet },
      { to: APP_PATHS.TransactionsExpenses, label: 'Expenses', icon: ArrowLeftRight },
      { to: APP_PATHS.Transactions, label: 'All Transactions', icon: LineChart },
    ],
  },
  {
    id: 'analytics',
    label: 'Reports & Analytics',
    icon: BarChart3,
    items: [
      { to: APP_PATHS.Reports, label: 'Monthly Reports', icon: BarChart3 },
      { to: APP_PATHS.Charts, label: 'Charts', icon: TrendingUp },
    ],
  },
  {
    id: 'planning',
    label: 'Budget & Categories',
    icon: Tags,
    items: [
      { to: APP_PATHS.Categories, label: 'Categories', icon: Tags },
      { to: APP_PATHS.Recurring, label: 'Recurring', icon: Repeat },
      { to: APP_PATHS.Budgets, label: 'Budgets', icon: PiggyBank },
    ],
  },
  {
    id: 'savings',
    label: 'Savings & Goals',
    icon: Target,
    items: [
      { to: APP_PATHS.Goals, label: 'Goals', icon: Target },
      { to: APP_PATHS.SavingsTracker, label: 'Savings Tracker', icon: PiggyBank },
    ],
  },
  {
    id: 'debt',
    label: 'Loans & Bills',
    icon: Landmark,
    items: [
      { to: APP_PATHS.Loans, label: 'Loans', icon: Landmark },
      { to: APP_PATHS.Bills, label: 'Bills', icon: Bell },
    ],
  },
]

export const bottomNavItems: NavItem[] = [
  { to: APP_PATHS.Export, label: 'Export', icon: Download },
  { to: APP_PATHS.Settings, label: 'Settings', icon: Settings },
]

/** Flat list for mobile menu & search */
export const mobileNavItems: NavItem[] = [
  ...topNavItems,
  ...navGroups.flatMap((g) => g.items),
  ...bottomNavItems,
]

/** Paths that belong to each group (for auto-expand) */
export function groupContainsPath(group: NavGroup, pathname: string): boolean {
  return group.items.some((item) => pathname === item.to || pathname.startsWith(item.to + '/'))
}
