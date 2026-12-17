import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Field({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			className={cn("group/field flex flex-col gap-2", className)}
			data-slot="field"
			{...props}
		/>
	);
}
export function FieldGroup({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			className={cn("flex flex-col gap-6", className)}
			data-slot="field-group"
			{...props}
		/>
	);
}
export function FieldSet({ className, ...props }: ComponentProps<"fieldset">) {
	return (
		<fieldset
			className={cn("flex flex-col gap-3", className)}
			data-slot="field-set"
			{...props}
		/>
	);
}
export function FieldLegend({ className, ...props }: ComponentProps<"legend">) {
	return (
		<legend
			className={cn("mb-3 font-medium text-sm", className)}
			data-slot="field-legend"
			{...props}
		/>
	);
}
