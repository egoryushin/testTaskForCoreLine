import {
	createAsyncThunk,
	createSlice,
	type PayloadAction,
} from '@reduxjs/toolkit'
import type { Article, MonthKey } from './types'

// типы агрументов запрос / ответ
type FetchArgs = { year: number; month: number }
type FetchResult = { key: MonthKey; docs: Article[] }

// статусы загрузки (для ui)
type Status = 'idle' | 'loading' | 'succeeded' | 'failed'

// состояние слайса
type State = {
	months: Record<MonthKey, Article[]> // сгруппированные статьи по ключу [год - месяц]
	loadedMonths: MonthKey[] // загруженные месяца
	ids: Record<string, true> // уникализация по _id
	status: Status // статус последнего запроса
	error?: string // если упало с ошибкой
	newestSeen?: string // самая свежая статья
}

const API_URL = (import.meta.env.VITE_API_URL as string).replace(/\/+$/, '')
const API_KEY = import.meta.env.VITE_API_KEY as string

// вспомогательная функция для генерации ключа вида (год - месяц)
const buildMonthKey = (y: number, m: number) => `${y}-${m}` as MonthKey

// асинхронный thunk
export const fetchMonth = createAsyncThunk<FetchResult, FetchArgs>(
	'news/fetchMonth',
	async ({ year, month }) => {
		const res = await fetch(
			`${API_URL}/${year}/${month}.json?api-key=${API_KEY}`
		)
		if (!res.ok) throw new Error(`NYT ${res.status}`)
		const data = await res.json()
		const docs: Article[] = data?.response?.docs ?? []
		return { key: buildMonthKey(year, month), docs }
	}
)

const initialState: State = {
	months: {},
	loadedMonths: [],
	ids: {},
	status: 'idle',
}

const newsSlice = createSlice({
	name: 'news',
	initialState,
	reducers: {
		// добавляем новые статьи в начало
		prependNew(state, action: PayloadAction<Article[]>) {
			const fresh = action.payload.filter(a => !state.ids[a._id])
			for (const a of fresh) {
				state.ids[a._id] = true
				const d = new Date(a.pub_date)
				const key = buildMonthKey(d.getUTCFullYear(), d.getUTCMonth() + 1)
				state.months[key] ??= []
				state.months[key].unshift(a) // добавляем в начало
			}
			if (fresh.length) state.newestSeen = fresh[0].pub_date
		},
	},
	extraReducers: builder => {
		builder
			.addCase(fetchMonth.pending, s => {
				s.status = 'loading'
				s.error = undefined
			})
			.addCase(fetchMonth.fulfilled, (s, { payload }) => {
				s.status = 'succeeded'

				// фильтр + сортировка по дате (по убыванию)
				const list = (payload.docs ?? [])
					.filter(a => a.web_url && a.pub_date && a.abstract)
					.sort((a, b) => +new Date(b.pub_date) - +new Date(a.pub_date))

				// уникализация по _id
				const unique: Article[] = []
				for (const a of list) {
					if (!s.ids[a._id]) {
						s.ids[a._id] = true
						unique.push(a)
					}
				}
				// добавляем в "месяц"
				s.months[payload.key] = [...(s.months[payload.key] ?? []), ...unique]
				// отмечаем как загруженный
				if (!s.loadedMonths.includes(payload.key))
					s.loadedMonths.push(payload.key)
				// если нет свежей статьи, то берем самую свежую из загруженных
				if (!s.newestSeen && unique[0]) s.newestSeen = unique[0].pub_date
			})
			.addCase(fetchMonth.rejected, (s, a) => {
				s.status = 'failed'
				s.error = a.error.message
			})
	},
})

export default newsSlice.reducer
export const { prependNew } = newsSlice.actions
