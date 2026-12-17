import { TRPCError } from "@trpc/server";
import type { PrismaClient } from "../../generated/prisma";
import { serviceOfferings } from "../data/website/services";
import { type ContactInput, contactSchema } from "../lib/validation/contact";

type MailConfig = { apiKey?: string; from?: string; to?: string };

export async function sendContact(
	input: ContactInput,
	config: MailConfig,
	db?: PrismaClient,
) {
	const data = contactSchema.parse(input);

	let savedInquiryId: string | undefined;

	if (db) {
		try {
			const record = await db.inquiry.create({
				data: {
					name: data.name,
					email: data.email,
					company: data.company || null,
					phone: data.phone || null,
					services: data.services,
					budget: data.budget || null,
					timeline: data.timeline || null,
					message: data.message,
					status: "NEW",
				},
			});
			savedInquiryId = record.id;
		} catch (error) {
			console.error("Failed to save contact inquiry to database:", error);
			if (!config.apiKey || !config.from || !config.to) {
				throw new TRPCError({
					code: "INTERNAL_SERVER_ERROR",
					message:
						"Unable to process your enquiry right now. Please try again later.",
				});
			}
		}
	}

	if (!config.apiKey || !config.from || !config.to) {
		if (savedInquiryId) {
			return { success: true as const, id: savedInquiryId };
		}
		throw new TRPCError({
			code: "PRECONDITION_FAILED",
			message:
				"Online enquiries are not available yet. Please try again later.",
		});
	}

	const services =
		serviceOfferings
			.filter((service) => data.services.includes(service.id))
			.map((service) => service.title)
			.join(", ") || "Let’s discuss";

	const budgetInfo = data.budget ? `\nBudget: ${data.budget}` : "";
	const timelineInfo = data.timeline ? `\nTimeline: ${data.timeline}` : "";

	try {
		const response = await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${config.apiKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				from: config.from,
				to: [config.to],
				reply_to: data.email,
				subject: `New E-works project enquiry from ${data.name}`,
				text: `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "Not provided"}\nPhone: ${data.phone || "Not provided"}\nServices: ${services}${budgetInfo}${timelineInfo}\n\nMessage:\n${data.message}`,
			}),
			signal: AbortSignal.timeout(10_000),
		});

		if (!response.ok) {
			if (savedInquiryId) {
				return { success: true as const, id: savedInquiryId };
			}
			throw new Error("Email provider rejected the request");
		}

		const result = (await response.json()) as { id?: string };
		if (!result.id && !savedInquiryId) {
			throw new Error("Email provider did not confirm acceptance");
		}

		return { success: true as const, id: savedInquiryId ?? result.id };
	} catch {
		if (savedInquiryId) {
			return { success: true as const, id: savedInquiryId };
		}
		throw new TRPCError({
			code: "INTERNAL_SERVER_ERROR",
			message:
				"We couldn’t confirm your enquiry was sent. Your details are still here; please try again shortly.",
		});
	}
}

