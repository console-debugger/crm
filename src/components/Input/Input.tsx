import { forwardRef, useRef, useState } from 'react'
import type { InputHTMLAttributes, ReactNode } from "react";
import styles from './Input.module.css'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { Button } from 'components/Button';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    icon?: ReactNode;
    error?: string;
    type?: string,
    onShowPassword?: () => void,
    showPassword?: boolean,
    wrapperClassName?: string;
    mainWrapperClassName?: string
};

type OtpModalProps = {
    isOpen: boolean;
    onVerify: (otp: string) => void;
    onClose: () => void;
};


export const Input = forwardRef<HTMLInputElement, InputProps>((
    {
        icon,
        error,
        wrapperClassName,
        className,
        type = undefined,
        onShowPassword,
        showPassword,
        mainWrapperClassName,
        ...props
    },
    ref) => {
    return (
        <div className={`${mainWrapperClassName ?? ""}`}>
            <div className={`${styles.inputWrapper} ${wrapperClassName ?? ""}`}>
                {icon && <span className={styles.leftIcon}>{icon}</span>}
                <input
                    ref={ref}
                    className={`${styles.input} ${className ?? ""}`}
                    type={type}
                    {...props}
                />
                {onShowPassword && <span
                    className={styles.rightIcon}
                    onClick={onShowPassword}
                >
                    {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                </span>}
            </div>
            {error && <p className={styles.error}>{error}</p>}
        </div>
    )
})


export const OtpModal = ({
    isOpen,
    onVerify,
    onClose,
}: OtpModalProps) => {
    const [otp, setOtp] = useState(["", "", "", ""]);
    const [error, setError] = useState("");
    const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

    if (!isOpen) return null;

    const handleChange = (value: string, index: number) => {
        if (!/^\d?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 3) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    const handleSubmit = () => {
        const enteredOtp = otp.join("");

        if (enteredOtp.length !== 4) {
            setError("Please enter 4-digit OTP");
            return;
        }

        setError("");
        onVerify(enteredOtp);
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <button className={styles.close} onClick={onClose}>✕</button>

                <h3 className={styles.title}>OTP Verification</h3>
                <p className={styles.subtitle}>
                    Enter the 4-digit code sent to your email
                </p>

                <div className={styles.otpBox}>
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            ref={(el) => {
                                inputsRef.current[index] = el;
                            }}
                            value={digit}
                            maxLength={1}
                            onChange={(e) => handleChange(e.target.value, index)}
                            className={styles.otpInput}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                        />
                    ))}
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <Button
                    label="Verify OTP"
                    onClick={handleSubmit}
                />
            </div>
        </div>

    );
}
