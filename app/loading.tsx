export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary to-primary-light">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-gold border-t-transparent mb-4"></div>
        <p className="text-gold text-xl font-serif">Loading MAKHANA...</p>
      </div>
    </div>
  );
}
