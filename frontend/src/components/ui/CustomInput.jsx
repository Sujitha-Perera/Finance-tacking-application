import React, { forwardRef } from "react";

const CustomInput = forwardRef((props, ref) => {
  return (
    <input
      ref={ref}
      {...props}
      className={`w-full px-4 py-2 rounded-xl bg-white/5 text-purple-100 placeholder:text-purple-400 ring-1 ring-white/10 focus:ring-2 focus:ring-violet-600 focus:bg-white/10 outline-none transition-all ${props.className || ""}`}
    />
  );
});

CustomInput.displayName = "CustomInput";
export default CustomInput;
