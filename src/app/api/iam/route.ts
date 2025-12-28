import { NextResponse } from "next/server";
import { ListUsersCommand } from "@aws-sdk/client-iam";
import { iamClient } from "@/lib/aws-client";

export async function GET() {
    try {
        const command = new ListUsersCommand({ MaxItems: 5 });
        const data = await iamClient.send(command);
        return NextResponse.json({
            status: "connected",
            message: "Successfully listed users",
            count: data.Users?.length || 0
        });
    } catch (error: any) {
        console.error("IAM Error:", error);
        return NextResponse.json({
            status: "error",
            message: error.message || "Failed to connect to IAM"
        }, { status: 500 });
    }
}
