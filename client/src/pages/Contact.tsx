import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function Contact() {
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const createInquiry = trpc.inquiries.create.useMutation({
    onSuccess: () => {
      toast.success("查詢已提交！我們會盡快回覆您。");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    },
    onError: (error) => {
      toast.error("提交失敗，請稍後重試");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
    createInquiry.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          聯絡我們
        </h1>
        <p className="text-center text-gray-600 mb-16 text-lg">
          有任何問題或需要幫助？請填寫下方表單，我們會盡快回覆您。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">聯絡資訊</h2>
            <div className="space-y-4">
              <div>
                <p className="text-gray-600">📞 電話</p>
                <p className="text-lg font-semibold text-gray-900">+852 1234 5678</p>
              </div>
              <div>
                <p className="text-gray-600">📧 電郵</p>
                <p className="text-lg font-semibold text-gray-900">info@housing-repair.hk</p>
              </div>
              <div>
                <p className="text-gray-600">📍 地址</p>
                <p className="text-lg font-semibold text-gray-900">香港中環皇后大道中 123 號</p>
              </div>
              <div>
                <p className="text-gray-600">🕐 營業時間</p>
                <p className="text-lg font-semibold text-gray-900">星期一至五 9:00 - 18:00</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-lg p-8 shadow-lg space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">名字</label>
              <Input
                type="text"
                placeholder="你的名字"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">電郵</label>
              <Input
                type="email"
                placeholder="你的電郵"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">電話</label>
              <Input
                type="tel"
                placeholder="你的電話"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">主題</label>
              <Input
                type="text"
                placeholder="查詢主題"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">訊息</label>
              <Textarea
                placeholder="請輸入你的訊息"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={4}
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              disabled={createInquiry.isPending}
            >
              {createInquiry.isPending ? "提交中..." : "提交查詢"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
