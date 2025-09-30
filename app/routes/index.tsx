import { MainLayout } from "../layouts/layout.tsx";

export default function () {
  return (
    <MainLayout>
      <div className="w-full h-screen text-[#c0c5fa] bg-[#1a1b26] p-4">
        <div className="flex items-center gap-1.5">
          <span className="text-green-600">❯</span>
          <p>coming soon...</p>
        </div>
      </div>
    </MainLayout>
  );
}
