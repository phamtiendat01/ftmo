type AddIconProps = {
    color?: string;
    size?: number;
};

function AddIcon({ color = "#ffffff" , size = 24}: AddIconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            enableBackground="new 0 0 32 32"
            xmlSpace="preserve"
            fill={color}
            width={size}
            height={size}
        >
            <path d="M17.5 2.5h-3v12h-12v3h12v12h3v-12h12v-3h-12v-12z"></path>
        </svg>
    );
}
export default AddIcon;