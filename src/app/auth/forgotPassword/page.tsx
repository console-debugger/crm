'use client';

import { useState } from 'react';
import { Button, Input } from 'components';
import styles from '../auth.module.css'
import { MdEmail } from 'react-icons/md';
import { OtpModal } from 'components/Input/Input';
import { log } from 'utils';
import { QuickLink } from 'components/Button';
import { useValidation } from 'hooks';
import { useRouter } from 'next/navigation';

export default function ForgotPassword() {

  const conpanyName = process.env.NEXT_PUBLIC_COMPANY_NAME

  const { validateEmail } = useValidation()
  const router = useRouter()

  const [email, setEmail] = useState<string>('')
  const [error, setError] = useState('')
  const [otpModal, setOtpModal] = useState(false)


  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
    setError('')
  }

  const handleSubmit = () => {
    if (!validateEmail(email).status) {
      setError(validateEmail(email).error)
    }
    else openOtpModal()
  }

  const openOtpModal = () => setOtpModal(true)

  const closeOtpModal = () => setOtpModal(false)

  const onOtpVerify = (otp: string) => {
    log('otp>', otp)
    if (otp === "1234") {
      alert("OTP Verified Successfully ✅");
    }
    else {
      log('Invalid OTP:', otp)
    }
  }

  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push('/')
  }

  return (
    <div className={styles.page}>
      {otpModal ? <OtpModal
        isOpen={otpModal}
        onVerify={onOtpVerify}
        onClose={closeOtpModal}
      /> :
        <div className={styles.loginBox}>
          <h2 className={styles.title}>{conpanyName}</h2>

          {/* Email Field */}
          <Input
            type='email'
            placeholder='Email'
            icon={<MdEmail />}
            value={email}
            onChange={onChange}
            error={error}
          />
          <QuickLink
            label='Resend ?'
            href=''
            containerClassName={styles.forgotPasswordWrapper}
            linkClassName={styles.quickLink}
          />
          {/* Login Button */}
          <Button
            label='Send OTP'
            onClick={handleSubmit}
          />
          <QuickLink
            label='Login'
            onClick={goBack}
            containerClassName={styles.registerWrapper}
            linkClassName={styles.quickLink}
          />
        </div>}
    </div>
  );
}