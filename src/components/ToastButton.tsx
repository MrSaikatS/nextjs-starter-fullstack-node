"use client";

import { Button } from "@/components/shadcnui/button";
import { toast } from "@/components/shadcnui/toast";

const ToastButton = () => {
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
};

export default ToastButton;
