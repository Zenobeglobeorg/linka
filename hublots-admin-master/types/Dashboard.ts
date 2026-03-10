// types/Dashboard.ts

import { Service } from "./Service";
import { Offer } from "./Offer";
import { User } from "./user";
import { Subscription } from "./subscription";


export interface DashboardStats {
  totalServices: number;
  totalOffers: number;
  totalUsers: number;
  totalRevenue: number;
}

export interface Announcement {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
}

export interface DashboardData {
  stats: DashboardStats;
  recentServices: Service[];
  recentOffers: Offer[];
  recentUsers: User[];
  currentAnnouncements: Announcement[];
  activeSubscriptions: Subscription[];
}