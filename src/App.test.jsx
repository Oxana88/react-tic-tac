// @vitest-environment jsdom
import { beforeEach, afterEach, expect, test, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App'
import { play, silence } from './sound'

vi.mock('./sound', () => ({ play: vi.fn(), silence: vi.fn() }))

beforeEach(() => {
  vi.useFakeTimers()
  vi.clearAllMocks()
  render(<App />)
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

// Cells are numbered from 1 to 9, left to right, top to bottom.
const cell = n => screen.getByLabelText(new RegExp('^Клетка ' + n + ','))
const status = () => screen.getByRole('status').textContent
const click = name => fireEvent.click(screen.getByRole('button', { name }))
const finish = () => act(() => { vi.advanceTimersByTime(700) })

function moves(...sequence) {
  for (const n of sequence) {
    fireEvent.click(cell(n))
    finish()
  }
}

test('X starts on an empty board with no history', () => {
  expect(screen.getAllByLabelText(/, пусто$/)).toHaveLength(9)
  expect(status()).toBe('Ходят крестики')
  expect(screen.getByLabelText('Отменить ход').disabled).toBe(true)
})

test('drawing locks other cells and occupied cells cannot be overwritten', () => {
  fireEvent.click(cell(1))
  expect(cell(2).disabled).toBe(true)
  fireEvent.click(cell(2))
  finish()
  expect(cell(2).disabled).toBe(false)
  fireEvent.click(cell(1))
  expect(cell(1).getAttribute('aria-label')).toBe('Клетка 1, X')
  expect(status()).toBe('Ходят нолики')
  expect(play).toHaveBeenCalledTimes(1)
  expect(play).toHaveBeenCalledWith('X', false)
})

test.each([
  [1,2,3], [4,5,6], [7,8,9],
  [1,4,7], [2,5,8], [3,6,9],
  [1,5,9], [3,5,7],
])('X wins on %i-%i-%i and only winning marks celebrate', (a,b,c) => {
  const others = [1,2,3,4,5,6,7,8,9].filter(n => ![a,b,c].includes(n))
  moves(a,others[0],b,others[1],c)
  expect(status()).toBe('Победили крестики!')
  expect(play).toHaveBeenLastCalledWith('X', true)
  for (const n of [a,b,c]) expect(cell(n).querySelector('.win')).toBeTruthy()
  for (const n of others) {
    expect(cell(n).disabled).toBe(true)
    expect(cell(n).querySelector('.win')).toBeNull()
  }
})

test('O can win and undo removes the celebration', () => {
  moves(1,3,2,5,9,7)
  expect(status()).toBe('Победили нолики!')
  expect(play).toHaveBeenLastCalledWith('O', true)
  click('Отменить ход')
  expect(status()).toBe('Ходят нолики')
  expect(cell(7).disabled).toBe(false)
  expect(cell(3).querySelector('.win')).toBeNull()
})

test('a full board without a winner is a draw', () => {
  moves(1,2,3,5,4,6,8,7,9)
  expect(status()).toBe('Ничья!')
  expect(play).toHaveBeenLastCalledWith('X', false)
})

test('a win on move nine takes precedence over a draw', () => {
  moves(1,2,3,4,5,7,6,8,9)
  expect(status()).toBe('Победили крестики!')
})

test('redo restores a move and branching discards the old future', () => {
  moves(1,2,3)
  click('Отменить ход')
  click('Повторить ход')
  expect(cell(3).getAttribute('aria-label')).toBe('Клетка 3, X')
  fireEvent.change(screen.getByLabelText('История ходов'), { target: { value: '1' } })
  moves(5)
  expect(cell(5).getAttribute('aria-label')).toBe('Клетка 5, O')
  expect(cell(2).disabled).toBe(false)
  expect(cell(3).disabled).toBe(false)
  expect(screen.getAllByRole('option')).toHaveLength(3)
  expect(screen.getByLabelText('Повторить ход').disabled).toBe(true)
})

test('restart cancels the pending timer and stops sound', () => {
  fireEvent.click(cell(5))
  click('Новая игра')
  expect(silence).toHaveBeenCalled()
  expect(vi.getTimerCount()).toBe(0)
  finish()
  expect(status()).toBe('Ходят крестики')
  expect(screen.getAllByLabelText(/, пусто$/)).toHaveLength(9)
})

test('muting suppresses audio until sound is enabled again', () => {
  click('Звук')
  moves(4)
  expect(play).not.toHaveBeenCalled()
  click('Звук')
  moves(7)
  expect(play).toHaveBeenCalledWith('O', false)
})
