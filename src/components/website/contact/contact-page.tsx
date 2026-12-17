import {
	ArrowDownRight,
	ArrowUpRight,
	Calendar,
	Check,
	Clock,
	HelpCircle,
	Mail,
	MapPin,
	Phone,
	ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/website/contact/contact-form";
import { KathmanduStudioTime } from "@/components/website/contact/local-time";
import {
	contact,
	contactFaqs,
	contactSteps,
	teamLeads,
} from "@/data/website/contact";

export function ContactPage({ available }: { available: boolean }) {
	return (
		<main className="relative isolate z-10 bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
			{/* Hero Section */}
			<section
				aria-labelledby="contact-hero-title"
				className="relative border-border/70 border-b bg-gradient-to-b from-surface-muted/80 to-background py-16 sm:py-24"
			>
				<div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
					{/* Breadcrumb */}
					<nav
						aria-label="Breadcrumb"
						className="mb-8 flex items-center gap-2 text-muted-foreground text-xs sm:text-sm"
					>
						<Link
							className="transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
							href="/"
						>
							Home
						</Link>
						<span aria-hidden="true">/</span>
						<span aria-current="page" className="font-medium text-foreground">
							Contact
						</span>
					</nav>

					<div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
						<div>
							{/* Live Status Badge */}
							<div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-default px-3 py-1 text-xs shadow-xs">
								<span className="relative flex size-2">
									<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
									<span className="relative inline-flex size-2 rounded-full bg-secondary" />
								</span>
								<span className="font-semibold text-foreground uppercase tracking-wide">
									Accepting New Client Engagements · Q2 / Q3
								</span>
							</div>

							<h1
								className="mt-6 font-bold font-display text-4xl text-foreground leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
								id="contact-hero-title"
							>
								Let’s build something extraordinary together.
							</h1>

							<p className="mt-6 max-w-2xl text-base text-muted-foreground leading-relaxed sm:text-xl sm:leading-8">
								Websites, software engineering, search, marketing, and creative
								production — united in one dedicated team with your business
								growth at the centre.
							</p>

							{/* Hero Highlights */}
							<div className="mt-8 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
								<div className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-default px-3 py-1.5 text-muted-foreground">
									<Clock className="size-4 text-primary" />
									<span>Guaranteed response under 24h</span>
								</div>
								<div className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-default px-3 py-1.5 text-muted-foreground">
									<ShieldCheck className="size-4 text-secondary" />
									<span>Direct consultation with lead directors</span>
								</div>
								<KathmanduStudioTime />
							</div>
						</div>

						{/* Quick Direct Link Box */}
						<div className="rounded-2xl border border-border/80 bg-surface-default p-6 shadow-xs lg:p-8">
							<p className="font-semibold text-primary text-xs uppercase tracking-wider">
								Prefer direct scheduling?
							</p>
							<h3 className="mt-1 font-bold font-display text-foreground text-xl sm:text-2xl">
								Book a 20-min intro call
							</h3>
							<p className="mt-2 text-muted-foreground text-xs leading-relaxed sm:text-sm">
								Skip the form and pick a time directly on our leads' calendar
								for a free exploratory chat.
							</p>
							<a
								className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-none bg-foreground px-6 font-semibold text-background text-sm transition-all hover:bg-primary hover:text-primary-foreground"
								href={contact.calendarUrl}
								rel="noopener noreferrer"
								target="_blank"
							>
								<Calendar className="size-4" />
								<span>Open Calendar Availability</span>
								<ArrowUpRight className="size-4" />
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* Main Grid: Info Aside + Inquiry Form */}
			<section
				aria-label="Contact options and inquiry form"
				className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
			>
				<div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
					{/* Left Column: Direct Info & Trust Anchors */}
					<aside className="space-y-12">
						<div>
							<div className="flex items-start justify-between gap-4">
								<h2 className="font-bold font-display text-3xl text-foreground tracking-[-0.025em] sm:text-4xl">
									Good work starts with a clear conversation.
								</h2>
								<ArrowDownRight
									aria-hidden="true"
									className="mt-1 size-10 shrink-0 text-primary"
								/>
							</div>
							<p className="mt-4 text-muted-foreground leading-relaxed">
								Not sure where to begin? Share your goals, what’s holding your
								business back, or the outcome you want to see. We’ll help you
								frame the scope.
							</p>
						</div>

						{/* Direct Contact Methods */}
						<div className="space-y-4">
							<h3 className="font-semibold text-muted-foreground text-xs uppercase tracking-wider">
								The Direct Lines
							</h3>
							<div className="grid gap-3">
								<div className="flex items-center justify-between rounded-xl border border-border/90 bg-surface-default p-4 transition-all hover:border-primary">
									<div className="flex items-center gap-3.5">
										<div className="grid size-10 place-items-center rounded-lg border border-border bg-surface-muted text-primary">
											<Mail className="size-5" />
										</div>
										<div>
											<p className="text-muted-foreground text-xs">
												Email us directly
											</p>
											<a
												className="font-semibold text-foreground text-sm hover:text-primary hover:underline sm:text-base"
												href={`mailto:${contact.email}`}
											>
												{contact.email}
											</a>
										</div>
									</div>
									<span className="rounded-full bg-primary/10 px-2.5 py-1 font-medium text-primary text-xs">
										&lt; 24h reply
									</span>
								</div>

								<div className="flex items-center justify-between rounded-xl border border-border/90 bg-surface-default p-4 transition-all hover:border-primary">
									<div className="flex items-center gap-3.5">
										<div className="grid size-10 place-items-center rounded-lg border border-border bg-surface-muted text-primary">
											<Phone className="size-5" />
										</div>
										<div>
											<p className="text-muted-foreground text-xs">
												Phone & WhatsApp
											</p>
											<a
												className="font-semibold text-foreground text-sm hover:text-primary hover:underline sm:text-base"
												href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
											>
												{contact.phone}
											</a>
										</div>
									</div>
									<span className="rounded-full bg-surface-muted px-2.5 py-1 font-medium text-muted-foreground text-xs">
										Direct line
									</span>
								</div>
							</div>
						</div>

						{/* Team Leads Human Touch */}
						<div className="rounded-2xl border border-border/90 bg-surface-default p-6 shadow-xs">
							<h3 className="font-bold font-display text-foreground text-xl">
								You’ll speak directly with our directors
							</h3>
							<p className="mt-2 text-muted-foreground text-xs leading-relaxed sm:text-sm">
								No junior sales reps or middlemen. Your first call is with the
								discipline leads who will architect, design, and direct your
								work.
							</p>
							<div className="mt-5 space-y-3.5 border-border border-t pt-5">
								{teamLeads.map((lead) => (
									<div className="flex items-center gap-3" key={lead.name}>
										<div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-border">
											<Image
												alt={lead.name}
												className="object-cover"
												fill
												sizes="40px"
												src={lead.avatar}
											/>
										</div>
										<div className="min-w-0">
											<p className="truncate font-semibold text-foreground text-sm">
												{lead.name}
											</p>
											<p className="truncate text-muted-foreground text-xs">
												{lead.role}
											</p>
										</div>
									</div>
								))}
							</div>
						</div>

						{/* Location & Studio Card */}
						<div className="rounded-2xl border border-border/90 bg-surface-default p-6 shadow-xs">
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-2">
									<MapPin className="size-5 text-primary" />
									<h3 className="font-bold font-display text-foreground text-lg">
										{contact.locations[0]?.name}
									</h3>
								</div>
								<KathmanduStudioTime />
							</div>

							<p className="mt-3 text-muted-foreground text-sm">
								{contact.locations[0]?.address}
							</p>
							<p className="mt-1 font-mono text-muted-foreground text-xs">
								{contact.locations[0]?.hours}
							</p>

							{/* Embedded Map Frame */}
							<div className="mt-4 overflow-hidden rounded-xl border border-border/80">
								<iframe
									allowFullScreen
									className="h-48 w-full border-0 bg-surface-muted"
									loading="lazy"
									referrerPolicy="strict-origin-when-cross-origin"
									src={contact.locations[0]?.mapUrl}
									title={`Map: ${contact.locations[0]?.name}`}
								/>
							</div>

							<a
								className="mt-4 inline-flex items-center gap-2 font-semibold text-primary text-xs hover:underline"
								href={contact.locations[0]?.directionsUrl}
								rel="noopener noreferrer"
								target="_blank"
							>
								<span>Get directions via Google Maps</span>
								<ArrowUpRight className="size-3.5" />
							</a>
						</div>
					</aside>

					{/* Right Column: Interactive Form */}
					<div>
						<ContactForm available={available} />
					</div>
				</div>
			</section>

			{/* Process Steps: What Happens Next */}
			<section
				aria-labelledby="process-timeline-title"
				className="border-border/70 border-y bg-surface-muted/50 py-16 sm:py-24"
			>
				<div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
					<div className="max-w-2xl">
						<span className="font-semibold text-primary text-xs uppercase tracking-wider">
							Transparent Workflow
						</span>
						<h2
							className="mt-2 font-bold font-display text-3xl text-foreground tracking-[-0.025em] sm:text-4xl"
							id="process-timeline-title"
						>
							What happens after you reach out
						</h2>
						<p className="mt-3 text-muted-foreground text-sm leading-relaxed sm:text-base">
							We value momentum and clarity. Here is our exact onboarding
							process before any commitment.
						</p>
					</div>

					<div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{contactSteps.map((step) => (
							<div
								className="relative flex flex-col justify-between rounded-2xl border border-border/80 bg-surface-default p-6 shadow-xs sm:p-8"
								key={step.step}
							>
								<div>
									<div className="flex items-center justify-between">
										<span className="font-bold font-mono text-2xl text-primary">
											{step.step}
										</span>
										<span className="rounded-full border border-border/80 bg-surface-muted px-2.5 py-1 font-medium text-muted-foreground text-xs">
											{step.timeframe}
										</span>
									</div>
									<h3 className="mt-6 font-bold font-display text-foreground text-xl">
										{step.title}
									</h3>
									<p className="mt-3 text-muted-foreground text-sm leading-relaxed">
										{step.description}
									</p>
								</div>
								<div className="mt-6 flex items-center gap-2 border-border/60 border-t pt-4 font-medium text-foreground text-xs">
									<Check className="size-4 stroke-[2.5] text-secondary" />
									<span>Zero obligation exploratory phase</span>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Pre-Project FAQ Section */}
			<section
				aria-labelledby="faq-title"
				className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
			>
				<div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
					<div>
						<div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-muted px-3 py-1 font-medium text-muted-foreground text-xs">
							<HelpCircle className="size-3.5 text-primary" />
							<span>Frequently Asked Questions</span>
						</div>
						<h2
							className="mt-4 font-bold font-display text-3xl text-foreground tracking-[-0.025em] sm:text-4xl"
							id="faq-title"
						>
							Frequently asked questions
						</h2>
						<p className="mt-4 text-muted-foreground text-sm leading-relaxed sm:text-base">
							Quick answers about project kickoffs, engagement models, time
							zones, and ownership.
						</p>
						<div className="mt-6 rounded-xl border border-border/80 bg-surface-muted p-5">
							<p className="font-semibold text-foreground text-sm">
								Have a custom requirement?
							</p>
							<p className="mt-1 text-muted-foreground text-xs leading-relaxed">
								We frequently tailor multi-quarter roadmaps for growing
								companies. Write directly to{" "}
								<a
									className="font-medium text-primary underline underline-offset-4"
									href={`mailto:${contact.email}`}
								>
									{contact.email}
								</a>
								.
							</p>
						</div>
					</div>

					<div className="space-y-4">
						{contactFaqs.map((faq, idx) => (
							<div
								className="rounded-xl border border-border/80 bg-surface-default p-6 shadow-xs transition-colors hover:border-border-strong"
								key={faq.question}
							>
								<div className="flex items-start gap-3">
									<span className="mt-1 font-bold font-mono text-primary text-xs">
										0{idx + 1}
									</span>
									<div>
										<h3 className="font-bold font-display text-foreground text-lg sm:text-xl">
											{faq.question}
										</h3>
										<p className="mt-3 text-muted-foreground text-sm leading-relaxed sm:text-base">
											{faq.answer}
										</p>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
