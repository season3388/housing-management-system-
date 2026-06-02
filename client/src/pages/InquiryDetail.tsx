import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

export default function InquiryDetail() {
  const [match, params] = useRoute("/inquiries/:id");
  const [, setLocation] = useLocation();
  const { data: inquiry, isLoading } = trpc.inquiries.getById.useQuery(
    { id: parseInt(params?.id || "0") },
    { enabled: !!params?.id }
  );
  const { data: replies } = trpc.replies.getByInquiry.useQuery(
    { inquiryId: parseInt(params?.id || "0") },
    { enabled: !!params?.id }
  );
  const [replyContent, setReplyContent] = useState("");
  const createReply = trpc.replies.create.useMutation({
    onSuccess: () => {
      toast.success("回覆已發送！");
      setReplyContent("");
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (!inquiry) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">查詢不存在</h1>
          <Button onClick={() => setLocation("/my-inquiries")}>返回我的查詢</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
      <div className="container mx-auto px-4 py-20">
        <Button variant="outline" className="mb-8" onClick={() => setLocation("/my-inquiries")}>
          ← 返回
        </Button>
        <div className="bg-white rounded-lg p-8 shadow-lg">
          <h1 className="text-3xl font-bold mb-6 text-gray-900">{inquiry.subject}</h1>
          <div className="space-y-4 mb-8 pb-8 border-b">
            <div>
              <span className="text-gray-600">您的訊息：</span>
              <p className="text-gray-700 mt-2">{inquiry.message}</p>
            </div>
            <div className="flex gap-4 text-sm text-gray-500">
              <span>📧 {inquiry.email}</span>
              <span>📞 {inquiry.phone || "未提供"}</span>
              <span>📅 {new Date(inquiry.createdAt).toLocaleDateString()}</span>
            </div>
            <div>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                inquiry.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                inquiry.status === "replied" ? "bg-blue-100 text-blue-800" :
                inquiry.status === "resolved" ? "bg-green-100 text-green-800" :
                "bg-gray-100 text-gray-800"
              }`}>
                {inquiry.status === "pending" && "待回覆"}
                {inquiry.status === "replied" && "已回覆"}
                {inquiry.status === "resolved" && "已解決"}
                {inquiry.status === "closed" && "已關閉"}
              </span>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6 text-gray-900">回覆記錄</h2>
          {!replies || replies.length === 0 ? (
            <p className="text-gray-600 mb-8">暫無回覆</p>
          ) : (
            <div className="space-y-4 mb-8">
              {replies.map((reply) => (
                <div key={reply.id} className="bg-purple-50 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold text-gray-900">管理員回覆</span>
                    <span className="text-sm text-gray-500">{new Date(reply.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-gray-700">{reply.content}</p>
                </div>
              ))}
            </div>
          )}

          {inquiry.status === "pending" || inquiry.status === "replied" ? (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">發送回覆</h3>
              <Textarea
                placeholder="輸入您的回覆..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                rows={4}
              />
              <Button
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                onClick={() => {
                  if (!replyContent.trim()) return;
                  createReply.mutate({
                    inquiryId: inquiry.id,
                    content: replyContent,
                  });
                }}
                disabled={createReply.isPending}
              >
                {createReply.isPending ? "發送中..." : "發送回覆"}
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
