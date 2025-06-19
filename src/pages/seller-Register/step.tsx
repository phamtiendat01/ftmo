import React, { useEffect, useState } from "react";
import useIsSave from "store/sellerRegister";

interface StepDetalData {
    step: number;
    title: string;
    child: React.ReactNode;
}
interface StepSellerProps {
    data?: StepDetalData[];
    onStepChange?: (step: number) => void;
    allowNext?: boolean;
    allowSave?: boolean;
    onNext?: () => void;
    onPrev?: () => void;
    onSave?: () => void;
    onSubmit?: () => void;
    onCancel?: () => void;
}

const StepSeller: React.FC<StepSellerProps> = ({
    data = [],
    allowNext = false,
    allowSave = false,
    onStepChange,
    onNext,
    onPrev,
    onSave,
    onSubmit,
    onCancel,
}) => {

    React.useEffect(() => {
        if (data.length > 0 && onStepChange) {
            onStepChange(data[0].step);
        }
    }, [data, onStepChange]);

    const [selectedStep, setSelectedStep] = React.useState<number>(data.length > 0 ? data[0].step : 0);
    const {setIsSave, nextStepGlobal} = useIsSave()
    const [isFirst, setIsFirst] = useState<number>(0)

    const handleSave = () => {
        setIsSave(true)
    }

    useEffect(() => {
        if (isFirst !== 0) {
            setSelectedStep(selectedStep + 1)
        }
        setIsFirst(isFirst + 1)
    }, [nextStepGlobal])
    return (
        <div>
            <div className="sellerR-step-container">
                {
                    data.map((item, index) => (
                        <div className={(index === 0) ? `step-item-containerL` : (index === data.length - 1) ? `step-item-containerR` : `step-item-container`} key={index}>
                            {index !== 0 && (
                                <div className={`step-item-bar ${item.step <= selectedStep ? 'active' : ''}`}></div>
                            )}
                            <div
                                onClick={() => {
                                    if (onStepChange) {
                                        onStepChange(item.step);
                                    }
                                    setSelectedStep(item.step);
                                }}
                                className={`step-item ${item.step <= selectedStep ? 'active' : ''}`}>

                            </div>
                            {index !== data.length - 1 && (
                                <div className={`step-item-bar ${item.step <= selectedStep - 1 ? 'active' : ''}`}></div>
                            )}
                            <div>
                                <h3 className="step-item-title">{item.title}</h3>
                            </div>
                        </div>
                    ))
                }


            </div>
            <div className='wrapper-box'>
                <div className='content-wrapper'>
                    {
                        data.length > 0 && data[selectedStep].child ? (
                            <div className="step-content">
                                {data[selectedStep].child}
                            </div>
                        ) : (
                            <div className="step-content">
                                <p>No content available for this step.</p>
                            </div>
                        )
                    }
                </div>
                <div className='footer-wrapper'>
                    <button onClick={
                        () => {
                            if (onPrev) {
                                onPrev();
                            }
                            if (selectedStep > 0) {
                                setSelectedStep(selectedStep - 1);
                            }
                        }
                    }
                        disabled={selectedStep <= 0}
                        className={selectedStep <= 0 ? 'btn-prev' : `btn-save`}>Quay lại</button>

                    <div className="step-footer-right">
                        {
                            allowSave === true ? (
                                <button
                                    onClick={handleSave}

                                    className='btn-save'>Lưu</button>
                            )
                                : null
                        }

                        {
                            allowNext === true ?
                                (

                                    <button
                                        disabled={selectedStep >= data.length - 1 || !data[selectedStep].child}
                                        onClick={
                                            () => {
                                                if (onNext) {
                                                    onNext();
                                                }
                                                if (selectedStep < data.length - 1) {
                                                    setSelectedStep(selectedStep + 1);
                                                }
                                            }
                                        }
                                        className='btn-next '>Next</button>
                                )
                                :
                                null
                        }
                    </div>


                </div>
            </div>

        </div >
    );
}
export default StepSeller;