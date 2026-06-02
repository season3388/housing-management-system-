import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function MyInquiries() {
  const { data: inquiries, isLoading } = trpc.inquiries.list.useQuery();
  const { data: replies } = trpc.replies.getByInquiry.useQuery(
    { inquiryId: 0 },
    { enabled: false }
  );
  const [, setLocation] = useLocation();
  const [selectedId, setSelectedId] = useState<number | null>(null);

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
          我的查詢
        </h1>
        <p className="text-center text-gray-600 mb-16 text-lg">
          查看您提交的所有查詢和回覆
        </p>

        {!inquiries || inquiries.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-600 mb-6">您還沒有提交任何查詢</p>
            <Button
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              onClick={() => setLocation("/contact")}
            >
              提交新查詢
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.map((inquiry) => (
              <Card key={inquiry.id} className="p-6 bg-white border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{inquiry.subject}</h3>
                    <p className="text-gray-600 mb-2">{inquiry.message}</p>
                    <div className="flex gap-4 text-sm text-gray-500">
                      <span>📧 {inquiry.email}</span>
                      <span>📞 {inquiry.phone || "未提供"}</span>
                      <span>📅 {new Date(inquiry.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="ml-4">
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
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setSelectedId(selectedId === inquiry.id ? null : inquiry.id)}
                >
                  {selectedId === inquiry.id ? "隱藏回覆" : "查看回覆"}
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
