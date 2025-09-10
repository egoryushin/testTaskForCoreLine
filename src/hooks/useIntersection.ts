// Хук для бесконечного скроллинга
import { useEffect, useRef } from 'react'

export function useIntersection(
	onIntersection: () => void, // функция вызываемая при появлении элемента в зоне видимости
	rootMargin = '400px' // отступ от края экрана, для срабатывания обозревателя
) {
	const ref = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		if (!ref.current) return

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) onIntersection()
			},
			{ rootMargin }
		)

		observer.observe(ref.current)

		return () => observer.disconnect()
	}, [onIntersection, rootMargin])

	return ref
}
