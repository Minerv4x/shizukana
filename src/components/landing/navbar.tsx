"use client"

import { LogOut, Shield, User } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { NAV_LINKS } from "@/app/constants/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { ModeToggle } from "@/components/ui/toggle-theme"
import { authClient } from "@/lib/auth-client"

const Navbar = () => {
    const { signOut, useSession } = authClient
    const { data: session } = useSession()

    const role = session?.user?.role ?? ""

    const isAdmin = ["admin", "owner"].includes(role)
    const isOwner = role === "owner"

    return (
        <nav className="sticky top-0 z-50 w-full border-border/40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Logo/Brand */}
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="rounded-lg">
                            <Image
                                src="/favicon.ico"
                                alt="Shizukana"
                                width={24}
                                height={24}
                                className="h-6 w-6 rounded-2xl object-contain"
                            />
                        </div>
                        <span className="font-bold text-xl">Shizukana</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden items-center gap-2 md:flex">
                        {NAV_LINKS.map((link) => (
                            <Link key={link.href} href={link.href}>
                                <Button variant="ghost" size="sm">
                                    {link.label}
                                </Button>
                            </Link>
                        ))}
                    </div>
                    {/*{session && (
            <div className="hidden items-center gap-4 md:flex">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  Dashboard
                </Button>
              </Link>
            </div>
          )}*/}
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-4">
                    {!session ? (
                        <div className="flex items-center gap-2">
                            <Link href="/auth/register">
                                <Button variant="ghost" size="sm">
                                    Sign Up
                                </Button>
                            </Link>
                            <Link href="/auth/login">
                                <Button size="sm">Sign In</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            {/* Admin Badge */}
                            {isOwner ? (
                                <Badge
                                    variant="secondary"
                                    className="hidden items-center gap-1 sm:flex"
                                >
                                    <Shield className="h-3 w-3" />
                                    Owner
                                </Badge>
                            ) : isAdmin ? (
                                <Badge
                                    variant="secondary"
                                    className="hidden items-center gap-1 sm:flex"
                                >
                                    <Shield className="h-3 w-3" />
                                    Admin
                                </Badge>
                            ) : null}

                            {/* User Menu */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        className="relative h-8 w-8 rounded-full"
                                    >
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage
                                                src={session.user.image || ""}
                                                alt={session.user.name || ""}
                                            />
                                            <AvatarFallback className="text-xs">
                                                {session.user.name
                                                    ?.charAt(0)
                                                    ?.toUpperCase() ||
                                                    session.user.email
                                                        ?.charAt(0)
                                                        ?.toUpperCase() ||
                                                    "U"}
                                            </AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    className="w-56"
                                    align="end"
                                    forceMount
                                >
                                    <DropdownMenuLabel className="font-normal">
                                        <div className="flex flex-col space-y-1">
                                            <p className="font-medium text-sm leading-none">
                                                {session.user.name || "User"}
                                            </p>
                                            <p className="text-muted-foreground text-xs leading-none">
                                                {session.user.email
                                                    ? session.user.email.replace(
                                                          /^[^@]+/,
                                                          "***"
                                                      )
                                                    : ""}
                                            </p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />

                                    <DropdownMenuItem asChild>
                                        <Link
                                            href="/dashboard"
                                            className="cursor-pointer"
                                        >
                                            <User className="mr-2 h-4 w-4" />
                                            Dashboard
                                        </Link>
                                    </DropdownMenuItem>

                                    {/* Admin Panel Link - Only show for admin users */}
                                    {isAdmin && (
                                        <DropdownMenuItem asChild>
                                            <Link
                                                href="/admin"
                                                className="cursor-pointer"
                                            >
                                                <Shield className="mr-2 h-4 w-4" />
                                                Admin Panel
                                            </Link>
                                        </DropdownMenuItem>
                                    )}

                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        onClick={() => signOut()}
                                        className="cursor-pointer text-destructive focus:text-destructive"
                                    >
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Sign Out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    )}
                    <ModeToggle />
                </div>
            </div>
        </nav>
    )
}

export default Navbar
