"use client";

import { Button } from "@/components/shadcnui/button";
import { toast } from "@/components/shadcnui/toast";

export default function ToastButton() {
  return (
    <Button
      variant="secondary"
      size="lg"
      onClick={() =>
        toast.add({ title: "Hello there 👋🏻", description: "Happy to see you." })
      }>
      Show a toast
    </Button>
  );
}
