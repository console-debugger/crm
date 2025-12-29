'use client';

import { useState, ReactNode } from 'react';
import styles from './Dropdown.module.css';
import { MdKeyboardArrowDown } from 'react-icons/md';

export type DropdownOption = {
    label: string;
    value: string | number;
};

type DropdownProps = {
    value?: string | number;
    options: DropdownOption[];
    placeholder?: string;
    icon?: ReactNode;
    error?: string;
    onChange: (value: DropdownOption) => void;
    wrapperClassName?: string;
    mainWrapperClassName?: string;
};

export const Dropdown = ({
    value,
    options,
    placeholder = 'Select option',
    icon,
    error,
    onChange,
    wrapperClassName,
    mainWrapperClassName,
}: DropdownProps) => {
    const [open, setOpen] = useState(false);

    const selectedLabel =
        options.find((o) => o.value === value)?.label || placeholder;

    return (
        <div className={`${styles.mainWrapper} ${mainWrapperClassName ?? ''}`}>
            <div
                className={`${styles.dropdownWrapper} ${wrapperClassName ?? ''}`}
                onClick={() => setOpen((prev) => !prev)}
            >
                {icon && <span className={styles.leftIcon}>{icon}</span>}

                <div className={`${styles.selectedValue} ${value ? styles.selectedDropdownValue : styles.dropdownPlaceholder}`}>{selectedLabel}</div>

                <span className={styles.rightIcon}>
                    <MdKeyboardArrowDown
                        className={open ? styles.rotate : ''}
                    />
                </span>
            </div>

            {open && (
                <ul className={styles.menu}>
                    {options.map((opt) => (
                        <li
                            key={opt.value}
                            onClick={() => {
                                onChange(opt);
                                setOpen(false);
                            }}
                            className={`${styles.menuItem} ${value === opt.value ? styles.active : ''
                                }`}
                        >
                            {opt.label}
                        </li>
                    ))}
                </ul>
            )}

            {error && <p className={styles.error}>{error}</p>}
        </div>
    );
};
