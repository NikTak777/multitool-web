import test from 'node:test'
import assert from 'node:assert/strict'
import { week, validDate, monthStart, shift, openingDay, lessonCount } from '../src/utils/date.ts'
import { parseSubgroup } from '../src/types/group.ts'
import { mergeLessons } from '../src/utils/lessons.ts'

test('Переходы между годами, неделями и високосными месяцами', () => {
  assert.deepEqual(week('2027-01-03'), [
    '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31',
    '2027-01-01', '2027-01-02', '2027-01-03',
  ])
  assert.equal(shift('2026-12-31', 7), '2027-01-07')
  assert.equal(monthStart('2028-03-31', -1), '2028-02-01')
  assert.equal(validDate('2028-02-29'), true)
  assert.equal(validDate('2026-02-29'), false)
  assert.equal(validDate(null), false)
})

test('Открытие сегодняшнего дня и расписания завершившегося семестра', () => {
  const dates = ['2026-12-08', '2026-12-14', '2026-12-19']
  assert.equal(openingDay('2026-12-27', dates), '2026-12-14')
  assert.equal(openingDay('2026-12-02', dates), '2026-12-08')
  assert.equal(openingDay('2026-12-12', dates), '2026-12-12')
  assert.equal(openingDay('2026-12-27', []), '2026-12-27')
})

test('Латинские и русские подгруппы в ссылке и подписи', () => {
  assert.deepEqual(['а', 'B', 'Б', 'A', 'bad', null].map(parseSubgroup), ['A', 'B', 'B', 'A', 'Common', 'Common'])
  assert.deepEqual([1, 3, 5, 11, 21].map(lessonCount), ['1 пара', '3 пары', '5 пар', '11 пар', '21 пара'])
})

test('Общая пара у преподавателя выводится один раз, с сохранением аудитории и подгруппы', () => {
  const lecture = { title: 'Базы данных', type: 'Lecture', time: { start:'8:30', end:'10:05' }, classroom:'401', group:'Г1' }
  const lessons = mergeLessons([lecture, { ...lecture, group:'Г2' }, { ...lecture, classroom:'402' }, { ...lecture, subgroup:'A' }])
  assert.equal(lessons.length, 3)
  assert.equal(lessons[0].group, 'Г1, Г2')
  assert.equal(lecture.group, 'Г1')
})
