import { ComponentProps } from "react"
import { twMerge } from "tailwind-merge"

export type ActionButtonProps=ComponentProps<'button'>
export const ActionButton=({children,className,...props}:ActionButtonProps)=>{
    return <button className={
        twMerge(
            'px-2 py-2 rounded-md border border-[var(--border-color)] hover:bg-[var(--bg-hover)] transition-colors duration-100 text-[var(--text-primary)]',
            className
        )
    }
    {...props}>
        {children}
    </button>
}