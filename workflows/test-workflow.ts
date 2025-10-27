import { getWorkflowMetadata } from "workflow";

type CompletedObra = {
	name: string;
	percentage: number;
};

// Must be a named export!
export async function testWorkflow() {
	"use workflow";

	const params = "Hey!";

	await sendEmail(params);
}

async function sendEmail(text: string) {
	"use step";

	console.log("Sending email:", text);
}
