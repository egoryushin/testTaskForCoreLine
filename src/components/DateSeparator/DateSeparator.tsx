import s from './DateSeparator.module.scss'

const DateSeparator = ({ day }: { day: string }) => {
	const label = new Date(day).toLocaleDateString(undefined, {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
	})
	return <div className={s.sep}>News for {label}</div>
}

export default DateSeparator
