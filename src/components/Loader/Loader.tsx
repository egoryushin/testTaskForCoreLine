import s from './Loader.module.scss'

const Loader = () => {
	return (
		<div className={s.row}>
			<span className={s.dot} />
			<span className={s.dot} />
			<span className={s.dot} />
		</div>
	)
}

export default Loader
