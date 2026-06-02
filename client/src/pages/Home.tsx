import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";
import { motion } from "framer-motion";
import { Building2, Zap, Users, Lock, Search, Wrench, FileText, Phone, Briefcase, BarChart3 } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { data: services } = trpc.services.list.useQuery();
  const { data: cases } = trpc.cases.list.useQuery();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-10">
        {/* Animated Blob Background */}
        <motion.div
          className="absolute top-1/2 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{
            scale: [1, 1.1, 0.9, 1],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.1, 0.9, 1],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: 2,
          }}
        />

        <div className="relative z-10 container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 bg-clip-text text-transparent"
              variants={itemVariants}
            >
              香港樓宇維修
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-700 mb-4"
              variants={itemVariants}
            >
              一站式解決方案
            </motion.p>
            <motion.p
              className="text-lg text-gray-600 mb-8"
              variants={itemVariants}
            >
              專業的建築物維修服務，符合香港法例第 123 章規程
            </motion.p>
            <motion.div
              className="flex gap-4 justify-center flex-wrap"
              variants={itemVariants}
            >
              {!isAuthenticated ? (
                <>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                    onClick={() => (window.location.href = getLoginUrl())}
                  >
                    立即預約
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => setLocation("/services")}
                  >
                    了解更多
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                    onClick={() => setLocation("/inquiries")}
                  >
                    提交查詢
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => setLocation("/my-inquiries")}
                  >
                    查看我的查詢
                  </Button>
                </>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "tween" }}
            viewport={{ once: true }}
          >
            我們的優勢
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { icon: Building2, title: "法律合規", desc: "完全符合香港法例第 123 章建築物條例要求" },
              { icon: Zap, title: "快速高效", desc: "線上預約、報告查詢、工程跟蹤一應俱全" },
              { icon: Users, title: "專業團隊", desc: "經驗豐富的工程師和技術人員" },
              { icon: Lock, title: "數據安全", desc: "企業級安全保護，隱私有保障" },
            ].map((item, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="p-6 hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-purple-50 to-pink-50">
                  <item.icon className="w-12 h-12 text-purple-600 mb-4" />
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            我們的服務
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services?.slice(0, 6).map((service) => (
              <motion.div key={service.id} variants={itemVariants}>
                <Card
                  className="p-6 hover:shadow-xl hover:-translate-y-2 transition-all border-0 bg-white cursor-pointer"
                  onClick={() => setLocation(`/services/${service.id}`)}
                >
                  <div className="text-4xl mb-4">{service.icon || "🔧"}</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 line-clamp-3">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              onClick={() => setLocation("/services")}
            >
              查看所有服務
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Cases Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            工程案例
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {cases?.slice(0, 3).map((caseItem) => (
              <motion.div
                key={caseItem.id}
                variants={itemVariants}
                onClick={() => setLocation(`/cases/${caseItem.id}`)}
                className="cursor-pointer"
              >
                <Card className="p-6 hover:shadow-xl transition-all border-0 bg-gradient-to-br from-purple-50 to-pink-50">
                  <div className="mb-4 h-40 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-16 h-16 text-purple-600 opacity-50" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900">{caseItem.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{caseItem.description}</p>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>📍 {caseItem.location}</span>
                    <span>💰 ${caseItem.budget?.toLocaleString()}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              onClick={() => setLocation("/cases")}
            >
              查看所有案例
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">準備好開始了嗎？</h2>
            <p className="text-xl text-purple-100 mb-8">聯絡我們，獲得專業的維修解決方案</p>
            <Button
              size="lg"
              className="bg-white text-purple-600 hover:bg-purple-50 font-semibold"
              onClick={() => setLocation("/contact")}
            >
              立即聯絡我們
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
