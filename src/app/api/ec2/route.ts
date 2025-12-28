import { NextResponse } from "next/server";
import { DescribeInstancesCommand } from "@aws-sdk/client-ec2";
import { ec2Client } from "@/lib/aws-client";

export async function GET() {
    try {
        // Limit to 1 instance to minimize payload and check connectivity
        const command = new DescribeInstancesCommand({ MaxResults: 5 });
        const data = await ec2Client.send(command);
        const instanceCount = data.Reservations?.reduce((acc, r) => acc + (r.Instances?.length || 0), 0) || 0;

        return NextResponse.json({
            status: "connected",
            message: "Successfully described instances",
            count: instanceCount
        });
    } catch (error: any) {
        console.error("EC2 Error:", error);
        return NextResponse.json({
            status: "error",
            message: error.message || "Failed to connect to EC2"
        }, { status: 500 });
    }
}
