import React from "react";
import { Zap } from "lucide-react";

const RateLimitUI = () => {
  return (
    <div className=" flex justify-center p-4">
      <div className="mt-10 w-full max-w-4xl 
        bg-[#102915] border border-[#1d3d22] 
        rounded-xl p-5 md:p-7 
        flex flex-col md:flex-row 
        items-start md:items-center gap-5 shadow-lg">

        <div className="bg-[#144d28] p-3 md:p-4 rounded-full flex items-center justify-center">
          <Zap className="w-7 h-7 md:w-9 md:h-9 text-green-400" />
        </div>

        <div className="text-center md:text-left">
          <h1 className="text-lg md:text-xl font-semibold text-green-300">
            Rate Limit Reached
          </h1>

          <p className="text-gray-200 mt-1 text-sm md:text-base">
            You've made too many requests in a short period. Please wait a moment.
          </p>

          <p className="text-gray-400 text-xs md:text-sm mt-1">
            Try again in a few seconds for the best experience.
          </p>
        </div>

      </div>
    </div>
  );
};

export default RateLimitUI;
