---
name: form-pattern
description: How to build forms with Zod schemas, React Hook Form, and the shadcn Field components
type: project
---

Every form uses a Zod schema, React Hook Form, and the shadcn `Field` components. Decided on 2026-12-29.

**Why:** The original reason was not recorded. The pattern keeps validation, error messages, and accessibility attributes the same in every form.

**How to apply:**

1. Put schemas in `src/lib/zodSchema.ts`. Create the file with the first schema. Export the schema and its type:

   ```ts
   import { z } from "zod";

   export const contactSchema = z.object({
     email: z.email({ error: "Enter a valid email address" }),
   });

   export type ContactValues = z.infer<typeof contactSchema>;
   ```

2. Build the form in a Client Component. Validate with `mode: "all"`, wrap each field in a `Controller`, and add `noValidate` so that Zod shows the errors instead of the browser. Disable the button and show a spinner while the form submits:

   ```tsx
   "use client";

   import { Button } from "@/components/shadcnui/button";
   import { Field, FieldError, FieldLabel } from "@/components/shadcnui/field";
   import { Input } from "@/components/shadcnui/input";
   import { contactSchema, type ContactValues } from "@/lib/zodSchema";
   import { zodResolver } from "@hookform/resolvers/zod";
   import { Loader2Icon, SendIcon } from "lucide-react";
   import { Controller, useForm } from "react-hook-form";

   const ContactForm = () => {
     const {
       handleSubmit,
       control,
       formState: { isSubmitting },
     } = useForm({
       resolver: zodResolver(contactSchema),
       defaultValues: { email: "" },
       mode: "all",
     });

     const onSubmit = async (values: ContactValues) => {
       // Call a Server Action with the values. Validate them there again.
     };

     return (
       <form
         onSubmit={handleSubmit(onSubmit)}
         noValidate>
         <Controller
           name="email"
           control={control}
           render={({ field, fieldState }) => (
             <Field data-invalid={fieldState.invalid}>
               <FieldLabel htmlFor={field.name}>Email</FieldLabel>
               <Input
                 {...field}
                 id={field.name}
                 type="email"
                 autoComplete="email"
                 aria-invalid={fieldState.invalid}
               />
               {fieldState.invalid && (
                 <FieldError errors={[fieldState.error]} />
               )}
             </Field>
           )}
         />

         <Button
           type="submit"
           disabled={isSubmitting}>
           {isSubmitting ?
             <Loader2Icon className="animate-spin" />
           : <SendIcon />}
           Send
         </Button>
       </form>
     );
   };

   export default ContactForm;
   ```
