"use client";

import { Download, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MOCK_ORDERS, SORT_OPTIONS, STATUS_OPTIONS } from "@/lib/constents";
import { cn } from "@/lib/utils";
import OrdersTable from "./order-table";

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const filteredAndSortedOrders = useMemo(() => {
    let result = [...MOCK_ORDERS];

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (order) =>
          order.id.toLowerCase().includes(term) ||
          order.user.name.toLowerCase().includes(term) ||
          order.user.email.toLowerCase().includes(term),
      );
    }

    // Status filter
    if (selectedStatus !== "all") {
      result = result.filter((order) => order.orderStatus === selectedStatus);
    }

    // Sorting
    switch (sortBy) {
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        break;
      case "oldest":
        result.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        );
        break;
      case "amount_high":
        result.sort((a, b) => b.paymentTotal - a.paymentTotal);
        break;
      case "amount_low":
        result.sort((a, b) => a.paymentTotal - b.paymentTotal);
        break;
    }

    return result;
  }, [searchTerm, selectedStatus, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:px-8">
        {/* Header */}
        <div
          className={cn(
            "flex flex-col md:flex-row md:items-center md:justify-between gap-3 py-4",
          )}
        >
          {/* Left Section */}
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Orders
            </h1>
            <p className="text-sm text-muted-foreground">Manage your orders</p>
          </div>
        </div>

        {/* Filters & Controls */}
        <Card className="border-border bg-card p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-12">
            {/* Search */}
            <div className="sm:col-span-5">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by order ID, customer, email, or product..."
                  className="border-border bg-background pl-10 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Status Filter */}
            <div className="sm:col-span-3">
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="border-border bg-background text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-border bg-card">
                  <SelectGroup>
                    {STATUS_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <div className="sm:col-span-2">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="border-border bg-background text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-border bg-card">
                  <SelectGroup>
                    {SORT_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Export Button */}
            <div className="sm:col-span-2">
              <Button
                onClick={() => window.print()}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>

          {/* Active Filters Display */}
          {(searchTerm || selectedStatus !== "all" || sortBy !== "newest") && (
            <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
              <span className="text-xs font-medium text-muted-foreground">
                Active filters:
              </span>
              {searchTerm && (
                <div className="inline-flex items-center gap-2 rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                  Search: {searchTerm}
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    className="ml-1 hover:opacity-70"
                  >
                    ✕
                  </button>
                </div>
              )}
              {selectedStatus !== "all" && (
                <div className="inline-flex items-center gap-2 rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                  {
                    STATUS_OPTIONS.find((s) => s.value === selectedStatus)
                      ?.label
                  }
                  <button
                    type="button"
                    onClick={() => setSelectedStatus("all")}
                    className="ml-1 hover:opacity-70"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Orders Table */}
        <OrdersTable orders={filteredAndSortedOrders} />

        {/* No Results */}
        {filteredAndSortedOrders.length === 0 && (
          <Card className="border-border bg-card p-12 text-center">
            <p className="text-sm text-muted-foreground">
              No orders found. Try adjusting your filters or search criteria.
            </p>
          </Card>
        )}

        {/* Results Count */}
        <div className="text-right text-sm text-muted-foreground">
          Showing {filteredAndSortedOrders.length} of {MOCK_ORDERS.length}{" "}
          orders
        </div>
      </div>
    </div>
  );
}
