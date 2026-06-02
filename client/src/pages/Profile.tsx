import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Loader2 } from "lucide-react";

export default function Profile() {
  const { user, loading, logout } = useAuth();
  const [, setLocation] = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">請先登入</h1>
          <Button onClick={() => setLocation("/")}>返回首頁</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          個人資料
        </h1>

        <div className="max-w-2xl mx-auto">
          <Card className="p-8 bg-white border-0 shadow-lg">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">名字</label>
                <p className="text-lg text-gray-900">{user.name || "未設置"}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">電郵</label>
                <p className="text-lg text-gray-900">{user.email || "未設置"}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">登入方式</label>
                <p className="text-lg text-gray-900">{user.loginMethod || "未知"}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">用戶角色</label>
                <p className="text-lg">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    user.role === "admin" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
                  }`}>
                    {user.role === "admin" ? "管理員" : "普通用戶"}
                  </span>
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">加入日期</label>
                <p className="text-lg text-gray-900">{new Date(user.createdAt).toLocaleDateString()}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">最後登入</label>
                <p className="text-lg text-gray-900">{new Date(user.lastSignedIn).toLocaleDateString()}</p>
              </div>

              <div className="pt-6 border-t space-y-4">
                <Button
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                  onClick={() => setLocation("/my-inquiries")}
                >
                  查看我的查詢
                </Button>
                {user.role === "admin" && (
                  <Button
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
                    onClick={() => setLocation("/admin")}
                  >
                    進入管理員後台
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    logout();
                    setLocation("/");
                  }}
                >
                  登出
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
