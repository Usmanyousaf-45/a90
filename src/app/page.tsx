// src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-extrabold text-green-500">FitZone</h1>
      <p className="mt-4 max-w-lg text-gray-300">
        Push your limits, achieve your goals. Join our fitness community today!
      </p>
      <a href="/join" className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">
        Join Now
      </a>
    </main>
  );
}
