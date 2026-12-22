import { useState, useRef, useEffect } from 'react'
import Board from './components/Board'
import { play, silence } from './sound'
import './App.css'

const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
const names = { X:'крестики', O:'нолики' }

export default function App() {
  const [moves, setMoves] = useState([])
  const [step, setStep] = useState(0)
  const [drawing, setDrawing] = useState(false)
  const [sound, setSound] = useState(true)
  const timer = useRef()
  useEffect(() => () => { clearTimeout(timer.current); silence() }, [])

  const cells = Array(9).fill(null)
  moves.slice(0,step).forEach((cell,i) => { cells[cell] = i%2 ? 'O':'X' })
  const winning = lines.filter(([a,b,c]) => cells[a] && cells[a]===cells[b] && cells[a]===cells[c]).flat()
  const winner = cells[winning[0]]
  const turn = (step - Number(drawing))%2 ? 'O':'X'
  const done = winner || step===9
  const message = drawing ? 'Ходят ' + names[turn] : winner ? 'Победили ' + names[winner] + '!' :
    done ? 'Ничья!' : 'Ходят ' + names[turn]

  function move(i) {
    if (drawing || done || cells[i]) return
    setMoves([...moves.slice(0,step),i])
    setStep(step+1)
    setDrawing(true)
    const wins = lines.some(line => line.every(n => n===i || cells[n]===turn))
    timer.current = setTimeout(() => setDrawing(false), 700)
    if (sound) play(turn,wins)
  }
  function jump(n,reset=false) {
    clearTimeout(timer.current)
    silence()
    if (reset) setMoves([])
    setDrawing(false)
    setStep(n)
  }

  return <main>
    <button className="sound" aria-label="Звук" aria-pressed={sound}
      onClick={() => { silence(); setSound(!sound) }}>
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M4 12 L10 12 17 6 17 26 10 20 4 20Z"/>
        <path d={sound?'M21 11 Q25 16 21 21 M25 7 Q33 16 25 25':'M21 12L29 20 M29 12L21 20'}/>
      </svg>
    </button>
    <h1>Крестики<span>–</span>нолики</h1>
    <div className="players">
      {['X','O'].map(mark => <div key={mark} className={'player '+mark}
        data-active={(drawing || !done) && turn===mark} aria-hidden="true">
        <i/>{mark}
      </div>)}
      <strong role="status">{message}</strong>
    </div>
    <Board cells={cells} move={move} busy={Boolean(done || drawing)}
      active={drawing ? moves[step-1] : -1} winning={drawing ? [] : winning}/>
    <footer>
      <button aria-label="Отменить ход" disabled={!step} onClick={() => jump(step-1)}>↶</button>
      <button className="new" onClick={() => jump(0,true)}>Новая игра</button>
      <button aria-label="Повторить ход" disabled={step===moves.length} onClick={() => jump(step+1)}>↷</button>
    </footer>
    <select aria-label="История ходов" value={step} onChange={e=>jump(Number(e.target.value))}>
      <option value={0}>Начало партии</option>
      {moves.map((cell,i)=><option key={i} value={i+1}>Ход {i+1} · {i%2?'O':'X'} · {'ABC'[cell%3]}{1+Math.floor(cell/3)}</option>)}
    </select>
  </main>
}
