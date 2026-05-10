export const formatCurrency = (amount: number | string): string =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(amount));

export const formatDate = (dateStr: string): string =>
  new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export const formatRelative = (dateStr: string): string => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};

export const getInitials = (name: string): string =>
  name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const avatarColor = (name: string): { bg: string; text: string } => {
  const colors = [
    { bg: "#F3F0FF", text: "#7C3AED" },
    { bg: "#EFF6FF", text: "#2563EB" },
    { bg: "#F0FDF9", text: "#0D9488" },
    { bg: "#FFF1F2", text: "#DC2626" },
    { bg: "#FFFBEB", text: "#D97706" },
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
};
