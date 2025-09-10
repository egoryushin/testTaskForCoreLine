import { useState } from 'react'

import Footer from '../../components/Footer/Footer'
import Header from '../../components/Header/Header'
import NewsList from '../../components/NewsList'
import Sidebar from '../../components/Sidebar/Sidebar'

import s from './Home.module.scss'

export default function Home() {
	const [open, setOpen] = useState(false)
	return (
		<div className={s.shell}>
			<Header onMenu={() => setOpen(true)} />
			<Sidebar open={open} onClose={() => setOpen(false)} />
			<main className={s.content}>
				<NewsList />
			</main>
			<Footer />
		</div>
	)
}
