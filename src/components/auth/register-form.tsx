"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { Controller, useForm } from "react-hook-form"
import { registerUser } from "@/app/auth/register/action"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { registerSchema } from "@/lib/schemas"
import { FormError, FormSuccess } from "../ui/form-messages"
import PasswordInput from "./password-input"

const RegisterForm = () => {
    const [formState, setFormState] = React.useState<{
        success?: string
        error?: string
    }>({})

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        control
    } = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: { name: "", email: "", password: "" }
    })

    const onSubmit = async (
        data: import("../../lib/schemas").RegisterSchema
    ) => {
        setFormState({})
        const result = await registerUser(data)
        if (result.success) {
            setFormState({ success: result.success.reason })
        } else if (result.error) {
            setFormState({ error: result.error.reason })
        }
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex w-full flex-col gap-5"
        >
            <FormSuccess message={formState.success || ""} />
            <FormError message={formState.error || ""} />
            <div className="flex flex-col gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    {...register("name")}
                />
                {errors.name && (
                    <span className="text-red-500 text-xs">
                        {errors.name.message}
                    </span>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    {...register("email")}
                />
                {errors.email && (
                    <span className="text-red-500 text-xs">
                        {errors.email.message}
                    </span>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <Label htmlFor="password">Password</Label>
                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                        <PasswordInput
                            value={field.value}
                            onChange={field.onChange}
                            id="password"
                        />
                    )}
                />
                {errors.password && (
                    <span className="text-red-500 text-xs">
                        {errors.password.message}
                    </span>
                )}
            </div>
            <Button
                type="submit"
                className="mt-2 w-full"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Registering..." : "Register"}
            </Button>
        </form>
    )
}

export default RegisterForm
