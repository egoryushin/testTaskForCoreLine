import type { Article } from '../../features/news/types'
import s from './NewsItem.module.scss'

// префикс для картинок из NYT
const NYT_MEDIA = 'https://www.nytimes.com/'

const NewsItem = ({ article }: { article: Article }) => {
	// первая картинка в массиве multimedia
	const img = article.multimedia?.[0]?.url
		? NYT_MEDIA + article.multimedia[0].url
		: undefined
	// форматируем дату в читаемый вид (10 Сентября 2023, 14:30)
	const date = new Date(article.pub_date).toLocaleString(undefined, {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	})
	return (
		<a
			className={s.item}
			href={article.web_url}
			target='_blank'
			rel='noopener noreferrer'>
			{img && (
				<img
					className={s.thumb}
					src={img}
					alt={article.abstract}
					loading='lazy'
				/>
			)}
			<div className={s.meta}>
				<div className={s.source}>{article.source || 'The New York Times'}</div>
				<div className={s.title}>{article.abstract}</div>
				<div className={s.time}>{date}</div>
			</div>
		</a>
	)
}

export default NewsItem
