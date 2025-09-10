import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'

const selectMonths = (s: RootState) => s.news.months
const selectMonthOrder = (s: RootState) => s.news.loadedMonths

// берём сразу всё сгруппированное по датам (YYYY-MM-DD)
export const selectByDay = createSelector(
	[selectMonths, selectMonthOrder],
	(months, order) => {
		// собираем все статьи в один массив по месяцам
		const all = order
			.flatMap(k => months[k] ?? [])
			// сортируем по дате публикации - новые вверху
			.sort((a, b) => +new Date(b.pub_date) - +new Date(a.pub_date))

		// группируем по дню (YYYY-MM-DD)
		const map = new Map<string, typeof all>()
		for (const item of all) {
			const day = new Date(item.pub_date).toISOString().slice(0, 10)
			if (!map.has(day)) map.set(day, [])
			map.get(day)!.push(item)
		}
		// возвращаем массив пар [дата, массив статей]
		// в компоненте мы будем перебирать этот массив .map([day, itmes])
		return Array.from(map.entries())
	}
)
