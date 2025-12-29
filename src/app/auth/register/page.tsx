'use client';

import { useState } from 'react';
import { MdEmail, MdWc } from 'react-icons/md';
import { FaKey, FaMobile, FaUser } from 'react-icons/fa';
import styles from '../auth.module.css';
import { Button, Input } from 'components';
import { log } from 'utils';
import { QuickLink } from 'components/Button';
import { Dropdown, DropdownOption } from 'components/Dropdown';
import { useRouter } from 'next/navigation';
import { useValidation } from 'hooks';
import { ROUTE_NAME } from 'routes';

const TYPES = {
    NAME: 'name',
    USERNAAME: 'username',
    GENDER: 'gender',
    MOBILE: 'mobile',
    EMAIL: 'email',
    PASSWORD: 'password',
    CONFIRM_PASSWORD: 'confirmPassword'
}

type FieldState = {
    name: string;
    username: string;
    gender: string;
    mobile: string;
    email: string;
    password: string;
    confirmPassword: string;
    selectedGender: string | number;
};


export default function Register() {

    const initialFieldState: FieldState = {
        name: '',
        username: '',
        gender: '',
        mobile: '',
        email: '',
        password: '',
        confirmPassword: '',
        selectedGender: ''
    }

    const { validateEmail, requireField, validateMatchPassword, validateMobileNo } = useValidation()
    const router = useRouter()

    const [state, setState] = useState<FieldState>(initialFieldState)
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfPassword, setShowConfPassword] = useState(false);
    const [errors, setErrors] = useState<{ name?: string, username?: string, gender?: string, mobile?: string, email?: string; password?: string, confirmPassword?: string, selectedGender?: string }>({});
    const [genderData, setGenderData] = useState<{ label: string, value: string | number }[]>([{ label: 'Male', value: 1 }, { label: 'Female', value: 2 }, { label: 'Others', value: 3 }])


    const conpanyName = process.env.NEXT_PUBLIC_COMPANY_NAME

    const onChange = (type: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setState(prevState => ({ ...prevState, [type]: value }))
        setErrors(prevState => ({ ...prevState, [type]: '' }))
    }

    const onDropdownChange = (option: DropdownOption) => {
        log("options-->", option)
        setState(prevState => ({ ...prevState, selectedGender: option.value }))
        setErrors(prevState => ({ ...prevState, selectedGender: '' }))
    }

    const togglePasswordEye = () => setShowPassword(prevState => !prevState)

    const toggleConfPasswordEye = () => setShowConfPassword(prevState => !prevState)

    const validate = () => {
        let validate = true
        if (!requireField(state.name).status) {
            validate = false
            setErrors(prevState => ({ ...prevState, name: requireField(state.name, 'Name').error }))
        }
        if (!requireField(state.username).status) {
            validate = false
            setErrors(prevState => ({ ...prevState, username: requireField(state.username, 'Username').error }))
        }
        if (!validateMobileNo(state.mobile).status) {
            validate = false
            setErrors(prevState => ({ ...prevState, mobile: validateMobileNo(state.mobile, 'Mobile no.').error }))
        }
        if (!requireField(state.selectedGender).status) {
            validate = false
            setErrors(prevState => ({ ...prevState, selectedGender: requireField(state.selectedGender, 'Gender').error }))
        }
        if (!validateEmail(state.email).status) {
            validate = false
            setErrors(prevState => ({ ...prevState, email: validateEmail(state.email, 'Email address').error }))
        }
        if (!requireField(state.password).status) {
            validate = false
            setErrors(prevState => ({ ...prevState, password: requireField(state.password, 'Password').error }))
        }
        if (!validateMatchPassword(state.password, state.confirmPassword).status) {
            validate = false
            setErrors(prevState => ({ ...prevState, confirmPassword: validateMatchPassword(state.password, state.confirmPassword, 'Confirm Password').error }))
        }
        return validate
    };

    const handleRegister = () => {
        if (validate()) {
            log('Register Success:', { email, password });
        }
    };

    const goBack = () => {
        if (window.history.length > 1) router.back();
        else router.push('/')
    }

    return (
        <div className={styles.page}>
            <div className={styles.loginBox}>
                <h2 className={styles.title}>{conpanyName}</h2>

                {/* Username Field */}
                <Input
                    type='text'
                    placeholder='Name'
                    icon={<FaUser />}
                    value={state.name}
                    onChange={onChange(TYPES.NAME)}
                    error={errors.name}
                    mainWrapperClassName={styles.registerCommonSpacing}
                />
                {/* Username Field */}
                <Input
                    type='text'
                    placeholder='Username'
                    icon={<FaUser />}
                    value={state.username}
                    onChange={onChange(TYPES.USERNAAME)}
                    error={errors.username}
                    mainWrapperClassName={styles.registerCommonSpacing}
                />
                {/* Mobile Field */}
                <Input
                    type='tel'
                    placeholder='Mobile'
                    icon={<FaMobile />}
                    value={state.mobile}
                    onChange={onChange(TYPES.MOBILE)}
                    error={errors.mobile}
                    maxLength={10}
                    mainWrapperClassName={styles.registerCommonSpacing}
                />
                <Dropdown
                    options={genderData}
                    onChange={onDropdownChange}
                    placeholder='Gender'
                    value={state.selectedGender}
                    icon={<MdWc />}
                    error={errors.selectedGender}
                />
                {/* Email Field */}
                <Input
                    type='email'
                    placeholder='Email'
                    icon={<MdEmail />}
                    value={state.email}
                    onChange={onChange(TYPES.EMAIL)}
                    error={errors.email}
                    mainWrapperClassName={styles.registerCommonSpacing}
                />
                {/* Password Field */}
                <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Password'
                    icon={<FaKey />}
                    value={state.password}
                    onChange={onChange(TYPES.PASSWORD)}
                    error={errors.password}
                    onShowPassword={togglePasswordEye}
                    showPassword={showPassword}
                    mainWrapperClassName={styles.passwordWrapper}
                />
                {/* Conf. Password Field */}
                <Input
                    type={showConfPassword ? 'text' : 'password'}
                    placeholder='Confirm Password'
                    icon={<FaKey />}
                    value={state.confirmPassword}
                    onChange={onChange(TYPES.CONFIRM_PASSWORD)}
                    error={errors.confirmPassword}
                    onShowPassword={toggleConfPasswordEye}
                    showPassword={showConfPassword}
                    mainWrapperClassName={styles.passwordWrapper}
                />
                {/* Login Button */}
                <Button
                    label='Register'
                    onClick={handleRegister}
                    buttonClassName={styles.registerButton}
                />
                <QuickLink
                    label='Login'
                    onClick={goBack}
                    containerClassName={styles.registerWrapper}
                    linkClassName={styles.quickLink}
                />
            </div>
        </div>
    );
}
