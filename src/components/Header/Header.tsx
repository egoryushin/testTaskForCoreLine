import s from './Header.module.scss'

const Header = ({ onMenu }: { onMenu: () => void }) => {
	return (
		<header className={s.wrapper}>
			<button className={s.burger} aria-label='Открыть меню' onClick={onMenu}>
				<span />
				<span />
				<span />
			</button>
			<h1 className={s.title}>Besider</h1>
		</header>
	)
}

export default Header
