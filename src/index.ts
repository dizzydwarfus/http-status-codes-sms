/**
 * HTTP Status Codes SMS Learning Worker
 *
 * A Cloudflare Worker that sends daily HTTP status code information via SMS using Twilio
 * to help learn and memorize HTTP status codes.
 *
 * Features:
 * - Scheduled daily SMS with random HTTP status code
 * - Manual endpoint to get specific status codes
 * - Comprehensive HTTP status code database
 */

import {
	getRandomStatusCode,
	formatStatusCodeForSMS,
	getStatusCodeByNumber,
	getCommonStatusCodes,
	HttpStatusCode,
} from './http-status-codes';

interface Env {
	// Twilio credentials - set these in your Cloudflare Worker environment variables
	TWILIO_ACCOUNT_SID: string;
	TWILIO_AUTH_TOKEN: string;
	TWILIO_FROM_NUMBER: string;
	TWILIO_TO_NUMBER: string;
}

/**
 * Send SMS using Twilio API
 */
async function sendSMS(message: string, env: Env): Promise<boolean> {
	const url = `https://api.twilio.com/2010-04-01/Accounts/${env.TWILIO_ACCOUNT_SID}/Messages.json`;

	const body = new URLSearchParams({
		From: env.TWILIO_FROM_NUMBER,
		To: env.TWILIO_TO_NUMBER,
		Body: message,
	});

	const response = await fetch(url, {
		method: 'POST',
		headers: {
			Authorization: 'Basic ' + btoa(`${env.TWILIO_ACCOUNT_SID}:${env.TWILIO_AUTH_TOKEN}`),
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body: body.toString(),
	});

	return response.ok;
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		// This worker is designed for scheduled SMS only
		// All HTTP endpoints are disabled for security
		return new Response(
			JSON.stringify({
				error: 'This worker only supports scheduled operations',
				message: 'HTTP endpoints are disabled for security. SMS messages are sent via scheduled triggers only.',
			}),
			{
				status: 403,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	},

	// The scheduled handler is invoked at the interval set in our wrangler.jsonc's
	// [[triggers]] configuration.
	async scheduled(controller: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
		console.log(`Daily HTTP Status Code SMS triggered at ${controller.cron}`);

		try {
			// Get a random common status code for daily learning
			// You can change this to getRandomStatusCode() if you want all codes
			// const commonCodes = getCommonStatusCodes();
			// const todaysCode = commonCodes[Math.floor(Math.random() * commonCodes.length)];

			const todaysCode = getRandomStatusCode();
			const message = `📚 Daily HTTP Status Code!\n\n${formatStatusCodeForSMS(todaysCode)}`;

			const success = await sendSMS(message, env);

			if (success) {
				console.log(`Successfully sent daily status code: ${todaysCode.code} ${todaysCode.name}`);
			} else {
				console.error(`Failed to send daily SMS for status code: ${todaysCode.code}`);
			}
		} catch (error) {
			console.error('Error in scheduled SMS:', error);
		}
	},
} satisfies ExportedHandler<Env>;
