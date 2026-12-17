import { ActionLink } from "@/components/ui/action";
import { AboutVisual } from "@/components/website/about/about-visual";
import { TeamSection } from "@/components/website/about/team-section";
import { PageHero } from "@/components/website/layout/page-hero";
import { about } from "@/data/website/about";

export function AboutPage() {
	return (
		<main className="relative isolate z-10 min-h-screen bg-background text-foreground">
			<PageHero
				action={
					<ActionLink href="/#services">Explore what we offer</ActionLink>
				}
				breadcrumb="About us"
				description={about.intro}
				title={about.title}
				visual={<AboutVisual />}
			/>
			<section
				aria-label="Our approach"
				className="mx-auto grid max-w-[1600px] gap-6 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16"
			>
				{about.body.map((paragraph) => (
					<p
						className="max-w-2xl text-lg text-muted-foreground leading-8"
						key={paragraph}
					>
						{paragraph}
					</p>
				))}
			</section>
			<TeamSection />
		</main>
	);
}
