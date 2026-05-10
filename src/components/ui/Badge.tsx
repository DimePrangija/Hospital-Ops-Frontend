import { ClaimStatus } from "@/types";

const styles: Record<ClaimStatus, string> = {
  open: "bg-blue-50 text-blue-700",
  approved: "bg-teal-50 text-teal-700",
  denied: "bg-red-50 text-red-700",
  appealing: "bg-amber-50 text-amber-700",
};

export default function Badge({ status }: { status: ClaimStatus }) {
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${styles[status]}`}>
      {status}
    </span>
  );
}
