import AddIcon from "components/Icon/AddIcon";
import React from "react";
import TransportAddressEdit from "./addressEdit";
import TransportAddressAdd from "./addressAdd";

export interface AddressSettingProps {
    addressName: string;
    name: string;
    phoneNumber: string;
    address: {
        detail: string;
        ward: string;
        district: string;
        provide: string;
    };
    postalCode?: string;
    pickup_address?: boolean;
    delivery_address: boolean;
    default_address?: boolean;
}

export var AddressList: AddressSettingProps[] = [
    // {
    //     addressName: 'Home',
    //     name: 'Nguyen Van A',
    //     phoneNumber: '0123456789',
    //     address: {
    //         detail: '123 Main St',
    //         ward: 'Phường Phúc Xá',
    //         district: 'Quận Ba Đình',
    //         provide: 'Thành phố Hà Nội',
    //     },
    //     postalCode: '700000',
    //     delivery_address: true,
    //     default_address: true,
    //     pickup_address: true,
    // },
    // {
    //     addressName: 'Work',
    //     name: 'Nguyen Van B',
    //     phoneNumber: '0987654321',
    //     address: {
    //         detail: '456 Secondary St',
    //         ward: 'Phường Phúc Xá',
    //         district: 'Quận Ba Đình',
    //         provide: 'Thành phố Hà Nội',
    //     },
    //     postalCode: '100000',
    //     delivery_address: false,
    //     default_address: false,
    //     pickup_address: false,
    // },
]

const AddressDisplay = () => {
    const [showEditAddress, setShowEditAddress] = React.useState<boolean>(false);
    const [showAddAddress, setShowAddAddress] = React.useState<boolean>(false);
    const [selectedIndex, setSelectedIndex] = React.useState<number>(-1);
    const [editAddres, setEditAddress] = React.useState<string[]>([]);
    const [addresList, setAddressList] = React.useState<AddressSettingProps[]>(AddressList);

    const deleteAddres = (index: number) => {
        const newAddressList = addresList.filter((_, i) => i !== index);
        setAddressList(newAddressList);
    }
    const onEditSave = (newAddress: AddressSettingProps) => {
        const updatedAddressList = [...addresList];
        updatedAddressList[selectedIndex] = newAddress;
        setAddressList(updatedAddressList);
        setShowEditAddress(false);
        setSelectedIndex(-1);
        setEditAddress([]);
    };
    const onAddSave = (newAddress: AddressSettingProps) => {
        setAddressList([...addresList, newAddress]);
        setShowAddAddress(false);
    };
    const handleAddAddress = () => {
        setShowAddAddress(true);
    };
    const handleCloseAddAddress = () => {
        setShowAddAddress(false)
    }
    const handleCloseEditAddress = () => {
        setShowEditAddress(false);
    };
    const handleEditAddress = (index: number) => {
        setSelectedIndex(index);
        setEditAddress([addresList[index].address.provide, addresList[index].address.district, addresList[index].address.ward, addresList[index].address.detail]);
        setShowEditAddress(true);
    };
    return (
        <div className="address-display-container">
            {
                showEditAddress && (
                    <TransportAddressEdit
                        onClose={handleCloseEditAddress}
                        address={editAddres}
                        onSave={(e) => onEditSave(e)}
                        o_name={addresList[selectedIndex]?.name || ""}
                        o_phone={addresList[selectedIndex]?.phoneNumber || ""}
                        o_checkbox1={addresList[selectedIndex]?.default_address || false}
                        o_checkbox2={addresList[selectedIndex]?.pickup_address || false}
                        o_checkbox3={addresList[selectedIndex]?.delivery_address || false}
                    />
                )
            }
            {
                showAddAddress && (
                    <TransportAddressAdd onClose={handleCloseAddAddress} onAdd={(e) => onAddSave(e)} />
                )
            }
            <div className="address-display-header">
                <div >
                    <h2>Address</h2>
                    <p style={{ color: '#6e6e6e' }}>Manage your shipping and delivery addresses</p>
                </div>
                <div>
                    <button className="add-address-button" onClick={() => { handleAddAddress() }}>

                        <AddIcon />
                        Add Address
                    </button>
                </div>
            </div>
            <div className="address-list">
                {
                    addresList.map((address, index) => (
                        <div>
                            <h3>{address.addressName}</h3>
                            <div key={index} className="address-item">
                                <div style={{ display: 'flex', flexDirection: 'row', gap: '40px' }}>
                                    <div className="address-dislay-case-1">
                                        <p>Name</p>
                                        <p>Phone Number</p>
                                        <p>Address</p>
                                    </div>
                                    <div className="address-dislay-case-2">
                                        <div style={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
                                            <p>{address.name}</p>
                                            {address.default_address && <AddresBagde name="Default Address" color="rgb(232, 249, 247)" textColor="rgb(64, 208, 189)" />}
                                            {address.pickup_address && <AddresBagde name="Pickup Address" color="rgb(255, 241, 240)" textColor="#BF9B30" />}
                                            {address.delivery_address && <AddresBagde name="Delivery Address" color="rgb(255, 247, 224)" textColor="rgb(237, 165, 0)" />}
                                        </div>
                                        <p>{address.phoneNumber}</p>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                            <p>{address.address.detail}</p>
                                            <p>{address.address.ward}</p>
                                            <p>{address.address.district}</p>
                                            <p>{address.address.provide}</p>
                                        </div>
                                    </div>
                                    <div className="address-dislay-case-3">
                                        <a href="#" style={{ color: '#0051ff' }} onClick={() => handleEditAddress(index)}>
                                            Edit
                                        </a>
                                        {
                                            (index !== 0) ? (
                                                <a href="#" style={{ color: '#0051ff' }} onClick={() => {
                                                    deleteAddres(index);
                                                }}>
                                                    Delete
                                                </a>
                                            ) : null
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>

        </div>
    );
}
interface AddressBadgeProps {
    name?: string;
    color?: string;
    textColor?: string;
}
const AddresBagde: React.FC<AddressBadgeProps> = ({ name, color, textColor }) => {
    return (
        <span className="address-badge" style={{ backgroundColor: color, color: textColor, borderColor: textColor }}>
            {name}
        </span>
    );
}

export default AddressDisplay;