import React from 'react';
import './otp.scss';

interface RegisterStepProps {
    stepI?: number;
}
const RegisterStep: React.FC<RegisterStepProps> = ({ stepI = 0 }) => {
    return (
        <div className="flex-row items-center justify-center" style={{ display: stepI === 0 ? 'none' : 'flex' }}>
            <StepDetails stepNumber={1} active={stepI >= 1} description='Xác minh' />
            <ArrowStep active={stepI >= 1} />
            <StepDetails stepNumber={2} active={stepI >= 2}  description='Tạo mật khẩu' />
            <ArrowStep active={stepI >= 2}/>
            <StepDetailsComplete active={stepI === 3} description='Hoàn thành' />
        </div>
    )
}

interface StepDetailsProps {
    active?: boolean;
    stepNumber?: number;
    description?: string;
}

const StepDetails: React.FC<StepDetailsProps> = ({ active, stepNumber, description }) => {
    return (
        <div className={`stepDetail` + (active ? '  active' : '')}>
            <div className={'stepDetail-stepNumber '}>
                <h2>
                    {stepNumber}
                </h2>
            </div>
            <div className="stepDetail-description">
                <p>
                    {description}
                </p>
            </div>
        </div>
    )
}


interface StepDetailsCompleteProps {
    active?: boolean;
    description?: string;
}

const StepDetailsComplete: React.FC<StepDetailsCompleteProps> = ({ active, description }) => {
    return (
        <div className={`stepDetail` + (active ? '  active' : '')}>
            <div className={'stepDetail-stepNumber '}>
                <h2>
                    <svg width="24px" height="24px" viewBox="0 0 24 24"  fill={active ? "#17c900" : "#f0f0f0"}  xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.89163 13.2687L9.16582 17.5427L18.7085 8" stroke={active ? "#ffffff" : "#00000042"} stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </h2>
            </div>
            <div className="stepDetail-description">
                <p>
                    {description}
                </p>
            </div>
        </div>
    )
}

interface ArrowStepProps {
    active?: boolean;
}
const ArrowStep: React.FC<ArrowStepProps> = ({ active }) => {
    return (
        <div className="stepArrow-horizontal">
            <svg width="120" height="15" viewBox="0 0 140 24" fill={active ? "#17c900" : "rgba(0,0,0,.26)"} xmlns="http://www.w3.org/2000/svg">

                <path d="m 0 13 H 128 L 128 11 H 0 M 128 5 L 136 12 L 128 20 H 128 Z" fill={active ? "#17c900" : "#f0f0f0"} />

            </svg>
        </div>
    )
}
export default RegisterStep;