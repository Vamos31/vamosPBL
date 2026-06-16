export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8">
      <h1 className="text-5xl font-bold">
        🏋️ 筋トレ記録アプリ
      </h1>

      <p className="text-xl text-gray-600">
        日々のトレーニングを記録しよう！
      </p>

      <button className="rounded bg-blue-500 px-6 py-3 text-white">
        記録を見る
      </button>

      <button className="rounded bg-green-500 px-6 py-3 text-white">
        新しい記録を追加
      </button>
    </main>
  );
}
