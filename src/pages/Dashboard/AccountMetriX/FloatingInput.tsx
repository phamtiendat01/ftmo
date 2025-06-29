import React from 'react';

const FloatingInput = ({
    label,
    name,
    type = 'text',
    value,
    onChange,
    required = false
}: {
    label: string;
    name: string;
    type?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
}) => {
    return (
        <div className="floating-label">
            <input
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder=" " // cần có placeholder rỗng để trick CSS
                required={required}
            />
            <label htmlFor={name}>{label}</label>
        </div>
    );
};

export default FloatingInput;
