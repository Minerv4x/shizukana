import { Code, Mail, Settings, Shield, Users } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card"

const DashboardPage = () => {
    const techStack = [
        "Next.js 15",
        "Better Auth",
        "PostgreSQL",
        "Drizzle ORM",
        "Tailwind CSS",
        "Radix UI",
        "TypeScript",
        "React Hook Form",
        "Zod"
    ]

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto max-w-6xl px-4 py-8">
                {/* Quick Actions */}
                <Card className="mb-12">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Settings className="h-5 w-5" />
                            Quick Actions
                        </CardTitle>
                        <CardDescription>
                            Get started with common tasks and explore the
                            template features
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <Button
                                variant="outline"
                                className="h-auto flex-col gap-2 p-4"
                                asChild
                            >
                                <Link href="/auth/register">
                                    <Users className="h-5 w-5" />
                                    <span>Create Account</span>
                                </Link>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-auto flex-col gap-2 p-4"
                                asChild
                            >
                                <Link href="/admin">
                                    <Shield className="h-5 w-5" />
                                    <span>Admin Panel</span>
                                </Link>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-auto flex-col gap-2 p-4"
                                asChild
                            >
                                <Link
                                    href="https://github.com/zexahq/better-auth-starter"
                                    target="_blank"
                                >
                                    <Code className="h-5 w-5" />
                                    <span>View Source</span>
                                </Link>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-auto flex-col gap-2 p-4"
                                asChild
                            >
                                <Link
                                    href="https://github.com/zexahq/better-auth-starter"
                                    target="_blank"
                                >
                                    <Mail className="h-5 w-5" />
                                    <span>Documentation</span>
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Tech Stack */}
                <Card>
                    <CardHeader>
                        <CardTitle>Tech Stack</CardTitle>
                        <CardDescription>
                            Built with modern technologies for performance,
                            security, and developer experience
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {techStack.map((tech, index) => (
                                <Badge
                                    key={index}
                                    variant="outline"
                                    className="px-3 py-1"
                                >
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Footer */}
                <div className="mt-12 border-border/50 border-t pt-8 text-center">
                    <p className="text-muted-foreground">
                        Built with ❤️ by{" "}
                        <Link
                            href=""
                            target="_blank"
                            className="font-medium text-primary hover:underline"
                        >
                            Minerva
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default DashboardPage
