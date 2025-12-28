import { NextResponse } from "next/server";
import { ListBucketsCommand } from "@aws-sdk/client-s3";
import { s3Client } from "@/lib/aws-client";

export async function GET() {
    try {
        const command = new ListBucketsCommand({});
        const data = await s3Client.send(command);
        return NextResponse.json({
            status: "connected",
            message: "Successfully listed buckets",
            count: data.Buckets?.length || 0
        });
    } catch (error: any) {
        console.error("S3 Error:", error);
        return NextResponse.json({
            status: "error",
            message: error.message || "Failed to connect to S3"
        }, { status: 500 });
    }
}
