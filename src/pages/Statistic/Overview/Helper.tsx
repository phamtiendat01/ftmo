import { Tooltip } from "antd";


const HelperHover: React.FC<{ message: string | React.ReactNode }> = ({ message }) => {
    return (
        <Tooltip title={message} placement="top" color="#fff" overlayInnerStyle={{ maxWidth: '300px', padding: '10px', color: '#000' }}>
            <div className="helper-hover">
                ?
            </div>
        </Tooltip>
    );
}

export default HelperHover;