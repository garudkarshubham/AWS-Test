import { NextResponse } from "next/server";
import { ListFunctionsCommand } from "@aws-sdk/client-lambda";
import { lambdaClient } from "@/lib/aws-client";

export async function GET() {
    try {
        const command = new ListFunctionsCommand({ MaxItems: 5 });
        const data = await lambdaClient.send(command);
        return NextResponse.json({
            status: "connected",
            message: "Successfully listed functions",
            count: data.Functions?.length || 0
        });
    } catch (error: any) {
        console.error("Lambda Error:", error);
        return NextResponse.json({
            status: "error",
            message: error.message || "Failed to connect to Lambda"
        }, { status: 500 });
    }
}
