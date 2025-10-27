// app/api/test/route.ts
import { NextResponse } from "next/server";
import { start } from "workflow/api";
import { testWorkflow } from "@/workflows/test-workflow";

export async function POST(request: Request) {
	console.log("Sending workflow");
	const run = await start(testWorkflow);

	console.log("Workflow started", run);

	return NextResponse.json({ readable: run });
}
