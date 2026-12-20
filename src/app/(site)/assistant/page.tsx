import type { Metadata } from "next";
import { AssistantChat } from "@/components/assistant-chat";

export const metadata: Metadata = { title: "AI Assistant" };

export default function AssistantPage() {
  return (
    <div className="section max-w-4xl">
      <h1 className="section-title">Harvest Assistant</h1>
      <p className="mb-6 mt-2 text-lg">It reads the batches that are open right now and helps you pick one.</p>
      <AssistantChat />
    </div>
  );
}
