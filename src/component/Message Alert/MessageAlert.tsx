import { X } from "lucide-react";
import type { MessageAlertProps } from "../../types/Types";

function MessageAlert({ openMsg, msgType, message, setOpenMsg }: MessageAlertProps) {
  return (
    <div
      className={`flex justify-center items-center w-[90vw] max-w-xs min-h-12 z-50 border rounded bg-background absolute top-5 transition-all duration-500 ${
        openMsg ? "right-4" : "-right-full"
      }`}>
        
      {/* text */}
      <p
        className={`capitalize ${
          msgType === "success" ? "text-main" : "text-red-600"
        }`}>
        {message}
      </p>

      {/* close btn */}
      <button
        className="absolute bottom-1 right-1 text-background rounded-full bg-red-800 cursor-pointer"
        onClick={() => setOpenMsg(false)}>
        <X />
      </button>
    </div>
  );
}

export default MessageAlert;
