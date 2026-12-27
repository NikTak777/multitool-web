export class ApiError extends Error {
  readonly status: number

  constructor(status: number) {
    super(status === 404 ? 'Расписание не найдено' : 'Не удалось загрузить данные')
    this.status = status
  }
}

export async function get<T>(path: string, signal: AbortSignal): Promise<T> {
  // Safari before 17.4 lacks AbortSignal.any(). Forward cancellation explicitly.
  const controller = new AbortController()
  const abort = () => controller.abort()
  if (signal.aborted) abort()
  else signal.addEventListener('abort', abort, { once: true })
  const timer = setTimeout(abort, 12_000)

  try {
    const response = await fetch('/api/v1/' + path, { signal: controller.signal })
    if (!response.ok) throw new ApiError(response.status)
    return await response.json()
  } finally {
    clearTimeout(timer)
    signal.removeEventListener('abort', abort)
  }
}
