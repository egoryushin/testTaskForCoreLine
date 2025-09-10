import s from './Sidebar.module.scss'

const items = [
	'SCIENCE',
	'GENERAL',
	'ENTERTAINMENT',
	'TECHNOLOGY',
	'BUSINESS',
	'HEALTH',
	'SPORTS',
]

const Sidebar = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
	return (
		<>
			<div className={s.backdrop} data-open={open} onClick={onClose} />
			<aside
				className={s.panel}
				data-open={open}
				inert={!open}
				aria-modal={open}>
				<button className={s.close} aria-label='Закрыть меню' onClick={onClose}>
					&times;
				</button>
				<nav className={s.menu}>
					{items.map(i => (
						<a className={s.item} key={i} href='#'>
							{i}
						</a>
					))}
				</nav>
			</aside>
		</>
	)
}

export default Sidebar
