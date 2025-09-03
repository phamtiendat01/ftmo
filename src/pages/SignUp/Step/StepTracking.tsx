import React from 'react';
import { CheckCircleOutlined, UserOutlined, MailOutlined, SafetyCertificateOutlined, WalletOutlined } from '@ant-design/icons';

interface StepTrackingProps {
  currentStep: number;
  completedSteps: number[];
}

const StepTracking: React.FC<StepTrackingProps> = ({ currentStep, completedSteps }) => {
  const steps = [
    {
      key: 0,
      title: 'Personal data',
      description: 'Basic information',
      icon: <UserOutlined />
    },
    // {
    //   key: 1,
    //   title: 'Email verification',
    //   description: 'Verify your email',
    //   icon: <MailOutlined />
    // },
    {
      key: 2,
      title: 'Employment and finance',
      description: 'Identity verification',
      icon: <SafetyCertificateOutlined />
    },
    {
      key: 3,
      title: 'Final Step',
      description: 'Activate your account',
      icon: <WalletOutlined />
    }
  ];

  const getStepStatus = (stepKey: number) => {
    if (completedSteps.includes(stepKey)) return 'completed';
    if (stepKey === currentStep) return 'active';
    return 'pending';
  };

  return (
    <div className="w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 h-fit">
      <div className="space-y-2">
        {steps.map((step, index) => {
          const status = getStepStatus(step.key);
          const isLast = index === steps.length - 1;

          return (
            <div key={step.key} className="relative">
              <div className="flex items-start gap-2">
                {/* Step Marker */}
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full flex-shrink-0 transition-all duration-300
                  ${status === 'completed' ? 'bg-green-500' : 
                    status === 'active' ? 'bg-blue-500 shadow-lg shadow-blue-500/50' : 
                    'bg-white/10 border-2 border-white/30'}
                `}>
                  {status === 'completed' ? (
                    <CheckCircleOutlined className="text-white text-xl" />
                  ) : (
                    <div className={`text-sm ${status === 'active' ? 'text-white' : 'text-white/60'}`}>
                      {React.cloneElement(step.icon)}
                    </div>
                  )}
                </div>
                
                {/* Step Content */}
                <div className="flex-1">
                  <div className={`
                    text-md font-semibold transition-colors duration-300
                    ${status === 'completed' ? 'text-green-400' : 
                      status === 'active' ? 'text-blue-400' : 
                      'text-white'}
                  `}>
                    {step.title}
                  </div>
                  <p className="text-xs text-white/80">
                    {step.description}
                  </p>
                </div>
              </div>
              
              {/* Connector Line */}
              {!isLast && (
                <div className={`
                  absolute left-4 top-8 w-0.5 h-10 transition-colors duration-300
                  ${status === 'completed' ? 'bg-green-500' : 
                    status === 'active' ? 'bg-gradient-to-b from-blue-500 to-white/20' : 
                    'bg-white/20'}
                `} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepTracking;
