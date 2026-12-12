import type { Metadata } from "next";
import { Suspense } from "react";
import ChatView from "@/components/ChatView";

export const metadata: Metadata = { title: "Chat" };

export default function ChatPage() {
  // Suspense is required because ChatView reads the URL (?doc=...)
  return (
    <Suspense fallback={null}>
      <ChatView />
    </Suspense>
  );
}
