import { useRef, useState } from "react";
import { cn } from "@/lib/utils";


const OtpInput = ({ length = 6, value, onChange, disabled }) => {
  const inputsRef = useRef([]);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const digits = value.split("").concat(Array(length - value.length).fill(""));

  const handleChange = (index, char) => {
    if (!/^\d?$/.test(char)) return;
    const arr = digits.slice(0, length);
    arr[index] = char;
    const newVal = arr.join("").slice(0, length);
    onChange(newVal);
    if (char && index < length - 1) inputsRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    onChange(pasted);
    inputsRef.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  return (
    <div className="flex gap-2 sm:gap-3 justify-center">
      {digits.slice(0, length).map((digit, i) => (
        <input
          key={i}
          ref={(el) => { inputsRef.current[i] = el; }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          disabled={disabled}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={i === 0 ? handlePaste : undefined}
          onFocus={() => setFocusedIndex(i)}
          onBlur={() => setFocusedIndex(-1)}
          className={cn(
            "w-11 h-13 sm:w-13 sm:h-14 text-center text-xl font-bold rounded-lg border-2 bg-card text-foreground",
            "transition-all duration-200 outline-none",
            focusedIndex === i
              ? "border-primary-light ring-2 ring-ring/20 scale-105"
              : digit
              ? "border-primary/40"
              : "border-input",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          aria-label={`Digit ${i + 1}`}
        />
      ))}
    </div>
  );
};

export default OtpInput;
