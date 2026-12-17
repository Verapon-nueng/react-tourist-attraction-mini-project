import { useState } from "react";

const COPIED_FEEDBACK_DURATION = 2000;

function LinkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="2"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
      aria-hidden="true"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

export function CopyLinkButton({ url }) {
  const [isCopied, setIsCopied] = useState(false);
  async function handleCopyClick() {
    try {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      setTimeout(() => {
        setIsCopied(false);
      }, COPIED_FEEDBACK_DURATION);
    } catch (error) {
      console.error("คัดลอกลิงก์ไม่สำเร็จ:", error);
      alert("คัดลอกลิงก์ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง ");
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopyClick}
      aria-label={isCopied ? "คัดลอกลิงก์แล้ว" : "คัดลอกลิงก์"}
      title={"คัดลอกลิงก์"}
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-sky-500 text-sky-500 hover:bg-sky-50"
    >
      {isCopied ? "✓" : <LinkIcon />}
    </button>
  );
}
