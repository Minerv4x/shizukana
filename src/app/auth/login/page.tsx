"use client"

import Link from "next/link"
import LoginForm from "@/components/auth/login-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { GoogleIcon } from "@/components/ui/icons"
import { signInWithGoogle } from "@/lib/auth-client"

const LoginPage = () => {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="flex w-full max-w-md flex-col items-center gap-6">
                <a
                    href="/"
                    className="flex items-center gap-2 self-center font-medium"
                >
                    <div className="flex h-6 w-6 items-center justify-center text-primary">
                        Shizukana
                    </div>
                </a>
                <Card className="w-full">
                    <CardContent className="flex flex-col gap-4 pt-6">
                        <LoginForm />
                        <div className="my-2 flex items-center">
                            <div className="h-px flex-1 bg-muted-foreground/30" />
                            <span className="mx-3 font-medium text-muted-foreground text-xs">
                                OR
                            </span>
                            <div className="h-px flex-1 bg-muted-foreground/30" />
                        </div>
                        <div className="flex w-full flex-row gap-2">
                            <Button
                                variant="outline"
                                className="flex w-full cursor-pointer items-center justify-center"
                                type="button"
                                onClick={signInWithGoogle}
                            >
                                <GoogleIcon className="mr-2" />
                                Google
                            </Button>
                            {/*<Button
                variant="outline"
                className="w-1/2 flex items-center justify-center cursor-pointer"
                type="button"
                onClick={signInWithGithub}
              >
                <GithubIcon className="mr-2" />
                GitHub
              </Button>*/}
                        </div>
                        <div className="mt-4 text-center text-sm">
                            Not registered?{" "}
                            <Link
                                href="/auth/register"
                                className="font-medium text-primary underline hover:no-underline"
                            >
                                Create an account
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

export default LoginPage
