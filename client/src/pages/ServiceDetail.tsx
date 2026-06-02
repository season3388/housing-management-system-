import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function ServiceDetail() {
  const [match, params] = useRoute("/services/:id");
  const [, setLocation] = useLocation();
  const { data: service, isLoading } = trpc.services.getById.useQuery(
    { id: parseInt(params?.id || "0") },
    { enabled: !!params?.id }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">服務不存在</h1>
          <Button onClick={() => setLocation("/services")}>返回服務列表</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
      <div className="container mx-auto px-4 py-20">
        <Button variant="outline" className="mb-8" onClick={() => setLocation("/services")}>
          ← 返回
        </Button>
        <div className="bg-white rounded-lg p-12 shadow-lg">
          <div className="text-6xl mb-6">{service.icon || "🔧"}</div>
          <h1 className="text-4xl font-bold mb-6 text-gray-900">{service.title}</h1>
          <p className="text-xl text-gray-700 mb-8">{service.description}</p>
          <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
            提交報價申請
          </Button>
        </div>
      </div>
    </div>
  );
}
