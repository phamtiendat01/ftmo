import React, { useRef } from 'react';

function OTPBox({
    otp,
    setOtp,
}: {
    otp: string;
    setOtp: (otp: string) => void;
}) {
    const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
        const value = e.target.value.replace(/\D/g, '');
        if (!value) {
            // If input is cleared, update OTP and focus previous
            const newOtp = otp.substring(0, idx) + '' + otp.substring(idx + 1);
            setOtp(newOtp.padEnd(6, ''));
            if (idx > 0) inputsRef.current[idx - 1]?.focus();
            return;
        }
        // Only take the first digit
        const digit = value[0];
        const newOtp = otp.substring(0, idx) + digit + otp.substring(idx + 1);
        setOtp(newOtp.padEnd(6, ''));
        // Move to next input
        if (idx < 5) inputsRef.current[idx + 1]?.focus();
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
        if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
            inputsRef.current[idx - 1]?.focus();
        }
    };

    return (
        <div style={{ display: 'flex', gap: '10px' }}>
            {[...Array(6)].map((_, idx) => (
                <input
                    key={idx}
                    ref={el => (inputsRef.current[idx] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={otp[idx] || ''}
                    onChange={e => handleChange(e, idx)}
                    onKeyDown={e => handleKeyDown(e, idx)}
                    className="otpInput-box w-12 h-12 text-center text-2xl  focus:outline-none "
                />
            ))}
        </div>
    );
}

export default OTPBox;