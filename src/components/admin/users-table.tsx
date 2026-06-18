"use client"
import { format } from "date-fns"
import {
    Ban,
    Check,
    CheckCircle,
    Mail,
    Search,
    Shield,
    User,
    UserPlus,
    Users,
    XCircle
} from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import useSWR from "swr"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious
} from "@/components/ui/pagination"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger
} from "@/components/ui/tooltip"
import type { UserWithDetails } from "@/utils/users"
import { GithubIcon, GoogleIcon } from "../ui/icons"
import { UserActions } from "./user-actions"
import { UserAddDialog } from "./user-add-dialog"

// Fetcher function for SWR
const fetcher = (url: string) => fetch(url).then((res) => res.json())

// Helper function to render account icons
const getAccountIcon = (account: string) => {
    switch (account) {
        case "credential":
            return <Mail className="h-4 w-4 dark:text-neutral-300" />
        case "github":
            return <GithubIcon className="h-4 w-4 dark:text-neutral-300" />
        case "google":
            return <GoogleIcon className="h-4 w-4 dark:text-neutral-300" />
        default:
            return null
    }
}

export function UsersTable() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

    // Filters and sort state, initialized from URL
    const [role, setRole] = useState(searchParams.get("role") || "all")
    const [email, setEmail] = useState(searchParams.get("email") || "")
    const [debouncedEmail, setDebouncedEmail] = useState(email)
    const [page, setPage] = useState(Number(searchParams.get("page")) || 1)
    const limit = 10

    // Debounce email search
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedEmail(email)
        }, 300)

        return () => clearTimeout(timer)
    }, [email])

    // Update URL when filters/sort/page change
    useEffect(() => {
        const params = new URLSearchParams()
        if (role && role !== "all") params.set("role", role)
        if (debouncedEmail) params.set("email", debouncedEmail)
        if (page) params.set("page", String(page))
        params.set("limit", String(limit))
        router.replace(`?${params.toString()}`)
    }, [role, debouncedEmail, page, router])

    // Build SWR key with all params
    const swrKey = useMemo(() => {
        const params = new URLSearchParams()
        if (role && role !== "all") params.set("role", role)
        if (debouncedEmail) params.set("email", debouncedEmail)
        params.set("page", String(page))
        params.set("limit", String(limit))
        return `/api/admin/users?${params.toString()}`
    }, [role, debouncedEmail, page, limit])

    const { data, error, mutate, isLoading } = useSWR(swrKey, fetcher, {
        revalidateOnFocus: false,
        dedupingInterval: 2000
    })

    const handleActionComplete = () => {
        mutate()
    }

    // Filter and sort controls
    const filterControls = (
        <div className="mb-2 flex w-full flex-wrap items-end justify-between gap-2">
            <div className="flex items-end gap-2">
                {/* Search by email */}
                <div className="relative">
                    <Search className="absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search email..."
                        className="w-[200px] rounded-md border bg-background py-2 pr-2 pl-8 text-sm"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value)
                            setPage(1)
                        }}
                    />
                </div>
                {/* Role select with icon */}
                <Select
                    value={role}
                    onValueChange={(v) => {
                        setRole(v)
                        setPage(1)
                    }}
                >
                    <SelectTrigger className="flex w-[140px] items-center gap-2">
                        <span className="flex items-center gap-2">
                            {role === "all" ? (
                                <Users className="h-4 w-4" />
                            ) : role === "admin" ? (
                                <Shield className="h-4 w-4" />
                            ) : (
                                <User className="h-4 w-4" />
                            )}
                            {role === "all"
                                ? "All Roles"
                                : role.charAt(0).toUpperCase() + role.slice(1)}
                        </span>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">
                            <span className="flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                All Roles
                            </span>
                        </SelectItem>
                        <SelectItem value="admin">
                            <span className="flex items-center gap-2">
                                <Shield className="h-4 w-4" />
                                Admin
                            </span>
                        </SelectItem>
                        <SelectItem value="user">
                            <span className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                User
                            </span>
                        </SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <button
                className="ml-auto flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground text-sm shadow-xs transition-colors hover:bg-primary/90"
                onClick={() => setIsAddDialogOpen(true)}
            >
                <UserPlus className="h-4 w-4" />
                Add a user
            </button>
        </div>
    )

    if (error) return <div>Failed to load users</div>
    if (!data)
        return (
            <div className="space-y-4 border-accent-foreground">
                {filterControls}
                <div className="overflow-hidden">
                    <Table className="text-sm">
                        <TableHeader>
                            <TableRow>
                                {[
                                    { label: "Name" },
                                    { label: "Verification" },
                                    { label: "Linked Accounts" },
                                    { label: "Role" },
                                    { label: "Status" },
                                    { label: "Last Sign In" },
                                    { label: "Created At" },
                                    { label: "Actions", className: "w-[80px]" }
                                ].map((col) => (
                                    <TableHead
                                        key={col.label}
                                        className={[
                                            col.className,
                                            "px-4 py-3 font-medium text-muted-foreground text-xs"
                                        ]
                                            .filter(Boolean)
                                            .join(" ")}
                                    >
                                        {col.label}
                                    </TableHead>
                                ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {Array.from({ length: 3 }).map((_, index) => (
                                <TableRow key={index}>
                                    <TableCell className="px-4 py-3">
                                        <div className="flex items-center gap-4">
                                            <Skeleton className="h-10 w-10 rounded-full" />
                                            <div className="space-y-2">
                                                <Skeleton className="h-4 w-[120px]" />
                                                <Skeleton className="h-3 w-[160px]" />
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <Skeleton className="h-6 w-[80px]" />
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <div className="flex -space-x-2">
                                            {Array.from({ length: 2 }).map(
                                                (_, i) => (
                                                    <Skeleton
                                                        key={i}
                                                        className="h-8 w-8 rounded-full"
                                                    />
                                                )
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <Skeleton className="h-6 w-[60px]" />
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <Skeleton className="h-4 w-[140px]" />
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <Skeleton className="h-4 w-[140px]" />
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <Skeleton className="h-8 w-8 rounded-md" />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        )

    const { users, total, totalPages } = data

    // Pagination logic for shadcn/ui Pagination
    const renderPagination = () => {
        if (totalPages <= 1) return null
        const pageNumbers = []
        const maxPagesToShow = 5
        let startPage = Math.max(1, page - 2)
        let endPage = Math.min(totalPages, page + 2)
        if (endPage - startPage < maxPagesToShow - 1) {
            if (startPage === 1) {
                endPage = Math.min(totalPages, startPage + maxPagesToShow - 1)
            } else if (endPage === totalPages) {
                startPage = Math.max(1, endPage - maxPagesToShow + 1)
            }
        }
        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i)
        }
        return (
            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            aria-disabled={page === 1}
                            tabIndex={page === 1 ? -1 : 0}
                            className={
                                page === 1
                                    ? "pointer-events-none opacity-50"
                                    : ""
                            }
                        />
                    </PaginationItem>
                    {startPage > 1 && (
                        <>
                            <PaginationItem>
                                <PaginationLink onClick={() => setPage(1)}>
                                    1
                                </PaginationLink>
                            </PaginationItem>
                            {startPage > 2 && <PaginationEllipsis />}
                        </>
                    )}
                    {pageNumbers.map((pNum) => (
                        <PaginationItem key={pNum}>
                            <PaginationLink
                                isActive={pNum === page}
                                onClick={() => setPage(pNum)}
                            >
                                {pNum}
                            </PaginationLink>
                        </PaginationItem>
                    ))}
                    {endPage < totalPages && (
                        <>
                            {endPage < totalPages - 1 && <PaginationEllipsis />}
                            <PaginationItem>
                                <PaginationLink
                                    onClick={() => setPage(totalPages)}
                                >
                                    {totalPages}
                                </PaginationLink>
                            </PaginationItem>
                        </>
                    )}
                    <PaginationItem>
                        <PaginationNext
                            onClick={() =>
                                setPage((p) => Math.min(totalPages, p + 1))
                            }
                            aria-disabled={page === totalPages}
                            tabIndex={page === totalPages ? -1 : 0}
                            className={
                                page === totalPages
                                    ? "pointer-events-none opacity-50"
                                    : ""
                            }
                        />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        )
    }

    return (
        <div className="space-y-4">
            {filterControls}
            <div className="overflow-hidden rounded-lg border-2 border-muted">
                <Table className="text-sm">
                    <TableHeader className="sticky top-0 z-10 bg-muted">
                        <TableRow>
                            {[
                                { label: "Name" },
                                { label: "Verification" },
                                { label: "Linked Accounts" },
                                { label: "Role" },
                                { label: "Status" },
                                { label: "Last Sign In" },
                                { label: "Created At" },
                                { label: "Actions", className: "w-[80px]" }
                            ].map((col) => (
                                <TableHead
                                    key={col.label}
                                    className={[
                                        col.className,
                                        "px-4 py-3 font-medium text-muted-foreground text-xs"
                                    ]
                                        .filter(Boolean)
                                        .join(" ")}
                                >
                                    {col.label}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading
                            ? Array.from({ length: 3 }).map((_, index) => (
                                  <TableRow key={index}>
                                      <TableCell className="px-4 py-3">
                                          <div className="flex items-center gap-4">
                                              <Skeleton className="h-10 w-10 rounded-full" />
                                              <div className="space-y-2">
                                                  <Skeleton className="h-4 w-[120px]" />
                                                  <Skeleton className="h-3 w-[160px]" />
                                              </div>
                                          </div>
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          <Skeleton className="h-6 w-[80px]" />
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          <div className="flex -space-x-2">
                                              {Array.from({ length: 2 }).map(
                                                  (_, i) => (
                                                      <Skeleton
                                                          key={i}
                                                          className="h-8 w-8 rounded-full"
                                                      />
                                                  )
                                              )}
                                          </div>
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          <Skeleton className="h-6 w-[60px]" />
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          <Skeleton className="h-4 w-[140px]" />
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          <Skeleton className="h-4 w-[140px]" />
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          <Skeleton className="h-8 w-8 rounded-md" />
                                      </TableCell>
                                  </TableRow>
                              ))
                            : users.map((user: UserWithDetails) => (
                                  <TableRow key={user.id}>
                                      <TableCell className="px-4 py-3">
                                          <div className="flex items-center gap-4">
                                              <Avatar>
                                                  <AvatarImage
                                                      src={user.avatarUrl}
                                                      alt={user.name}
                                                  />
                                                  <AvatarFallback className="text-xs">
                                                      {user.name
                                                          .substring(0, 2)
                                                          .toUpperCase()}
                                                  </AvatarFallback>
                                              </Avatar>
                                              <div className="flex flex-col">
                                                  <span className="font-medium text-foreground text-sm">
                                                      {user.name}
                                                  </span>
                                                  <span className="text-muted-foreground text-xs">
                                                      {user.email.replace(
                                                          /^[^@]+/,
                                                          (match) =>
                                                              "*".repeat(
                                                                  match.length
                                                              )
                                                      )}
                                                  </span>
                                              </div>
                                          </div>
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          {user.verified ? (
                                              <Badge
                                                  variant="outline"
                                                  className="flex items-center gap-1 border-green-200 bg-green-50 px-2 py-1 text-green-700 text-xs dark:border-green-700 dark:bg-green-900 dark:text-green-200"
                                              >
                                                  <CheckCircle className="h-3 w-3" />
                                                  Verified
                                              </Badge>
                                          ) : (
                                              <Badge
                                                  variant="outline"
                                                  className="flex items-center gap-1 border-yellow-200 bg-yellow-50 px-2 py-1 text-xs text-yellow-700 dark:border-yellow-700 dark:bg-yellow-900 dark:text-yellow-200"
                                              >
                                                  <XCircle className="h-3 w-3" />
                                                  Unverified
                                              </Badge>
                                          )}
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          <div className="flex -space-x-2">
                                              {user.accounts.map((account) => (
                                                  <div
                                                      key={account}
                                                      className="rounded-full bg-muted p-1.5 text-muted-foreground dark:bg-neutral-700"
                                                      title={account}
                                                  >
                                                      {getAccountIcon(account)}
                                                  </div>
                                              ))}
                                          </div>
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          <Badge
                                              variant="outline"
                                              className={`flex items-center gap-1 px-2 py-1 text-xs ${
                                                  user.role === "admin"
                                                      ? "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-700 dark:bg-purple-900 dark:text-purple-200"
                                                      : "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-700 dark:bg-blue-900 dark:text-blue-200"
                                              }`}
                                          >
                                              {user.role === "admin" ? (
                                                  <Shield className="h-3 w-3" />
                                              ) : user.role === "owner" ? (
                                                  <Shield className="h-3 w-3" />
                                              ) : (
                                                  <User className="h-3 w-3" />
                                              )}
                                              {user.role
                                                  ? user.role
                                                        .charAt(0)
                                                        .toUpperCase() +
                                                    user.role.slice(1)
                                                  : "User"}
                                          </Badge>
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          {user.banned ? (
                                              <div className="flex flex-col gap-1">
                                                  <Tooltip>
                                                      <TooltipTrigger asChild>
                                                          <Badge
                                                              variant="destructive"
                                                              className="flex cursor-help items-center gap-1 px-2 py-1 text-xs"
                                                          >
                                                              <Ban className="h-3 w-3" />
                                                              Banned
                                                          </Badge>
                                                      </TooltipTrigger>
                                                      {user.banReason && (
                                                          <TooltipContent>
                                                              Reason:{" "}
                                                              {user.banReason}
                                                          </TooltipContent>
                                                      )}
                                                  </Tooltip>
                                                  {user.banExpires && (
                                                      <span className="text-muted-foreground text-xs">
                                                          Expires:{" "}
                                                          {format(
                                                              user.banExpires,
                                                              "MMM d, yyyy"
                                                          )}
                                                      </span>
                                                  )}
                                              </div>
                                          ) : (
                                              <Badge
                                                  variant="outline"
                                                  className="flex items-center gap-1 border-green-200 bg-green-50 px-2 py-1 text-green-700 text-xs dark:border-green-700 dark:bg-green-900 dark:text-green-200"
                                              >
                                                  <Check className="h-3 w-3" />
                                                  Active
                                              </Badge>
                                          )}
                                      </TableCell>
                                      <TableCell className="px-4 py-3 text-muted-foreground text-xs">
                                          {user.lastSignIn
                                              ? format(
                                                    user.lastSignIn,
                                                    "MMM d, yyyy 'at' h:mm a"
                                                )
                                              : "Never"}
                                      </TableCell>
                                      <TableCell className="px-4 py-3 text-muted-foreground text-xs">
                                          {format(
                                              user.createdAt,
                                              "MMM d, yyyy 'at' h:mm a"
                                          )}
                                      </TableCell>
                                      <TableCell className="px-4 py-3">
                                          <UserActions
                                              user={user}
                                              onActionComplete={
                                                  handleActionComplete
                                              }
                                          />
                                      </TableCell>
                                  </TableRow>
                              ))}
                    </TableBody>
                </Table>
            </div>
            <div className="flex items-center justify-between px-4 py-1">
                <div className="text-muted-foreground text-sm">
                    Showing {users.length} of {total} users
                </div>
                {renderPagination()}
            </div>
            <UserAddDialog
                isOpen={isAddDialogOpen}
                onClose={() => setIsAddDialogOpen(false)}
                onSuccess={() => mutate()}
            />
        </div>
    )
}
