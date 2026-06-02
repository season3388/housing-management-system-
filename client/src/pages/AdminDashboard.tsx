import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminDashboard() {
  const { data: inquiries, isLoading } = trpc.inquiries.getAllForAdmin.useQuery();
  const createReply = trpc.replies.create.useMutation({
    onSuccess: () => {
      toast.success("回覆已發送！");
      setReplyContent("");
      setSelectedInquiry(null);
    },
    onError: () => {
      toast.error("發送失敗，請稍後重試");
    },
  });

  const [selectedInquiry, setSelectedInquiry] = useState<any>(null);
  const [replyContent, setReplyContent] = useState("");

  const handleSendReply = () => {
    if (!selectedInquiry || !replyContent.trim()) return;
    createReply.mutate({
      inquiryId: selectedInquiry.id,
      content: replyContent,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          管理員後台
        </h1>
        <p className="text-center text-gray-600 mb-16 text-lg">
          管理客戶查詢和回覆
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">客戶查詢</h2>
            <div className="space-y-4">
              {!inquiries || inquiries.length === 0 ? (
                <p className="text-gray-600">沒有待處理的查詢</p>
              ) : (
                inquiries.map((inquiry) => (
                  <Card
                    key={inquiry.id}
                    className={`p-6 bg-white border-0 shadow-md cursor-pointer hover:shadow-lg transition-all ${
                      selectedInquiry?.id === inquiry.id ? "ring-2 ring-purple-600" : ""
                    }`}
                    onClick={() => setSelectedInquiry(inquiry)}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{inquiry.subject}</h3>
                        <p className="text-gray-600 mb-2 line-clamp-2">{inquiry.message}</p>
                        <div className="flex gap-4 text-sm text-gray-500">
                          <span>👤 {inquiry.name}</span>
                          <span>📧 {inquiry.email}</span>
                          <span>📞 {inquiry.phone || "未提供"}</span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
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
                  </Card>
                ))
              )}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-900">回覆查詢</h2>
            {selectedInquiry ? (
              <Card className="p-6 bg-white border-0 shadow-lg sticky top-24">
                <h3 className="font-semibold text-gray-900 mb-4">查詢詳情</h3>
                <div className="space-y-3 mb-6 text-sm">
                  <div>
                    <span className="text-gray-600">主題:</span>
                    <p className="font-semibold text-gray-900">{selectedInquiry.subject}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">客戶:</span>
                    <p className="font-semibold text-gray-900">{selectedInquiry.name}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">訊息:</span>
                    <p className="text-gray-700 mt-1">{selectedInquiry.message}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-900">回覆內容</label>
                  <Textarea
                    placeholder="輸入回覆內容..."
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    rows={4}
                  />
                  <Button
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                    onClick={handleSendReply}
                    disabled={createReply.isPending || !replyContent.trim()}
                  >
                    {createReply.isPending ? "發送中..." : "發送回覆"}
                  </Button>
                </div>
              </Card>
            ) : (
              <Card className="p-6 bg-white border-0 shadow-lg">
                <p className="text-gray-600 text-center">選擇一個查詢以回覆</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
