import * as A from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = A.Root;

export const AccordionItem = ({ className, ...props }) => <A.Item className={cn("border-b", className)} {...props} />;

export const AccordionTrigger = ({ className, children, ...props }) => (
  <A.Header className="flex">
    <A.Trigger
      className={cn(
        "flex flex-1 items-center justify-between py-4 text-left text-sm font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" />
    </A.Trigger>
  </A.Header>
);

export const AccordionContent = ({ className, children, ...props }) => (
  <A.Content
    className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("pb-4 pt-0", className)}>{children}</div>
  </A.Content>
);
