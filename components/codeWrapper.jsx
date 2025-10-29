"use client";
import React, { useEffect, useRef, useState } from "react";
import { HiOutlineDuplicate } from "react-icons/hi";

import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";

hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage('xml', require('highlight.js/lib/languages/xml'));

export default function CodeWrapper({ code , desc}) {

  const [clicked , setClicked] = useState(false)

  const codeRef = useRef(null);

  useEffect(() => {
    if (codeRef.current) {
      hljs.highlightElement(codeRef.current);
    }
  }, [code]);

  return (
    <>
    <div className="bg-[#282C34] max-w-[91%] rounded-xl relative overflow-hidden flex">
      <div className="flex-1  overflow-x-auto">
        <pre className="">
          <code className="text-xs " ref={codeRef}>
            {code}
          </code>
        </pre>
      </div>
      <button onClick={() => navigator.clipboard.writeText(code)} className="p-3  h-full flex items-center gap-1 cursor-pointer text-xl group">
        <HiOutlineDuplicate />
        <p className={`text-xs max-h-4 overflow-hidden w-0 group-focus:w-10 transition-all`}>Copied</p>  
      </button>
    </div>
    {desc && <p className="text-sm text-zinc-200">- {desc}</p>}
    </>
  );
}