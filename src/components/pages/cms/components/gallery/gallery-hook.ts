import { useState, useMemo } from "react";
import { SessionItem } from "@/types/services/session";

const DUMMY_SESSIONS: SessionItem[] = [
  {
    id: 1,
    sessionCode: "SES-20240401-001",
    customerName: "Rizki",
    packageName: "Premium Wedding",
    packagePrice: 500000,
    payment: "PAID",
    paidAt: "2024-04-01T08:00:00Z",
    durationMinutes: 120,
    endsAt: "2024-04-01T10:00:00Z",
    photos: [
      {
        id: 101,
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800",
        type: "frame",
        createdAt: "2024-04-01T08:10:00Z",
      },
      {
        id: 102,
        url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800",
        type: "photo",
        createdAt: "2024-04-01T08:12:00Z",
      },
      {
        id: 103,
        url: "https://images.unsplash.com/photo-1465495910483-0490b023977c?w=800",
        type: "photo",
        createdAt: "2024-04-01T08:14:00Z",
      },
    ],
  },
  {
    id: 2,
    sessionCode: "SES-20240402-005",
    customerName: "Yusron",
    packageName: "Party Pack",
    packagePrice: 250000,
    payment: "PAID",
    paidAt: "2024-04-02T19:00:00Z",
    durationMinutes: 60,
    endsAt: "2024-04-02T20:00:00Z",
    photos: [
      {
        id: 201,
        url: "https://images.unsplash.com/photo-1530103862676-fa8c91abe2c2?w=800",
        type: "frame",
        createdAt: "2024-04-02T19:15:00Z",
      },
      {
        id: 202,
        url: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800",
        type: "photo",
        createdAt: "2024-04-02T19:18:00Z",
      },
    ],
  },
  {
    id: 3,
    sessionCode: "SES-20240403-012",
    customerName: "Agung",
    packageName: "Professional",
    packagePrice: 1000000,
    payment: "PAID",
    paidAt: "2024-04-03T10:00:00Z",
    durationMinutes: 240,
    endsAt: "2024-04-03T14:00:00Z",
    photos: [
      {
        id: 301,
        url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
        type: "frame",
        createdAt: "2024-04-03T10:30:00Z",
      },
      {
        id: 302,
        url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800",
        type: "photo",
        createdAt: "2024-04-03T10:35:00Z",
      },
      {
        id: 303,
        url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800",
        type: "photo",
        createdAt: "2024-04-03T10:40:00Z",
      },
      {
        id: 304,
        url: "https://images.unsplash.com/photo-1540575861501-7ad0582373f2?w=800",
        type: "photo",
        createdAt: "2024-04-03T10:45:00Z",
      },
    ],
  },
  {
    id: 4,
    sessionCode: "SES-20240405-021",
    customerName: "Diana",
    packageName: "Standard",
    packagePrice: 150000,
    payment: "PAID",
    paidAt: "2024-04-05T15:00:00Z",
    durationMinutes: 45,
    endsAt: "2024-04-05T15:45:00Z",
    photos: [
      {
        id: 401,
        url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800",
        type: "frame",
        createdAt: "2024-04-05T15:20:00Z",
      },
    ],
  },
];

export const useGallery = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSession, setSelectedSession] = useState<SessionItem | null>(null);
  const itemsPerPage = 8;

  const filteredSessions = useMemo(() => {
    return DUMMY_SESSIONS.filter(
      (s) =>
        s.customerName.toLowerCase().includes(search.toLowerCase()) ||
        s.sessionCode.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const sessions = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredSessions.slice(start, start + itemsPerPage);
  }, [filteredSessions, currentPage]);

  const totalPages = Math.ceil(filteredSessions.length / itemsPerPage);

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleOpenSession = (session: SessionItem) => {
    setSelectedSession(session);
  };

  const handleCloseSession = () => {
    setSelectedSession(null);
  };

  return {
    sessions,
    isLoading: false,
    viewMode,
    setViewMode,
    currentPage,
    setCurrentPage,
    totalPages,
    handleSearch,
    selectedSession,
    handleOpenSession,
    handleCloseSession,
  };
};
