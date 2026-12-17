import { env } from "@/env";
import { contactSchema } from "@/lib/validation/contact";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { sendContact } from "@/server/contact";

export const contactRouter = createTRPCRouter({
	submit: publicProcedure.input(contactSchema).mutation(({ ctx, input }) =>
		sendContact(
			input,
			{
				apiKey: env.RESEND_API_KEY,
				from: env.CONTACT_FROM_EMAIL,
				to: env.CONTACT_TO_EMAIL,
			},
			ctx.db,
		),
	),
});
