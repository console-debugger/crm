import { ButtonHTMLAttributes } from "react"
import styles from './Button.module.css'
import Link, { LinkProps } from "next/link"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    label: string,
    buttonClassName?: string
}

type QuickLinkProps = Omit<LinkProps, 'href'> & {
    label: string,
    containerClassName?: string,
    linkClassName?: string
    href?: string
}

export const Button: React.FC<ButtonProps> = ({
    label,
    buttonClassName,
    ...props
}) => {
    return (
        <button {...props} className={`${styles.primaryButton} ${buttonClassName}`}>{label}</button>
    )
}

export const QuickLink: React.FC<QuickLinkProps> = ({
    href = '',
    label = '',
    containerClassName,
    linkClassName,
    ...props
}) => {
    return (
        <div className={`${styles.anchorWrapper} ${containerClassName}`}>
            <Link {...props} className={`${styles.linkClassName} ${linkClassName ?? ''}`} scroll={false} href={href}>{label}</Link>
        </div>
    )
}