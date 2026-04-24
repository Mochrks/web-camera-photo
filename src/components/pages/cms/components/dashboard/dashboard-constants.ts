import { Sparkles, LayoutGrid, Camera, Share2 } from "lucide-react";

export const stats = [
  {
    label: "Total Filters",
    value: "24",
    icon: Sparkles,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    change: "+2 new this week",
  },
  {
    label: "Active Frames",
    value: "12",
    icon: LayoutGrid,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    change: "All systems online",
  },
  {
    label: "Total Sessions",
    value: "1,284",
    icon: Camera,
    color: "text-amber-600",
    bg: "bg-amber-50",
    change: "+12.5% increase",
  },
  {
    label: "User Shares",
    value: "5,492",
    icon: Share2,
    color: "text-rose-600",
    bg: "bg-rose-50",
    change: "+18.2% vs last month",
  },
];

export const recentTransactions = [
  {
    id: "TRX-001",
    user: "Alex Johnson",
    email: "alex@example.com",
    amount: "$25.00",
    status: "Success",
    date: "2 mins ago",
    package: "Classic Pack",
  },
  {
    id: "TRX-002",
    user: "Sarah Miller",
    email: "sarah.m@example.com",
    amount: "$45.00",
    status: "Success",
    date: "15 mins ago",
    package: "Premium Bundle",
  },
  {
    id: "TRX-003",
    user: "Michael Chen",
    email: "m.chen@example.com",
    amount: "$25.00",
    status: "Pending",
    date: "45 mins ago",
    package: "Classic Pack",
  },
  {
    id: "TRX-004",
    user: "Emma Wilson",
    email: "emma.w@example.com",
    amount: "$60.00",
    status: "Success",
    date: "1 hour ago",
    package: "VVIP Experience",
  },
  {
    id: "TRX-005",
    user: "David Brown",
    email: "d.brown@example.com",
    amount: "$25.00",
    status: "Failed",
    date: "3 hours ago",
    package: "Classic Pack",
  },
];

// Full transaction list generated once at module level
export const allTransactions = Array.from({ length: 50 }, (_, i) => ({
  id: `TRX-${(i + 1).toString().padStart(3, "0")}`,
  user: [
    "Alex Johnson",
    "Sarah Miller",
    "Michael Chen",
    "Emma Wilson",
    "David Brown",
    "Jessica Lee",
    "Robert Smith",
    "Maria Garcia",
  ][i % 8],
  email: `user${i}@example.com`,
  amount: `$${(Math.random() * 100 + 20).toFixed(2)}`,
  status: i % 5 === 0 ? "Failed" : i % 7 === 0 ? "Pending" : "Success",
  date: new Date(Date.now() - i * 3600000 * 24).toLocaleDateString(),
  package: ["Classic Pack", "Premium Bundle", "VVIP Experience", "Holiday Special"][i % 4],
}));
