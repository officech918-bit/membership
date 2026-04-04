import { getPasswordStrength } from "@/utils/validation";
import { cn } from "@/lib/utils";

const PasswordStrength = ({ password }: { password: string }) => {
  if (!password) return null;
  const { score, label, color } = getPasswordStrength(password);

  return (
    <div className="space-y-1.5">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full transition-all duration-300",
              i <= score ? color : "bg-muted"
            )}
          />
        ))}
      </div>
      <p className={cn("text-xs font-medium", color === "bg-destructive" ? "text-destructive" : color === "bg-yellow-500" ? "text-yellow-600" : "text-success")}>
        {label}
      </p>
    </div>
  );
};

export default PasswordStrength;
