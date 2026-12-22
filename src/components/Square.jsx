/* eslint-disable react/prop-types */
const strokes = {
  X:['M22 20 Q44 47 79 80','M78 19 Q53 47 21 81'],
  O:['M55 17 C13 11 3 79 45 83 C88 89 98 21 51 17']
}

export default function Square({mark,index,active,win,disabled,onClick}) {
  return <button className={'cell '+(mark || '')} disabled={disabled} onClick={onClick}
    aria-label={'Клетка '+(index+1)+', '+(mark || 'пусто')}>
    {mark && <svg className={win?'win':''} viewBox="0 0 100 100" aria-hidden="true">
      <g transform={'rotate('+((index*7)%11-5)+' 50 50)'}>
        {strokes[mark].map((d,k) => <g key={d}>
          <path d={d} pathLength="1" fill="none" filter="url(#grain)" stroke="currentColor"
            strokeWidth="8" strokeLinecap="round" className={active?'trace':''}/>
          {active && <g className="tip">
            <animateMotion path={d} begin={k?'.37s':'0s'} dur={mark==='X'?'.30s':'.67s'} fill="freeze"/>
            <g transform="rotate(-42)">
              <rect x="0" y="-4" width="32" height="8" rx="2" fill="currentColor"/>
              <path d="M2 2H31" stroke="#0004" strokeWidth="3"/>
              <ellipse cx="1" rx="1.6" ry="4" fill="#0003"/>
            </g>
          </g>}
        </g>)}
      </g>
    </svg>}
  </button>
}
