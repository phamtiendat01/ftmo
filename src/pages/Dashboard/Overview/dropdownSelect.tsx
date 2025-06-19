import DownNarrowIcon from "components/Icon/DownNarrowIcon";
import React from "react";

type DropDownSelectOptionProps = {
    displaySelect: React.ReactNode;
    option: {
        value: string;
        label: string;
    }[];
    onChange?: (data: {
        value: string;
        label: string;
    }) => void;
    value: {
        value: string;
        label: string;
    };
    icon?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    placeholder?: string;
    disabled?: boolean;
    defaultValue?: string;
    customOptionView?: boolean;
    customOptionViewComponent?: React.ReactNode | ((onClick: () => void) => React.ReactNode);
};

const DropDownSelectOption: React.FC<DropDownSelectOptionProps> = ({
    displaySelect,
    option,
    onChange,
    value,
    className = '',
    style = {},
    placeholder = 'Select an option',
    disabled = false,
    defaultValue = '',
    icon,
    customOptionView = false,
    customOptionViewComponent = null
}) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };
    return (
        <div className='dropdown-select-option'>
            <div
                onClick={toggleDropdown}
                className="dropdown-select-option-title">
                {displaySelect}
                {
                    isOpen ? (
                        <div style={{ display: 'flex', alignItems: 'center', rotate: icon ? '0deg' : '180deg' }}>
                            {icon ? icon : <DownNarrowIcon />}
                        </div>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            {icon ? icon : <DownNarrowIcon />}
                        </div>
                    )
                }
            </div>
            <div
                className={`dropdown-select-option-list${isOpen ? ' open' : ''}`}
                style={{ display: isOpen ? 'block' : 'none' }}
                onClick={() => {
                    if (!customOptionView) {
                        toggleDropdown();
                    }
                }}
            >
                {
                    customOptionView ? (
                        customOptionViewComponent ? (
                            typeof customOptionViewComponent === 'function' ? (
                                customOptionViewComponent(() => {
                                    setIsOpen(false);
                                })
                            ) : (
                                customOptionViewComponent
                            )
                        ) : null
                    ) : (
                        option.map((opt, index) => (
                            <div
                                key={index}
                                className={`dropdown-select-option-item${value.value === opt.value ? ' selected' : ''}`}
                                onClick={() => {
                                    if (onChange) {
                                        onChange(opt);
                                    }
                                    setIsOpen(false);
                                }}
                            >
                                {opt.label}
                            </div>
                        ))
                    )
                }

            </div>
        </div>
    );
}

export default DropDownSelectOption;