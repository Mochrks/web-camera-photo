"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "@/types/components/user";
import {
  Search,
  Plus,
  MoreHorizontal,
  UserPlus,
  Mail,
  ShieldCheck,
  Trash2,
  Edit2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface UserUIProps {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  newUser: { name: string; email: string };
  setNewUser: (user: { name: string; email: string }) => void;
  currentItems: User[];
  pageNumbers: number[];
  handleAddUser: () => void;
  handleDeleteUser: (id: number) => void;
}

export function UserUI({
  currentPage,
  setCurrentPage,
  newUser,
  setNewUser,
  currentItems,
  pageNumbers,
  handleAddUser,
  handleDeleteUser,
}: UserUIProps) {
  return (
    <div className="space-y-8 pb-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Admin Users</h2>
          <p className="text-neutral-500 text-sm mt-1">
            Manage administrative access and permissions for your team.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              placeholder="Search users..."
              className="pl-10 h-10 w-64 bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 rounded-xl"
            />
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="h-10 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none gap-2">
                <UserPlus className="w-4 h-4" />
                Add New User
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-3xl">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">New Admin Access</DialogTitle>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="e.g. John Doe"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                  />
                </div>
              </div>
              <Button
                onClick={handleAddUser}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold mt-4"
              >
                Grant Access
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Users Table Card */}
      <Card className="border-none shadow-sm bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-neutral-50/50 dark:bg-neutral-800/30">
              <TableRow className="border-neutral-50 dark:border-neutral-800">
                <TableHead className="font-bold text-xs uppercase tracking-wider pl-8 py-5">
                  Full Name
                </TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">
                  Email Contact
                </TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider hidden md:table-cell">
                  Role
                </TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider text-right pr-8">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentItems.map((user) => (
                <TableRow
                  key={user.id}
                  className="border-neutral-50 dark:border-neutral-800 hover:bg-neutral-50/30 dark:hover:bg-neutral-800/20 transition-colors group"
                >
                  <TableCell className="pl-8 py-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-10 w-10 border-2 border-indigo-50 dark:border-indigo-900/50">
                        <AvatarImage
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                        />
                        <AvatarFallback className="bg-indigo-100 text-indigo-600 font-bold">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-bold text-neutral-900 dark:text-white">
                          {user.name}
                        </span>
                        <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-tight">
                          Active since yesterday
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                      <Mail className="w-3.5 h-3.5 text-neutral-400" />
                      {user.email}
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Badge
                      variant="outline"
                      className="gap-1.5 border-indigo-100 bg-indigo-50/50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20 rounded-lg py-1 px-2.5"
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">
                        Staff Admin
                      </span>
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 rounded-xl text-neutral-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteUser(user.id)}
                        className="h-9 w-9 rounded-xl text-neutral-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination Footer */}
          <div className="px-8 py-5 flex items-center justify-between border-t border-neutral-50 dark:border-neutral-800 bg-neutral-50/30 dark:bg-neutral-800/10">
            <p className="text-xs text-neutral-400 font-medium">
              Showing{" "}
              <span className="font-bold text-neutral-700 dark:text-neutral-300">
                {currentItems.length}
              </span>{" "}
              of{" "}
              <span className="font-bold text-neutral-700 dark:text-neutral-300">
                {currentItems.length}
              </span>{" "}
              team members
            </p>
            <div className="flex items-center gap-2">
              {pageNumbers.map((number) => (
                <Button
                  key={number}
                  variant={currentPage === number ? "default" : "outline"}
                  size="icon"
                  className={`h-8 w-8 rounded-lg font-bold text-xs transition-all ${
                    currentPage === number
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                      : "border-neutral-200 dark:border-neutral-800 text-neutral-500"
                  }`}
                  onClick={() => setCurrentPage(number)}
                >
                  {number}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
