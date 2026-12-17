import Link from "next/link";
import type { ReactNode } from "react";

type PageHeroProps = {
	title: string;
	description: string;
	breadcrumb?: string;
	visual?: ReactNode;
	action?: ReactNode;
};

export function PageHero({
	title,
	description,
	breadcrumb,
	visual,
	action,
}: PageHeroProps) {
	return (
		<section
			aria-labelledby="page-title"
			className="border-border border-b bg-[var(--surface-muted)]"
		>
			<div className="mx-auto max-w-[1600px] px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
				{breadcrumb && (
					<nav aria-label="Breadcrumb" className="mb-10 flex gap-3 text-sm">
						<Link
							className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
							href="/"
						>
							Home
						</Link>
						<span aria-hidden="true">/</span>
						<span aria-current="page">{breadcrumb}</span>
					</nav>
				)}
				<div
					className={
						visual
							? "grid items-center gap-10 lg:grid-cols-2 lg:gap-20"
							: "grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-20"
					}
				>
					<div>
						<h1
							className="max-w-4xl text-balance font-bold font-display text-5xl leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
							id="page-title"
						>
							{title}
						</h1>
						{visual && (
							<p className="mt-6 max-w-xl text-lg text-muted-foreground leading-8">
								{description}
							</p>
						)}
						{action && <div className="mt-8">{action}</div>}
					</div>
					{visual ?? (
						<p className="max-w-lg text-lg text-muted-foreground leading-8">
							{description}
						</p>
					)}
				</div>
			</div>
		</section>
	);
}
