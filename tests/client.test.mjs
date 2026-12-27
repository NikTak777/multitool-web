import test from 'node:test'
import assert from 'node:assert/strict'
import { get, ApiError } from '../src/api/client.ts'

test('Загрузка групп без статических методов AbortSignal в Safari', async t => {
  const methods = ['any', 'timeout']
  for (const key of methods) {
    const descriptor = Object.getOwnPropertyDescriptor(AbortSignal, key)
    if (descriptor) {
      delete AbortSignal[key]
      t.after(() => Object.defineProperty(AbortSignal, key, descriptor))
    }
  }
  const payload = { data: ['ИДБ-23-10'] }
  t.mock.method(globalThis, 'fetch', async (url, { signal }) => {
    assert.equal(url, '/api/v1/group/')
    assert.equal(signal.aborted, false)
    return Response.json(payload)
  })
  assert.deepEqual(await get('group/', new AbortController().signal), payload)
})

function pendingFetch(url, { signal }) {
  return new Promise((_, reject) => {
    if (signal.aborted) reject(signal.reason)
    else signal.addEventListener('abort', () => reject(signal.reason), { once: true })
  })
}

test('Отмена запроса при смене дня и до начала загрузки', async t => {
  t.mock.method(globalThis, 'fetch', pendingFetch)
  const controller = new AbortController()
  const request = get('group/', controller.signal)
  controller.abort()
  await assert.rejects(request, { name: 'AbortError' })
  await assert.rejects(get('group/', controller.signal), { name: 'AbortError' })
})

test('Тайм-аут в 12 секунд действует и при чтении тела ответа', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  let signal
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    signal = options.signal
    return { ok: true, json: () => pendingFetch(url, options) }
  })
  const request = get('group/', new AbortController().signal)
  await Promise.resolve()
  t.mock.timers.tick(11999)
  assert.equal(signal.aborted, false)
  t.mock.timers.tick(1)
  await assert.rejects(request, { name: 'AbortError' })
})

test('Ошибки API сохраняют HTTP-статус', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 404 }))
  await assert.rejects(get('group/', new AbortController().signal),
    error => error instanceof ApiError && error.status === 404)
})
