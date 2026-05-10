export default function EmptyState({ message, sub }: { message: string; sub?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 rounded-full bg-[#F1F5F9] flex items-center justify-center text-2xl mb-4">📋</div>
      <p className="text-[15px] text-[#6B7280] font-medium">{message}</p>
      {sub && <p className="text-[13px] text-[#9CA3AF] mt-1">{sub}</p>}
    </div>
  );
}
