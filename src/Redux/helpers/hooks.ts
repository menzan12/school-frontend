import {type TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
// import { RootState } from "..";
import type { RootState, AppDispatch } from "..";

// Use throughout your app instead of plain `useAppDispatch` and `useAppSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;