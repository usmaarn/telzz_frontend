import {Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle} from "@/components/ui/empty.tsx";
import {Rocket} from "lucide-react";
import {Field, FieldContent, FieldDescription, FieldError} from "@/components/ui/field.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import {toast} from "sonner";
import AppLogo from "@/components/AppLogo.tsx";

export default function Home() {

    const form = useForm({
        resolver: zodResolver(z.object({
            email: z.email().nonempty(),
        }))
    })

    const submit = (values: object) => {
        console.log(values);
        toast.success("Thank you for joining our waitlist.")
    }

    const error = form.formState.errors.email?.message;

    return (
        <div className="w-screen h-screen text-muted-foreground flex items-center justify-center relative">
            <AppLogo className="mb-8 text-xl font-medium absolute top-5 left-5" />
            <Empty>
                <EmptyHeader>
                    <EmptyMedia>
                        <Rocket size={60} strokeWidth={1} />
                    </EmptyMedia>
                    <EmptyTitle className="uppercase text-3xl font-light">coming soon</EmptyTitle>
                    <EmptyDescription>
                        Building the next generation of technology.
                    </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                    <form onSubmit={form.handleSubmit(submit)} className="w-full">
                        <Field data-invalid={!!error}>
                            <FieldContent>
                                <Input
                                    aria-invalid={!!error}
                                    {...form.register("email")}
                                    className="h-11"
                                    placeholder="Enter email address"
                                />
                                {error && <FieldError className="text-left">{error}</FieldError>}
                                <Button size="lg">Join Waitlist</Button>
                            </FieldContent>
                            <FieldDescription>Get notified when we launch</FieldDescription>
                        </Field>
                    </form>
                </EmptyContent>
                <p>© 2025 Telzz. All rights reserved.</p>
            </Empty>
        </div>
    )
}
