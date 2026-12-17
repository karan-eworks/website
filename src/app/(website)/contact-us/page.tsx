import type { Metadata } from "next";
import { ContactPage } from "@/components/website/contact/contact-page";
import { env } from "@/env";

export const metadata: Metadata = {
	title: "Contact Us | E-works",
	description:
		"Talk to E-works about your next website, digital product, marketing, creative, or content project.",
};

export default function ContactUsPage() {
	return (
		<ContactPage
			available={Boolean(
				env.DATABASE_URL ||
					(env.RESEND_API_KEY &&
						env.CONTACT_FROM_EMAIL &&
						env.CONTACT_TO_EMAIL),
			)}
		/>
	);
}
