import logo from '../../assets/logo.png'
import s from './Footer.module.scss'

const Footer = () => {
	return (
		<footer className={s.wrap}>
			<div className={s.links}>
				<a href='#'>Log In</a>
				<a href='#'>About Us</a>
				<a href='#'>Publishers</a>
				<a href='#'>Sitemap</a>
			</div>

			<div className={s.powered}>Powered by</div>
			<img className={s.logo} src={logo} alt='Логотип' />

			<div className={s.copy}>© 2025 Besider. Inspired by Insider</div>
		</footer>
	)
}

export default Footer
