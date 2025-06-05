// src/components/blocks/Global/Loader.jsx
export default function Loader() {
  return (
    <div className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center">
      <div className="w-6 h-6 border-4 border-gray-300 border-t-white rounded-full animate-spin" />
    </div>
  );
}
