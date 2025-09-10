// тип для статьи
export type Article = {
	_id: string // уникальный идентификатор статьи
	abstract: string // заголовок / краткое описание
	web_url: string // сслыка на материал статьи
	pub_date: string // дата публикации (для сортировки)
	source: string // источник статьи
	multimedia?: { url: string }[] // массив ссылок на изображения
}

// ключ месяца в сторе: "год-месяц" пример "2025-8"
export type MonthKey = `${number}-${number}`
