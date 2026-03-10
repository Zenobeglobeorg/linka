import { Menu } from '@/types/menu'
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Briefcase,
  ShoppingBag,
  FileSpreadsheet,
  CreditCard,
  TrendingUp,
  PieChart,
  MessageSquare,
  HelpCircle,
  Bell,
  Settings,
  Shield,
  Activity,
  DollarSign,
  BarChart3,
  FileText,
  Headphones,
  Building2,
  Wallet,
  Receipt,
  Target,
  Zap
} from 'lucide-react'

const menuItems: Menu[] = [
  // Dashboard
  { 
    id: 1, 
    title: "Vue d'ensemble", 
    icon: LayoutDashboard, 
    path: '/dashboard' 
  },
  
  // Gestion Utilisateurs
  {
    id: 2,
    title: 'Utilisateurs',
    icon: Users,
    path: '/users',
    submenu: [
      { id: 21, title: 'Tous les utilisateurs', icon: Users, path: '/users' },
      { id: 22, title: 'Clients', icon: UserCheck, path: '/users/clients' },
      { id: 23, title: 'Providers', icon: Briefcase, path: '/users/providers' },
      { id: 24, title: 'Vérification KYC', icon: Shield, path: '/kyc' },
    ]
  },
  
  // Services & Offres
  { 
    id: 3, 
    title: 'Services', 
    icon: ShoppingBag, 
    path: '/services' 
  },
  
  // Abonnements
  {
    id: 4,
    title: 'Abonnements',
    icon: FileSpreadsheet,
    path: '/subscriptions',
  },
  
  // Finance & Comptabilité
  {
    id: 5,
    title: 'Finance',
    icon: DollarSign,
    path: '/finance',
    submenu: [
      { id: 51, title: 'Tableau de bord', icon: Wallet, path: '/finance' },
      { id: 52, title: 'Transactions', icon: CreditCard, path: '/finance/transactions' },
      { id: 53, title: 'Revenus', icon: TrendingUp, path: '/finance/revenue' },
      { id: 54, title: 'Factures', icon: Receipt, path: '/finance/invoices' },
      { id: 55, title: 'Rapports', icon: FileText, path: '/finance/reports' },
    ]
  },
  
  // Support Client
  {
    id: 6,
    title: 'Support',
    icon: Headphones,
    path: '/support',
    submenu: [
      { id: 61, title: 'Tickets', icon: MessageSquare, path: '/support/tickets' },
      { id: 62, title: 'Chat en direct', icon: Zap, path: '/support/chat' },
      { id: 63, title: 'FAQ', icon: HelpCircle, path: '/support/faq' },
    ]
  },
  
  // Analytics & BI
  {
    id: 7,
    title: 'Analytics',
    icon: BarChart3,
    path: '/analytics',
    submenu: [
      { id: 71, title: 'Tableau de bord', icon: PieChart, path: '/analytics' },
      { id: 72, title: 'Rapports', icon: FileText, path: '/analytics/reports' },
      { id: 73, title: 'Objectifs', icon: Target, path: '/analytics/goals' },
      { id: 74, title: 'Activité', icon: Activity, path: '/analytics/activity' },
    ]
  },
  
  // Notifications
  {
    id: 8,
    title: 'Notifications',
    icon: Bell,
    path: '/notifications',
  },
  
  // Paramètres
  { 
    id: 9, 
    title: 'Paramètres', 
    icon: Settings, 
    path: '/settings',
    submenu: [
      { id: 91, title: 'Général', icon: Settings, path: '/settings' },
      { id: 92, title: 'Entreprise', icon: Building2, path: '/settings/company' },
      { id: 93, title: 'Sécurité', icon: Shield, path: '/settings/security' },
    ]
  },
  
  // Aide
  { 
    id: 10, 
    title: 'Aide', 
    icon: HelpCircle, 
    path: '/help' 
  },
]

export default menuItems
