import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-amber-50 p-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-amber-800 mb-4">
          🎨 麦秆画 AI 跨境定制平台
        </h1>
        <p className="text-lg text-amber-600 mb-8">
          非遗麦秆画 + AI LoRA 智能生成，面向全球的非遗定制！
        </p >

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-3">开始你的定制</h2>
          <p className="text-gray-500">输入描述，AI 自动生成专属麦秆画</p >
          <button className="mt-6 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition">
            一键 AI 生成
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold">非遗工艺</h3>
            <p className="text-sm text-gray-500">传承麦秆画手工艺术</p >
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold">AI 驱动</h3>
            <p className="text-sm text-gray-500">LoRA 模型风格还原</p >
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold">跨境出海</h3>
            <p className="text-sm text-gray-500">直达全球定制客户</p >
          </div>
        </div>
      </div>
    </main>
  );
}