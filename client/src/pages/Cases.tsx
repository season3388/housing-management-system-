import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { Loader2, Briefcase } from "lucide-react";

export default function Cases() {
  const { data: cases, isLoading } = trpc.cases.list.useQuery();
  const [, setLocation] = useLocation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
      <div className="container mx-auto px-4 py-20">
        <motion.h1
          className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          工程案例
        </motion.h1>
        <motion.p
          className="text-center text-gray-600 mb-16 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          我們的代表性項目展示
        </motion.p>

        {isLoading ? (
          <div className="flex justify-center items-center min-h-96">
            <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {cases?.map((caseItem) => (
              <motion.div key={caseItem.id} variants={itemVariants}>
                <Card
                  className="p-6 hover:shadow-xl hover:-translate-y-2 transition-all border-0 bg-white cursor-pointer h-full flex flex-col"
                  onClick={() => setLocation(`/cases/${caseItem.id}`)}
                >
                  <div className="mb-4 h-40 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-16 h-16 text-purple-600 opacity-50" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{caseItem.title}</h3>
                  <p className="text-gray-600 mb-4 flex-grow line-clamp-3">{caseItem.description}</p>
                  <div className="space-y-2 mb-4 text-sm text-gray-500">
                    <div>📍 {caseItem.location}</div>
                    <div>💰 ${caseItem.budget?.toLocaleString()}</div>
                    <div>📊 進度: {caseItem.progress}%</div>
                  </div>
                  <Button
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLocation(`/cases/${caseItem.id}`);
                    }}
                  >
                    查看詳情
                  </Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
