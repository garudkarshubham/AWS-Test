"use client";

import { useState } from "react";

type ServiceStatus = "idle" | "loading" | "connected" | "error";

interface ServiceCardProps {
  title: string;
  endpoint: string;
  description: string;
}

function ServiceCard({ title, endpoint, description }: ServiceCardProps) {
  const [status, setStatus] = useState<ServiceStatus>("idle");
  const [result, setResult] = useState<string>("");

  const testConnection = async () => {
    setStatus("loading");
    setResult("");
    try {
      const res = await fetch(endpoint);
      const data = await res.json();
      if (res.ok) {
        setStatus("connected");
        setResult(`${data.message} (Count: ${data.count})`);
      } else {
        setStatus("error");
        setResult(data.message);
      }
    } catch (err) {
      setStatus("error");
      setResult("Network error or invalid response");
    }
  };

  return (
    <div className="p-6 border rounded-lg shadow-sm bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4 h-10">
        {description}
      </p>

      <div className="flex items-center justify-between mt-4">
        <button
          onClick={testConnection}
          disabled={status === "loading"}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors
            ${status === "loading"
              ? "bg-zinc-100 text-zinc-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
        >
          {status === "loading" ? "Testing..." : "Test Connection"}
        </button>

        <div className="flex items-center gap-2">
          {status === "connected" && (
            <span className="flex items-center text-green-600 text-sm font-medium">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Connected
            </span>
          )}
          {status === "error" && (
            <span className="flex items-center text-red-600 text-sm font-medium">
              <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
              Failed
            </span>
          )}
          {status === "idle" && (
            <span className="text-zinc-400 text-sm">Not tested</span>
          )}
        </div>
      </div>

      {result && (
        <div className={`mt-4 p-3 rounded text-xs font-mono
          ${status === "error"
            ? "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300"
            : "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300"
          }`}>
          {result}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen p-8 md:p-24 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
            AWS Connectivity Tester
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg max-w-2xl">
            Verify your application's connection to key AWS services.
            Ensure your environment variables are configured correctly before testing.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ServiceCard
            title="Amazon S3"
            endpoint="/api/s3"
            description="Object storage service. Tests connection by listing buckets."
          />
          <ServiceCard
            title="Amazon EC2"
            endpoint="/api/ec2"
            description="Compute capacity service. Tests connection by describing instances."
          />
          <ServiceCard
            title="AWS Lambda"
            endpoint="/api/lambda"
            description="Serverless compute service. Tests connection by listing functions."
          />
          <ServiceCard
            title="AWS IAM"
            endpoint="/api/iam"
            description="Identity and Access Management. Tests connection by listing users."
          />
        </div>

        <footer className="mt-20 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center text-sm text-zinc-500">
          <p>
            Make sure to rename <code className="bg-zinc-200 dark:bg-zinc-800 px-1 py-0.5 rounded">env-example.txt</code> to
            <code className="bg-zinc-200 dark:bg-zinc-800 px-1 py-0.5 rounded ml-1">.env.local</code> and add your credentials.
          </p>
        </footer>
      </div>
    </main>
  );
}
