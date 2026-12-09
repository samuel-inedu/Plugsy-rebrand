import type { Metadata } from "next";
import { ChatApp } from "@/components/chat/chat-app";

export const metadata: Metadata = {
  title: "Chat",
  description: "Messages, creator updates and customer support on Plugsy.",
};

export default function ChatPage() {
  return <ChatApp />;
}
