"use client";

import { useId } from "react";

/** Front and proof reverse, illustrated at the 22 by 32 study proportions. */
export default function Pendant({ back = false, className }: { back?: boolean; className?: string }) {
  const id = useId().replace(/:/g, "");
  const paint = (key: string) => "url(#" + id + key + ")";
  const outline = "M-100 -155 Q0 -165 100 -155 Q110 -154 110 -144 Q100 0 110 144 Q110 154 100 155 Q0 165 -100 155 Q-110 154 -110 144 Q-100 0 -110 -144 Q-110 -154 -100 -155Z";
  return (
    <svg className={className} viewBox="-230 -305 460 550" role="img"
      aria-label={back ? "Designer’s proof, 0/100. Long after a star has faded, its light travels on." : "Eighth Door Chain. Crossed curves above a four-point silver star."}>
      <defs>
        <linearGradient id={id+"silver"} x2="95%" y2="36%">
          {["#939897","#efeee9","#c2c2bf","#f9f8f2","#aaa9a5"].map((c,i) =>
            <stop key={c} offset={i/4} stopColor={c}/>)}
        </linearGradient>
        <linearGradient id={id+"edge"}>
          {["#555957","#faf9f2","#81817e","#ffffff","#535250"].map((c,i) =>
            <stop key={c} offset={i/4} stopColor={c}/>)}
        </linearGradient>
        <pattern id={id+"satin"} width="7" height="1.75" patternUnits="userSpaceOnUse">
          <path d="M0 0H7" stroke="#42413e" strokeWidth=".42"/>
        </pattern>
        <pattern id={id+"dust"} width="6" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r=".65" fill="#222"/><circle cx="5" cy="5" r=".8" fill="#fff"/>
          <circle cx=".5" cy="6" r=".4" fill="#27241f"/>
        </pattern>
      </defs>
      {[-1,1].map(side => <g key={side} transform={"scale("+side+" 1)"}>
        {Array.from({ length: 19 }, (_,i) =>
          <rect key={i} x="-6.9" y={i%2 ? -1.35 : -3.2} width="14" height={i%2 ? 2.7 : 6.4}
            rx="3" transform={"translate("+(i*10.4)+" "+(-185-4*i-.24*i*i)+") rotate("+(-21-2*i)+")"}
            stroke={paint("edge")} strokeWidth="2" fill="none"/>)}
      </g>)}
      <g style={{filter:"drop-shadow(3px 9px 10px rgba(0,0,0,.26))"}}>
        <path d={outline} fill={paint("edge")} transform="translate(1 4)"/>
        <path d={outline} fill={paint("silver")} stroke="#131414" strokeWidth="4"/>
        <path d={outline} fill={paint("satin")} opacity=".38"/>
        <circle cy="-123.5" r="12" fill="#191b1b" stroke={paint("edge")} strokeWidth="2"/>
        <ellipse rx="9" ry="43" cy="-162" fill="none" stroke={paint("edge")} strokeWidth="8"/>
        {back ? <>
          <path d="M-78 133 L83 -131" stroke="#585753" strokeWidth="1.35"/>
          <g textAnchor="middle" fill="#44413e" fontFamily="Georgia, serif">
            <text x="-51" y="-25" fontSize="16">0/100</text>
            <text x="-51" y="1" fontSize="23">N</text>
          </g>
          <g textAnchor="end" fill="#393934" fontFamily="Arial, sans-serif" fontSize="10" letterSpacing=".8">
            {["LONG","AFTER","A STAR","HAS FADED,","ITS LIGHT","TRAVELS ON."].map((s,i)=>
              <text key={s} x="81" y={42+i*17}>{s}</text>)}
          </g>
        </> : <>
          <path d="M-42 -53 C-53 -70 -34 -92 -14 -67 S28 -5 43 -28 Q48 -38 39 -36 M-25 -19 C-47 -10 -48 -33 -30 -43 S58 -78 32 -88 Q23 -92 20 -83"
            stroke="#454543" strokeWidth="3.3" strokeLinecap="round" fill="none"/>
          <path d="M-56.5 0H56.5" stroke="#575754" strokeWidth="1.6"/>
          <path d="M-101 3H101L107 145Q107 152 98 152Q0 161 -98 152Q-107 152 -107 145Z" fill={paint("dust")} opacity=".26"/>
          <g transform="translate(0 75.5) scale(1 .763)">
            {["#fafafa","#858583","#e6e5e1","#444541","#b1b3b0","#ffffff","#747977","#dededc"].map((fill,i)=>
              <path key={fill} fill={fill} transform={"rotate("+90*Math.floor(i/2)+")"}
                d={i%2 ? "M0 0L22 -22Q36 -7 59 0Z" : "M0 0V-59Q7 -36 22 -22Z"}/>)}
          </g>
        </>}
      </g>
    </svg>
  );
}
