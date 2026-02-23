// Global loading skeleton shown while a route segment is loading
export default function Loading() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-4"
      style={{ background: "#f4f7fb" }}
    >
      {/* Animated navy-teal spinner */}
      <div
        className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin"
        style={{ borderColor: "#dde6ef", borderTopColor: "#1e3a55" }}
      />
      <p className="text-sm font-semibold" style={{ color: "#8295a8" }}>
        Memuat halaman…
      </p>
    </div>
  );
}
