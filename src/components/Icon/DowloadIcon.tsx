interface DownloadIconProps {
    width?: number;
    height?: number;
    color?: string;
    className?: string;
}
const DownloadIcon: React.FC<DownloadIconProps> = ({
    width = 24,
    height = 24,
    color = 'currentColor',
    className = ''
}) => {
    return (
        <svg
            version="1.1"
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            x="0px"
            y="0px"
            viewBox="0 0 32 32"
            xmlSpace="preserve"
            width={width}
            height={height}
            fill={color}
            className={className}
        >
            <style type="text/css">{`.st0{fill-rule:evenodd;clip-rule:evenodd;}`}</style>
            <path d="M30.3,30.3h-28c-0.6,0-1-0.4-1-1v-8c0-0.6,0.4-1,1-1c0.6,0,1,0.4,1,1v7h26v-7c0-0.6,0.4-1,1-1c0.6,0,1,0.4,1,1 v8C31.3,29.8,30.9,30.3,30.3,30.3z M17.1,24C17,24,17,24,17.1,24c-0.2,0.2-0.4,0.3-0.7,0.3c0,0,0,0,0,0c-0.3,0-0.5-0.1-0.7-0.3l-6-7 c-0.4-0.4-0.4-1,0-1.4c0.4-0.4,1-0.4,1.4,0l4.3,5V5.3c0-0.6,0.4-1,1-1c0.6,0,1,0.4,1,1v15.3l4.3-5c0.4-0.4,1-0.4,1.4,0 c0.4,0.4,0.4,1,0,1.4L17.1,24z"></path>
        </svg>
    );
};
export default DownloadIcon;