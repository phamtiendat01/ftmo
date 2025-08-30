import React, { useState, useEffect } from 'react';
import { Button, Input, message, Typography } from "antd";

const { Title, Text } = Typography;

interface StepEmailProps {
  setCurrentStep: (step: number) => void;
  profileData: any;
  setCompletedSteps: (steps: number[]) => void;
  completedSteps: number[];
}

const StepEmail: React.FC<StepEmailProps> = ({
  setCurrentStep,
  profileData,
  setCompletedSteps,
  completedSteps
}) => {
  const [verificationCode, setVerificationCode] = useState('');
  const [timeLeft, setTimeLeft] = useState(50);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVerifyCode = async () => {
    if (!verificationCode || verificationCode.length !== 6) {
      message.error('Please enter a 6-digit verification code!');
      return;
    }

    setIsVerifying(true);
    
    setTimeout(() => {
      if (verificationCode === '123456') {
        message.success('Email verification successful!');

        if (!completedSteps.includes(1)) {
          setCompletedSteps([...completedSteps, 1]);
        }
        
        setIsVerifying(false);
        setTimeout(() => {
          setCurrentStep(2);
        }, 1000);
      } else {
        message.error('The verification code is incorrect! Please try again.');
        setIsVerifying(false);
      }
    }, 2000);
  };

  const handleResendCode = async () => {
    setIsResending(true);
    
    setTimeout(() => {
      setTimeLeft(300);
      setCanResend(false);
      setIsResending(false);
      message.success('Verification code resent successfully!');
    }, 1500);
  };

  const handleSkip = () => {
    setCurrentStep(2);
  };

  return (
    <div className="email-verification-step">
      <div className="text-center mb-4">
        <Title level={3} className="text-white mb-2">
          Email Verification
        </Title>
        <Text className="!text-gray-300 text-lg">
          We have sent a verification code to <strong className="text-white !underline">{profileData.email}</strong>
        </Text>
      </div>

      <div className="verification-form max-w-md mx-auto">
        <div className="mb-4">
          <Input
            size="large"
            placeholder="Enter 6-digit code"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value)}
            maxLength={6}
            className="custom-input !rounded-full !bg-transparent !text-white placeholder:!text-gray-400 placeholder:!text-[15px]"
          />
        </div>

        <div className="mb-6 text-center">
          {!canResend ? (
            <Text className="!text-gray-400">
              Re-send code in {formatTime(timeLeft)}
            </Text>
          ) : (
            <Button 
              type="link" 
              onClick={handleResendCode} 
              loading={isResending}
              className="text-blue-400 hover:text-blue-300 p-0 h-auto"
            >
              Re-send verification code
            </Button>
          )}
        </div>

        <div className="flex gap-3">
          <Button
            type="default"
            size="large"
            onClick={handleSkip}
            className="flex-1 h-12 bg-transparent !border-orange-500/30 text-white hover:!bg-orange-400 hover:!border-orange-500/50"
          >
            Skip
          </Button>

          <Button
            type="primary"
            size="large"
            onClick={handleVerifyCode}
            disabled={verificationCode.length !== 6}
            loading={isVerifying}
            className="flex-1 h-12 bg-blue-600 hover:bg-blue-700 border-blue-600 hover:border-blue-700"
          >
            Verify
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StepEmail;
