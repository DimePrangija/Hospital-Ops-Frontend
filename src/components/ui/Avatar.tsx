import { getInitials, avatarColor } from "@/lib/utils";

export default function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  const { bg, text } = avatarColor(name);
  return (
    <div
      style={{ width: size, height: size, background: bg, color: text, fontSize: size * 0.35 }}
      className="rounded-full flex items-center justify-center font-semibold flex-shrink-0"
    >
      {getInitials(name)}
    </div>
  );
}
