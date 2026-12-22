/* eslint-disable react/prop-types */
import Square from './Square'

export default function Board({cells, move, busy, active, winning}) {
  return <div className="board">
    <svg className="grid" viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <filter id="grain" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" result="rough"/>
          <feColorMatrix in="noise" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 3 0 0 -.72"/>
          <feComposite in="rough" operator="in" />
        </filter>
      </defs>
      <g filter="url(#grain)" stroke="#74cbff" strokeWidth="3.6" fill="none" strokeLinecap="round">
        <path d="M101 6 Q97 136 101 294 M199 4 Q203 135 199 295 M6 101 Q164 98 294 100 M5 200 Q146 203 296 198"/>
        <path strokeWidth="1" d="M98 12 L99 288 M202 15 L202 282 M11 98 L290 98 M15 203 L290 201"/>
      </g>
    </svg>
    {cells.map((mark,i)=><Square key={i} mark={mark} index={i} active={active===i}
      win={winning.includes(i)} disabled={busy || !!mark} onClick={()=>move(i)}/>)}
  </div>
}
