import { z } from "zod";
import { serviceOfferings } from "../../data/website/services";

export const contactSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, "Please enter your name.")
		.max(100, "Keep your name under 100 characters."),
	email: z.string().trim().max(254).email("Enter a valid email address."),
	company: z.string().trim().max(150),
	phone: z.string().trim().max(40),
	services: z
		.array(
			z
				.string()
				.refine(
					(id) => serviceOfferings.some((service) => service.id === id),
					"Choose a listed service.",
				),
		)
		.max(6),
	budget: z.string().trim().max(100).optional(),
	timeline: z.string().trim().max(100).optional(),
	message: z
		.string()
		.trim()
		.min(20, "Tell us a little more — at least 20 characters.")
		.max(5000, "Keep your message under 5,000 characters."),
	website: z.string().max(0, "Unable to submit this enquiry."),
});

export type ContactInput = z.infer<typeof contactSchema>;
