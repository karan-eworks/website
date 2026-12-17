import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import type { NextRequest } from "next/server";

import { env } from "@/env";
import { appRouter } from "@/server/api/root";
import { createTRPCContext } from "@/server/api/trpc";

/**
 * This wraps the `createTRPCContext` helper and provides the required context for the tRPC API when
 * handling a HTTP request (e.g. when you make requests from Client Components).
 */
const createContext = async (req: NextRequest) => {
	return createTRPCContext({
		headers: req.headers,
	});
};

const handler = async (req: NextRequest) => {
	let request: Request = req;
	if (
		req.method === "POST" &&
		req.nextUrl.pathname
			.split("/")
			.pop()
			?.split(",")
			.includes("contact.submit") &&
		req.body
	) {
		const reader = req.body.getReader();
		const chunks: Uint8Array[] = [];
		let size = 0;
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > 32_768) {
				await reader.cancel();
				return new Response("Enquiry is too large.", { status: 413 });
			}
			chunks.push(value);
		}
		request = new Request(req.url, {
			method: req.method,
			headers: req.headers,
			body: Buffer.concat(chunks),
		});
	}
	return fetchRequestHandler({
		endpoint: "/api/trpc",
		req: request,
		router: appRouter,
		createContext: () => createContext(req),
		onError:
			env.NODE_ENV === "development"
				? ({ path, error }) => {
						console.error(
							`❌ tRPC failed on ${path ?? "<no-path>"}: ${error.message}`,
						);
					}
				: undefined,
	});
};

export { handler as GET, handler as POST };
