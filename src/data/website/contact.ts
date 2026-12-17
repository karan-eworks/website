export const contact = {
	isPlaceholder: false,
	email: "hello@eworks.io",
	phone: "+977 1 424 0000",
	calendarUrl: "https://cal.com/eworks/discovery",
	responseTime: "Within 24 hours",
	timezone: "GMT+5:45 (Nepal Time) & Global Remote",
	locations: [
		{
			name: "Kathmandu Studio",
			city: "Kathmandu, Nepal",
			address: "Kupondole Height, Lalitpur / Kathmandu Valley",
			hours: "Mon – Fri: 9:00 AM – 6:00 PM NPT",
			mapUrl:
				"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d441.6189446656213!2d85.31590279208739!3d27.687892072930314!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198b3e45f613%3A0x7dddec50d303ffdb!2sThe%20Westminster%20College!5e0!3m2!1sen!2snp!4v1788943101587!5m2!1sen!2snp",
			directionsUrl:
				"https://www.google.com/maps/dir/?api=1&destination=27.68782518306159%2C85.31628753372021",
		},
	],
};

export const budgetOptions = [
	{ id: "tier-1", label: "< $5,000", desc: "Audit / Sprint" },
	{ id: "tier-2", label: "$5,000 – $15,000", desc: "Growth Website" },
	{ id: "tier-3", label: "$15,000 – $30,000", desc: "Full Platform" },
	{ id: "tier-4", label: "$30,000+", desc: "Enterprise Partner" },
	{ id: "flexible", label: "Let's scope together", desc: "Open to recommendation" },
] as const;

export const timelineOptions = [
	{ id: "asap", label: "Immediately (< 2 weeks)" },
	{ id: "1-2-months", label: "1 – 2 months" },
	{ id: "3-6-months", label: "3 – 6 months" },
	{ id: "flexible", label: "Flexible / Planning" },
] as const;

export const contactSteps = [
	{
		step: "01",
		title: "Discovery & Fit Review",
		timeframe: "Within 24 Hours",
		description:
			"We review your business goals, target audience, and existing digital footprint to ensure we're the right multidisciplinary partner for you.",
	},
	{
		step: "02",
		title: "Strategy Session",
		timeframe: "30-min Video Call",
		description:
			"Speak directly with our technical, creative, and marketing leads. We dissect the problem and map out practical opportunities without fluff.",
	},
	{
		step: "03",
		title: "Transparent Roadmap",
		timeframe: "Within 3 Business Days",
		description:
			"You receive a clear scope, milestone breakdown, transparent pricing, and team allocation ready for immediate kickoff.",
	},
];

export const teamLeads = [
	{
		name: "Engineering & Architecture",
		role: "Web & Digital Products",
		avatar:
			"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
	},
	{
		name: "Creative & Brand Systems",
		role: "Design & Art Direction",
		avatar:
			"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
	},
	{
		name: "Growth & Search Strategy",
		role: "SEO & Performance Marketing",
		avatar:
			"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
	},
];

export const contactFaqs = [
	{
		question: "How quickly can we kick off a new engagement?",
		answer:
			"Most projects start within 1 to 2 weeks of scoping approval. Sprints and emergency audits can often begin within 48 to 72 hours depending on team capacity.",
	},
	{
		question: "Do we need a completed brief or design before contacting you?",
		answer:
			"No. Many of our strongest client partnerships begin with a simple business challenge or an early hypothesis. We help you define the requirements, roadmap, and technical specs.",
	},
	{
		question: "How do you structure pricing and payments?",
		answer:
			"We offer fixed-scope milestone pricing for defined deliverables (websites, brand identities, product sprints) and monthly dedicated team retainers for ongoing engineering, SEO, and marketing growth.",
	},
	{
		question: "Who owns the code, assets, and intellectual property?",
		answer:
			"You do. 100% of all code, designs, Figma files, content, and IP created during the engagement belong exclusively to your company upon milestone completion.",
	},
	{
		question: "Do you work with international clients across time zones?",
		answer:
			"Yes. While our headquarters and engineering studio are in Kathmandu (GMT+5:45), our client base is international across the US, UK, Australia, and Asia with dedicated overlap windows.",
	},
];

