import { configureStore } from '@reduxjs/toolkit'
import {
	useDispatch,
	useSelector,
	type TypedUseSelectorHook,
} from 'react-redux'
import news from '../features/news/newsSlice'

export const store = configureStore({
	reducer: { news },
	//от dev-предупреждений про медленный middleware
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware({ serializableCheck: false, immutableCheck: false }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// hook для диспатча
export const useAppDispatch: () => AppDispatch = useDispatch

// hook для селектора
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
