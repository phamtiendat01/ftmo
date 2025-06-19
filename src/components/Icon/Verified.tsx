const Verified = ({
    color = "#000",
    size = 32,
    ...props
}: React.SVGProps<SVGSVGElement> & { color?: string; size?: number }) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            width={size}
            height={size}
            xmlSpace="preserve"
            color={color}
            {...props}
        >
            <path
                d="M16 0C7.1 0 0 7.1 0 16s7.1 16 16 16 16-7.1 16-16S24.9 0 16 0zm9.4 12.4L14.5 23.1c-.4.4-1.1.4-1.5 0V23l-4.2-4.2c-.4-.4-.4-1.2 0-1.6s1.2-.4 1.6 0l3.5 3.5 9.9-9.9c.4-.4 1.1-.4 1.5 0 .5.5.5 1.1.1 1.6z"
                fill={color}
            />
        </svg>
    );
};
export default Verified;