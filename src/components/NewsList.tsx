import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../app/store'
import { fetchMonth, prependNew } from '../features/news/newsSlice'
import { selectByDay } from '../features/news/selectors'
import { useIntersection } from '../hooks/useIntersection'
import DateSeparator from './DateSeparator/DateSeparator'
import Loader from './Loader/Loader'
import NewsItem from './NewsItem/NewsItem'

// вспомогательная функция для получения предыдущего месяца от (y, m)
function prevYearMonth(y: number, m: number) {
	const d = new Date(Date.UTC(y, m - 2, 1))
	return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1 }
}

const NewsList = () => {
	const dispatch = useAppDispatch()
	const byDay = useAppSelector(selectByDay)

	// стартовый месяц и год для загрузки, по умолчанию текущий год и месяц
	const START_YEAR =
		Number(import.meta.env.VITE_START_YEAR) || new Date().getUTCFullYear()
	const START_MONTH =
		Number(import.meta.env.VITE_START_MONTH) || new Date().getUTCMonth() + 1

	// курсор указывает, от какого месяца идём назад при скролле
	const [cursor, setCursor] = useState({ year: START_YEAR, month: START_MONTH })

	// чтобы не делать параллельные запросы
	const [isLoading, setIsLoading] = useState(false)

	useEffect(() => {
		setIsLoading(true)
		dispatch(fetchMonth(cursor)).finally(() => setIsLoading(false))
	}, [dispatch])

	// загрузка следующего месяца при скролле в конец
	const loadMore = useCallback(() => {
		if (isLoading) return
		const next = prevYearMonth(cursor.year, cursor.month)
		setCursor(next)
		setIsLoading(true)
		dispatch(fetchMonth(next)).finally(() => setIsLoading(false))
	}, [cursor, isLoading, dispatch])

	// Sentinel для бесконечного скролла
	const sentinelRef = useIntersection(loadMore)

	useEffect(() => {
		const id = setInterval(async () => {
			const now = new Date()
			const year = now.getUTCFullYear()
			const month = now.getUTCMonth() + 1

			// тянем текущий месяц
			const action = await dispatch(fetchMonth({ year: year, month: month }))

			// если ок — добавляем свежие в начало
			if (fetchMonth.fulfilled.match(action)) {
				const fresh = action.payload.docs
					.slice()
					.sort((a, b) => +new Date(b.pub_date) - +new Date(a.pub_date))
				dispatch(prependNew(fresh.slice(0, 30))) // хватит верхушки; дубли отфильтруются в редьюсере
			}
		}, 30_000)

		return () => clearInterval(id)
	}, [dispatch])

	// рендер блоков новостей, сгруппированных по дням
	const content = useMemo(
		() =>
			byDay.map(([day, items]) => (
				<section key={day}>
					<DateSeparator day={day} />
					{items.map(a => (
						<NewsItem key={a._id} article={a} />
					))}
				</section>
			)),
		[byDay]
	)

	return (
		<>
			{content}
			<div ref={sentinelRef as any}>{isLoading && <Loader />}</div>
		</>
	)
}

export default NewsList
