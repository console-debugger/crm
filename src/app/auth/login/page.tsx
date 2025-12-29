'use client';

import { useState } from 'react';
import { MdEmail } from 'react-icons/md';
import { FaKey } from 'react-icons/fa';
import styles from '../auth.module.css';
import { Button, Input } from 'components';
import { log } from 'utils';
import { QuickLink } from 'components/Button';
import { useValidation } from 'hooks';
import { ROUTE_NAME } from 'routes';

const TYPES = {
    EMAIL: 'email',
    PASSWORD: 'password'
}

export default function LoginPage() {

    const { validateEmail, requireField } = useValidation()

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const conpanyName = process.env.NEXT_PUBLIC_COMPANY_NAME

    const validate = () => {
        let isValid = true
        if (!validateEmail(email).status) {
            isValid = false
            setErrors(prevState => ({ ...prevState, email: validateEmail(email, 'Email').error }))
        }
        if (!requireField(password).status) {
            isValid = false
            setErrors(prevState => ({ ...prevState, password: requireField(email, 'Password').error }))
        }
        return isValid
    };

    const onChange = (type: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        if (type === TYPES.EMAIL) setEmail(value)
        else if (type === TYPES.PASSWORD) setPassword(value)
    }

    const togglePasswordEye = () => setShowPassword(prevState => !prevState)

    const handleLogin = () => {
        if (validate()) {
            log('Login Success:', { email, password });
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.loginBox}>
                <h2 className={styles.title}>{conpanyName}</h2>

                {/* Email Field */}
                <Input
                    type='email'
                    placeholder='Email'
                    icon={<MdEmail />}
                    value={email}
                    onChange={onChange(TYPES.EMAIL)}
                    error={errors.email}
                />
                {/* Password Field */}
                <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Password'
                    icon={<FaKey />}
                    value={password}
                    onChange={onChange(TYPES.PASSWORD)}
                    error={errors.password}
                    onShowPassword={togglePasswordEye}
                    showPassword={showPassword}
                    mainWrapperClassName={styles.passwordWrapper}
                />
                <QuickLink
                    label='Forgot Password ?'
                    href={ROUTE_NAME.FORGOT_PASSWORD}
                    containerClassName={styles.forgotPasswordWrapper}
                    linkClassName={styles.quickLink}
                />
                {/* Login Button */}
                <Button
                    label='Login'
                    onClick={handleLogin}
                />
                <QuickLink
                    label='Register'
                    href={ROUTE_NAME.REGISTER}
                    containerClassName={styles.registerWrapper}
                    linkClassName={styles.quickLink}
                />
            </div>
        </div>
    );
}
