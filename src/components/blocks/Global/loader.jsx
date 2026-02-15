// src/components/blocks/Global/Loader.jsx
export default function Loader() {
  return (
    <div className="fixed top-0 left-0 w-full h-[3px] z-[9999] pointer-events-none overflow-hidden">
      <div className="h-full bg-gradient-to-r from-blue-900 via-blue-600 to-blue-900 animate-progress origin-left shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
    </div>
  );
}
