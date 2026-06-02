import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Loader2, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Progress } from "@/components/ui/progress";

export default function CaseDetail() {
  const [match, params] = useRoute("/cases/:id");
  const [, setLocation] = useLocation();
  const { data: caseData, isLoading } = trpc.cases.getById.useQuery(
    { id: parseInt(params?.id || "0") },
    { enabled: !!params?.id }
  );
  const { data: images } = trpc.cases.getImages.useQuery(
    { caseId: parseInt(params?.id || "0") },
    { enabled: !!params?.id }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (!caseData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">案例不存在</h1>
          <Button onClick={() => setLocation("/cases")}>返回案例列表</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
      <div className="container mx-auto px-4 py-20">
        <Button variant="outline" className="mb-8" onClick={() => setLocation("/cases")}>
          ← 返回
        </Button>
        <div className="bg-white rounded-lg p-12 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="h-96 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg flex items-center justify-center mb-6">
                <Briefcase className="w-24 h-24 text-purple-600 opacity-50" />
              </div>
              {images && images.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {images.map((img) => (
                    <div key={img.id} className="h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-sm text-gray-500">圖片 {img.id}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-6 text-gray-900">{caseData.title}</h1>
              <p className="text-xl text-gray-700 mb-8">{caseData.description}</p>
              
              <div className="space-y-4 mb-8">
                <div>
                  <span className="text-gray-600">📍 位置:</span>
                  <p className="text-lg font-semibold text-gray-900">{caseData.location}</p>
                </div>
                <div>
                  <span className="text-gray-600">💰 投資額:</span>
                  <p className="text-lg font-semibold text-gray-900">${caseData.budget?.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-gray-600">📊 施工進度:</span>
                  <div className="mt-2">
                    <Progress value={caseData.progress} className="h-2" />
                    <p className="text-sm text-gray-500 mt-1">{caseData.progress}% 完成</p>
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">✅ 狀態:</span>
                  <p className="text-lg font-semibold text-purple-600">
                    {caseData.status === "planning" && "規劃中"}
                    {caseData.status === "ongoing" && "施工中"}
                    {caseData.status === "completed" && "已完成"}
                  </p>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                了解更多詳情
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
