import type { EstimatedComplexity } from "@/lib/blueprintTypes";

type ComplexityBadgeProps = {
  complexity: EstimatedComplexity;
};

const styles: Record<EstimatedComplexity, string> = {
  Low: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  High: "border-rose-200 bg-rose-50 text-rose-700",
};

export default function ComplexityBadge({ complexity }: ComplexityBadgeProps) {
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${styles[complexity]}`}>
      {complexity} complexity
    </span>
  );
}
