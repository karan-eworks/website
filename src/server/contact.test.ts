import assert from "node:assert/strict";
import { test } from "node:test";
import { contactSchema } from "../lib/validation/contact";
import { sendContact } from "./contact";

test("contact validation and delivery preserve the trust boundary", async () => {
	const enquiry = {
		name: " Sample Client ",
		email: "client@example.com",
		company: "",
		phone: "",
		services: ["digital-presence"],
		message: "We need a new website for our business.",
		website: "",
	};
	assert.equal(contactSchema.parse(enquiry).name, "Sample Client");
	for (const invalid of [
		{ name: " " },
		{ email: "invalid" },
		{ services: ["unknown"] },
		{ message: "short" },
		{ message: "x".repeat(5001) },
		{ website: "spam" },
	]) {
		assert.equal(
			contactSchema.safeParse({ ...enquiry, ...invalid }).success,
			false,
		);
	}
	const originalFetch = globalThis.fetch;
	let calls = 0;
	try {
		globalThis.fetch = async (_url, options) => {
			calls++;
			const body = JSON.parse(String(options?.body));
			assert.equal(body.from, "hello@example.com");
			assert.equal(body.reply_to, enquiry.email);
			assert.deepEqual(body.to, ["team@example.com"]);
			assert.match(body.text, /Digital Presence/);
			return Response.json({ id: "mock-email-id" });
		};
		await assert.rejects(sendContact(enquiry, {}), /not available/);
		assert.equal(calls, 0);
		const config = {
			apiKey: "test-only",
			from: "hello@example.com",
			to: "team@example.com",
		};
		await assert.rejects(sendContact({ ...enquiry, website: "spam" }, config));
		assert.equal(calls, 0);
		assert.deepEqual(await sendContact(enquiry, config), { success: true });
		assert.equal(calls, 1);
		globalThis.fetch = async () =>
			new Response("provider failure", { status: 429 });
		await assert.rejects(sendContact(enquiry, config), /couldn’t confirm/);
		globalThis.fetch = async () => {
			throw new Error("timeout");
		};
		await assert.rejects(sendContact(enquiry, config), /couldn’t confirm/);
		globalThis.fetch = async () => Response.json({});
		await assert.rejects(sendContact(enquiry, config), /couldn’t confirm/);
	} finally {
		globalThis.fetch = originalFetch;
	}
});
