"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
	ArrowUpRight,
	Calendar,
	Check,
	CheckCircle2,
	Clock,
	MessageSquare,
	Sparkles,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
	Field,
	FieldGroup,
	FieldLegend,
	FieldSet,
} from "@/components/ui/field";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
	budgetOptions,
	contact,
	timelineOptions,
} from "@/data/website/contact";
import { serviceOfferings } from "@/data/website/services";
import { cn } from "@/lib/utils";
import { type ContactInput, contactSchema } from "@/lib/validation/contact";
import { api } from "@/trpc/react";

const defaultValues: ContactInput = {
	name: "",
	email: "",
	company: "",
	phone: "",
	services: [],
	budget: "",
	timeline: "",
	message: "",
	website: "",
};

const textFields = [
	{
		name: "name" as const,
		label: "Your name",
		type: "text",
		autoComplete: "name",
		placeholder: "Full name",
		maxLength: 100,
		required: true,
	},
	{
		name: "email" as const,
		label: "Work email",
		type: "email",
		autoComplete: "email",
		placeholder: "you@company.com",
		maxLength: 254,
		required: true,
	},
	{
		name: "company" as const,
		label: "Company / Organization",
		type: "text",
		autoComplete: "organization",
		placeholder: "Your business name",
		maxLength: 150,
		required: false,
	},
	{
		name: "phone" as const,
		label: "Phone / WhatsApp",
		type: "tel",
		autoComplete: "tel",
		placeholder: "+1 or +977...",
		maxLength: 40,
		required: false,
	},
];

export function ContactForm({ available }: { available: boolean }) {
	const [submittedData, setSubmittedData] = useState<ContactInput | null>(null);

	const form = useForm<ContactInput>({
		resolver: zodResolver(contactSchema),
		defaultValues,
	});

	const mutation = api.contact.submit.useMutation({ retry: false });

	async function onSubmit(values: ContactInput) {
		if (mutation.isPending) return;
		try {
			await mutation.mutateAsync(values);
			setSubmittedData(values);
			form.reset(defaultValues);
		} catch {
			// Error is captured in mutation.error and displayed inline
		}
	}

	const messageValue = form.watch("message") || "";

	return (
		<div className="rounded-2xl border border-border/80 bg-surface-default p-6 shadow-sm sm:p-10 lg:p-12">
			{/* Form Header */}
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-medium text-primary text-xs">
						<Sparkles className="size-3.5" />
						<span>Project Enquiry</span>
					</div>
					<h2
						className="mt-3 font-bold font-display text-3xl text-foreground tracking-[-0.025em] sm:text-4xl"
						id="enquiry-title"
					>
						Tell us about your project
					</h2>
				</div>
				<a
					className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 font-medium text-muted-foreground text-xs transition-all hover:border-primary hover:text-foreground hover:shadow-sm"
					href={contact.calendarUrl}
					rel="noopener noreferrer"
					target="_blank"
				>
					<Calendar className="size-4 text-primary" />
					<span>Prefer a call? Book 20 min</span>
					<ArrowUpRight className="size-3.5" />
				</a>
			</div>

			<p className="mt-2 text-muted-foreground text-sm leading-relaxed sm:text-base">
				Whether you have a fully scoped brief or an early initiative, share
				where you want to go. We’ll connect the right disciplines.
			</p>

			{/* Success State */}
			{mutation.isSuccess && (
				<div
					className="mt-8 rounded-xl border border-success/30 bg-success-subtle/50 p-6 sm:p-8"
					role="status"
				>
					<div className="flex items-start gap-4">
						<div className="grid size-10 shrink-0 place-items-center rounded-full bg-success text-success-foreground">
							<CheckCircle2 className="size-6" />
						</div>
						<div className="space-y-2">
							<h3 className="font-bold font-display text-foreground text-xl">
								Enquiry received. Thank you!
							</h3>
							<p className="text-muted-foreground text-sm leading-relaxed">
								{submittedData?.name
									? `Thank you, ${submittedData.name}. `
									: ""}
								Our leads are reviewing your details. We will respond directly
								to{" "}
								<span className="font-semibold text-foreground">
									{submittedData?.email || "your email"}
								</span>{" "}
								within 24 hours.
							</p>
							<div className="pt-3">
								<Button
									className="rounded-md border-border text-xs"
									onClick={() => mutation.reset()}
									size="sm"
									variant="outline"
								>
									Send another message
								</Button>
							</div>
						</div>
					</div>
				</div>
			)}

			{!mutation.isSuccess && (
				<Form {...form}>
					<form
						aria-labelledby="enquiry-title"
						className="mt-8 space-y-8"
						noValidate
						onSubmit={form.handleSubmit(onSubmit)}
					>
						<FieldGroup className="space-y-8">
							{/* 1. Services Selection */}
							<FormField
								control={form.control}
								name="services"
								render={({ field, fieldState }) => (
									<FormItem>
										<FieldSet
											aria-describedby={
												fieldState.error ? "services-error" : "services-hint"
											}
										>
											<div className="flex items-center justify-between">
												<FieldLegend className="font-semibold text-foreground text-sm sm:text-base">
													1. What capabilities do you need?
												</FieldLegend>
												<span className="font-normal text-muted-foreground text-xs">
													(Select all that apply)
												</span>
											</div>
											<div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3">
												{serviceOfferings.map((service) => {
													const isChecked = field.value.includes(service.id);
													return (
														<label
															className={cn(
																"group relative flex cursor-pointer select-none flex-col justify-between rounded-xl border p-3.5 transition-all",
																isChecked
																	? "border-primary bg-primary/5 shadow-xs ring-1 ring-primary/40"
																	: "border-border/90 bg-background hover:border-primary/50 hover:bg-surface-hover/70",
															)}
															htmlFor={`contact-service-${service.id}`}
															key={service.id}
														>
															<div className="flex items-center justify-between gap-2">
																<span
																	className={cn(
																		"font-medium text-sm transition-colors",
																		isChecked
																			? "font-semibold text-primary"
																			: "text-foreground group-hover:text-primary",
																	)}
																>
																	{service.title}
																</span>
																<div
																	className={cn(
																		"grid size-5 place-items-center rounded-md border transition-all",
																		isChecked
																			? "border-primary bg-primary text-primary-foreground"
																			: "border-border/80 bg-background group-hover:border-primary/50",
																	)}
																>
																	{isChecked && (
																		<Check className="size-3.5 stroke-[2.5]" />
																	)}
																</div>
															</div>
															<p className="mt-1 line-clamp-2 text-muted-foreground text-xs leading-normal">
																{service.work.join(" · ")}
															</p>
															<input
																checked={isChecked}
																className="sr-only"
																id={`contact-service-${service.id}`}
																onChange={(e) => {
																	const checked = e.target.checked;
																	field.onChange(
																		checked
																			? [...field.value, service.id]
																			: field.value.filter(
																					(id) => id !== service.id,
																				),
																	);
																}}
																type="checkbox"
															/>
														</label>
													);
												})}
											</div>
											{fieldState.error && (
												<p
													className="mt-2 text-destructive text-sm"
													id="services-error"
												>
													{fieldState.error.message}
												</p>
											)}
										</FieldSet>
									</FormItem>
								)}
							/>

							{/* 2. Budget Selection */}
							<FormField
								control={form.control}
								name="budget"
								render={({ field }) => (
									<FormItem>
										<FieldSet>
											<div className="flex items-center justify-between">
												<FieldLegend className="font-semibold text-foreground text-sm sm:text-base">
													2. Approximate project budget
												</FieldLegend>
												<span className="font-normal text-muted-foreground text-xs">
													(Optional)
												</span>
											</div>
											<div className="mt-3 flex flex-wrap gap-2">
												{budgetOptions.map((opt) => {
													const isSelected = field.value === opt.label;
													return (
														<button
															className={cn(
																"flex items-center gap-2 rounded-lg border px-3.5 py-2 font-medium text-xs transition-all sm:text-sm",
																isSelected
																	? "border-primary bg-primary text-primary-foreground shadow-xs"
																	: "border-border/90 bg-background text-foreground hover:border-primary/50 hover:bg-surface-hover",
															)}
															key={opt.id}
															onClick={() =>
																field.onChange(isSelected ? "" : opt.label)
															}
															type="button"
														>
															<span>{opt.label}</span>
															{isSelected && <Check className="size-3.5" />}
														</button>
													);
												})}
											</div>
										</FieldSet>
									</FormItem>
								)}
							/>

							{/* 3. Timeline Selection */}
							<FormField
								control={form.control}
								name="timeline"
								render={({ field }) => (
									<FormItem>
										<FieldSet>
											<div className="flex items-center justify-between">
												<FieldLegend className="font-semibold text-foreground text-sm sm:text-base">
													3. Target start timeline
												</FieldLegend>
												<span className="font-normal text-muted-foreground text-xs">
													(Optional)
												</span>
											</div>
											<div className="mt-3 flex flex-wrap gap-2">
												{timelineOptions.map((opt) => {
													const isSelected = field.value === opt.label;
													return (
														<button
															className={cn(
																"flex items-center gap-2 rounded-lg border px-3.5 py-2 font-medium text-xs transition-all sm:text-sm",
																isSelected
																	? "border-primary bg-primary text-primary-foreground shadow-xs"
																	: "border-border/90 bg-background text-foreground hover:border-primary/50 hover:bg-surface-hover",
															)}
															key={opt.id}
															onClick={() =>
																field.onChange(isSelected ? "" : opt.label)
															}
															type="button"
														>
															<Clock className="size-3.5 opacity-70" />
															<span>{opt.label}</span>
															{isSelected && <Check className="size-3.5" />}
														</button>
													);
												})}
											</div>
										</FieldSet>
									</FormItem>
								)}
							/>

							{/* 4. Contact Fields (Name, Email, Company, Phone) */}
							<div className="space-y-3">
								<h3 className="font-semibold text-foreground text-sm sm:text-base">
									4. Contact & Business Details
								</h3>
								<div className="grid gap-4 sm:grid-cols-2">
									{textFields.map((item) => (
										<FormField
											control={form.control}
											key={item.name}
											name={item.name}
											render={({ field }) => (
												<FormItem>
													<Field>
														<FormLabel className="font-medium text-foreground text-xs">
															{item.label}
															{!item.required && (
																<span className="ml-1 font-normal text-muted-foreground">
																	(optional)
																</span>
															)}
														</FormLabel>
														<FormControl>
															<Input
																{...field}
																autoComplete={item.autoComplete}
																className="h-11 rounded-lg border border-border/90 bg-background px-3.5 text-sm shadow-none transition-colors hover:border-border-strong focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
																maxLength={item.maxLength}
																placeholder={item.placeholder}
																required={item.required}
																type={item.type}
															/>
														</FormControl>
														<FormMessage className="text-destructive text-xs" />
													</Field>
												</FormItem>
											)}
										/>
									))}
								</div>
							</div>

							{/* 5. Message Textarea */}
							<FormField
								control={form.control}
								name="message"
								render={({ field }) => (
									<FormItem>
										<Field>
											<div className="flex items-center justify-between">
												<FormLabel className="font-semibold text-foreground text-sm sm:text-base">
													5. What would you like to achieve?
												</FormLabel>
												<span className="text-muted-foreground text-xs">
													{messageValue.length} / 5000 chars
												</span>
											</div>
											<FormControl>
												<Textarea
													{...field}
													className="min-h-36 resize-y rounded-xl border border-border/90 bg-background p-3.5 text-sm leading-relaxed shadow-none transition-colors hover:border-border-strong focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 sm:text-base"
													maxLength={5000}
													placeholder="Share your goals, current bottlenecks, or project vision. What does success look like for your business?"
													required
												/>
											</FormControl>
											<FormMessage className="text-destructive text-xs" />
										</Field>
									</FormItem>
								)}
							/>

							{/* Anti-spam honeypot */}
							<div aria-hidden="true" hidden>
								<label htmlFor="contact-website">Leave this empty</label>
								<input
									autoComplete="off"
									id="contact-website"
									tabIndex={-1}
									{...form.register("website")}
								/>
							</div>

							{/* Error Announcement */}
							{mutation.isError && (
								<div
									className="rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-destructive text-sm leading-relaxed"
									role="alert"
								>
									{mutation.error.message}
								</div>
							)}

							{/* Actions & Commitments */}
							<div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
								<Button
									className="h-12 w-full rounded-none px-8 font-semibold text-base shadow-none transition-all hover:translate-y-[-1px] sm:w-auto"
									disabled={
										!available ||
										form.formState.isSubmitting ||
										mutation.isPending
									}
									type="submit"
								>
									{form.formState.isSubmitting || mutation.isPending ? (
										<span>Transmitting enquiry…</span>
									) : (
										<>
											<span>Send project enquiry</span>
											<ArrowUpRight aria-hidden="true" className="size-4" />
										</>
									)}
								</Button>

								<div className="flex items-center gap-2 text-muted-foreground text-xs">
									<MessageSquare className="size-4 shrink-0 text-primary" />
									<span>Guaranteed response within 24 hours</span>
								</div>
							</div>
						</FieldGroup>
					</form>
				</Form>
			)}
		</div>
	);
}
