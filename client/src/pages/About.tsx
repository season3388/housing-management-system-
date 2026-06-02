import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Users, Award, Globe, Target } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
      <div className="container mx-auto px-4 py-20">
        <motion.h1
          className="text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          關於我們
        </motion.h1>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">我們的故事</h2>
            <p className="text-lg text-gray-700 mb-4">
              我們是一家專業的香港建築物維修承建商，致力於為業主和物業管理公司提供高質量的維修和保養服務。
            </p>
            <p className="text-lg text-gray-700 mb-4">
              多年來，我們積累了豐富的經驗，完成了數百個建築物維修項目，贏得了客戶的信任和好評。
            </p>
            <p className="text-lg text-gray-700">
              我們承諾遵守所有相關的香港法律法規，確保每個項目都符合最高的安全和質量標準。
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Users, title: "50+", desc: "專業團隊成員" },
              { icon: Award, title: "300+", desc: "完成項目" },
              { icon: Globe, title: "100%", desc: "客戶滿意度" },
              { icon: Target, title: "15+", desc: "年行業經驗" },
            ].map((item, i) => (
              <Card key={i} className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-0">
                <item.icon className="w-8 h-8 text-purple-600 mb-2" />
                <div className="text-2xl font-bold text-gray-900">{item.title}</div>
                <div className="text-sm text-gray-600">{item.desc}</div>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="bg-white rounded-lg p-12 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-gray-900">我們的使命</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-purple-600">質量第一</h3>
              <p className="text-gray-700">
                我們致力於提供最高質量的維修服務，使用優質材料和先進技術。
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-purple-600">客戶至上</h3>
              <p className="text-gray-700">
                客戶滿意度是我們的首要目標，我們提供24/7的專業支持和諮詢。
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-purple-600">法律合規</h3>
              <p className="text-gray-700">
                我們完全遵守香港法例第123章建築物條例，確保所有工作符合規範。
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
