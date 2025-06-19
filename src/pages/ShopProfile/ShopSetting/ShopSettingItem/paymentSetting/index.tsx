import React, { useEffect } from 'react';
import './index.scss';
import AddIcon from 'components/Icon/AddIcon';
import Verified from 'components/Icon/Verified';
import AddBankModal from './addBankModal';
import InfoBankModal from './bankinfoModal';
import { mixDelV2, mixGetV2, mixPostV2, mixPutV2 } from 'services/mixin';
import banksList from '../banks.json';
import EditBankModal from './editBankModal';


const PaymentSetting = () => {
    const [bankCardData, setBankCardData] = React.useState<BankCardInfoPros[]>([]);
    const [defaultCard, setdefaultCard] = React.useState<number>(0);
    const [showAddBankModal, setShowAddBankModal] = React.useState(false);
    const [showInfoCardModal, setShowInfoCardModal] = React.useState(false);
    const [showEditCardModal, setShowEditCardModal] = React.useState(false);
    const [selectedBankIndex, setSelectedBankIndex] = React.useState<number>(-1);

    // Fetch bank data on component mount
    useEffect(() => {
        const fetchBanks = async () => {
            try {
                const response = await mixGetV2('/api/v1/banks');

                // Check if response has the expected structure
                if (!response || !response.data || !Array.isArray(response.data.items)) {
                    console.error('Unexpected response format:', response);
                    setBankCardData([]);
                    return;
                }

                // Transform the API response to match BankCardInfoPros
                const transformedData = response.data.items.map((bank: any) => {
                    const bankInfo = banksList.find((b: any) => b.code.toLowerCase() === bank.name_bank.toLowerCase());
                    return {
                        id: bank.id,
                        bankName: bankInfo?.shortName || bank.name_bank || 'Unknown Bank',
                        bankCode: bankInfo?.code,
                        accountNumber: bank.number,
                        lastCardNumber: bank.number ? bank.number.slice(-4) : '****',
                        cmndNumber: bank.cccd,
                        username: bank.name,
                        cardHolderName: bank.account || 'Unknown',
                        bankBrand: bank.name_branch || '',
                        verified: bank.is_active === 1,
                        imgUrl: bankInfo?.logo || '',
                    };
                });

                setBankCardData(transformedData);

                // Set default card based on is_default
                const defaultIndex = transformedData.findIndex((bank: any) => bank.is_default === 1);
                if (defaultIndex !== -1) {
                    setdefaultCard(defaultIndex);
                }
            } catch (error) {
                console.error('Error fetching bank data:', error);
                setBankCardData([]); // Set empty array on error
            }
        };
        fetchBanks();
    }, []);

    // Function to handle showing the info card modal
    const handleShowInfoCardModal = (e: number) => {
        setSelectedBankIndex(e);
        setShowInfoCardModal(true);
    };
    const handleCloseInfoCardModal = () => {
        // setSelectedBankIndex(-1);
        setShowInfoCardModal(false);
    };
    // Function to handle adding a new bank
    const handleAddBankClick = () => {
        setShowAddBankModal(true);
    };

    const handleCloseModal = () => {
        setShowEditCardModal(false);
        setShowAddBankModal(false);
    };

    const handleSaveInfoBank = async (index: number, setAsDefault: boolean) => {
        if (setAsDefault) {
            const bank = bankCardData[index];
            if (!bank?.id) {
                console.error('No bank ID found for update at index:', index);
                return;
            }

            const payload = {
                is_default: 1, 
            };

            try {
                const response = await mixPutV2(`/api/v1/banks/${bank.id}`, payload);
                if (response.status && response.data) {
                    setdefaultCard(index); 
                    setBankCardData((prev) =>
                        prev.map((item, i) =>
                            i === index ? { ...item, is_default: 1 } : { ...item, is_default: 0 }
                        )
                    ); 
                } else {
                    console.error('PUT failed:', response);
                }
            } catch (error) {
                console.error('Error updating bank:', error);
            }
        }
        setShowInfoCardModal(false); 
    };

    const handleEditBank = (index: number) => {
        setSelectedBankIndex(index);
        setShowEditCardModal(true);
    };

   const handleSaveBank = async (
    bankName: string,
    accountNumber: string,
    ownerName: string,
    userName: string,
    cmndNumber: string,
    bankbrand: string,
    setDefault: boolean,
): Promise<string | void> => {
    const bankInfo = banksList.find((b: any) => b.code.toLowerCase() === bankName.toLowerCase());

    const payload = {
        site_id: 343,
        name: userName,
        cccd: cmndNumber,
        name_bank: bankName,
        name_branch: bankbrand,
        account: ownerName,
        number: accountNumber,
        is_active: 0,
        is_default: setDefault ? 1 : 0,
    };

    try {
        const response = await mixPostV2('/api/v1/banks', payload);

        if (response.status && response.data) {
            const bank = response.data;
            const newBank: BankCardInfoPros = {
                id: bank.id,
                bankName: bankInfo?.shortName || bank.name_bank || bankName,
                lastCardNumber: bank.number ? bank.number.slice(-4) : accountNumber.slice(-4),
                cardHolderName: bank.name || ownerName,
                bankBrand: bank.name_branch || bankbrand,
                verified: bank.is_active === 1,
                imgUrl: bankInfo?.logo || "",
            };

            setBankCardData(prev => {
                const updated = setDefault ? [newBank, ...prev] : [...prev, newBank];
                if (setDefault) setdefaultCard(0);
                return updated;
            });

            return; // Success, no error
        } else {
            // Return server error message
            return response.error?.number || 'Không thể thêm tài khoản ngân hàng';
        }
    } catch (error: any) {
        console.error('Error adding bank:', error);
        return error.message || 'Đã xảy ra lỗi khi thêm tài khoản ngân hàng';
    }
};

    const handleSaveEditBank = async (
        bankName: string,
        accountNumber: string,
        ownerName: string,
        userName: string,
        cmndNumber: string,
        bankbrand: string,
        setDefault: boolean,
    ) => {
        const bankInfo = banksList.find((b: any) => b.code.toLowerCase() === bankName.toLowerCase());
        const bankId = bankCardData[selectedBankIndex].id;

        const payload = {
            name: ownerName,
            cccd: cmndNumber,
            name_bank: bankName,
            name_branch: bankbrand,
            account: ownerName,
            number: accountNumber,
            is_active: bankCardData[selectedBankIndex].verified ? 1 : 0,
            is_default: setDefault ? 1 : 0,
            site_id: 343,
        };

        try {
            const response = await mixPutV2(`/api/v1/banks/${bankId}`, payload);

            if (response.status && response.data) {
                const bank = response.data;
                const updatedBank: BankCardInfoPros = {
                    id: bank.id,
                    bankName: bankInfo?.shortName || bank.name_bank || bankName,
                    lastCardNumber: bank.number ? bank.number.slice(-4) : accountNumber.slice(-4),
                    cardHolderName: bank.name || ownerName,
                    bankBrand: bank.name_branch || bankbrand,
                    verified: bank.is_active === 1,
                    imgUrl: bankInfo?.logo || "",
                };

                setBankCardData(prev => {
                    const updated = [...prev];
                    updated[selectedBankIndex] = updatedBank;
                    return updated;
                });

                if (setDefault) {
                    setdefaultCard(selectedBankIndex);
                }

                setShowEditCardModal(false);
            } else {
                console.error('PUT failed:', response);
                // setError('Cập nhật ngân hàng thất bại');
            }
        } catch (error) {
            console.error('Error updating bank:', error);
            // setError('Lỗi khi cập nhật ngân hàng');
        }
    };

    const handleDeleteBank = async (index: number) => {
        const bank = bankCardData[index];
        if (!bank?.id) {
            console.error('No bank ID found for deletion at index:', index);
            return;
        }

        try {
            const response = await mixDelV2(`/api/v1/banks/${bank.id}`);
            if (response.status) {
                setBankCardData(prev => prev.filter((_, i) => i !== index));
                setShowInfoCardModal(false);
            } else {
                console.error('Delete failed:', response);
            }
        } catch (error) {
            console.error('Error deleting bank:', error);
        }
    }

    return (
        <div className="payment-setting">
            <h2>Tài khoản ngân hàng</h2>
            <div className="payment-setting-container">
                {
                    showAddBankModal && (
                        <AddBankModal
                            onClose={handleCloseModal}
                            onSave={handleSaveBank}
                        />
                    )
                }
                {
                    showInfoCardModal && (
                        <InfoBankModal
                            data={bankCardData[selectedBankIndex]}
                            defaultCard={defaultCard !== selectedBankIndex}
                            index={selectedBankIndex}
                            onDelete={handleDeleteBank}
                            onClose={handleCloseInfoCardModal}
                            onSave={handleSaveInfoBank}
                            onEdit={handleEditBank}
                        />
                    )
                }
                    {showEditCardModal && (
                        <EditBankModal  
                            data={bankCardData[selectedBankIndex]}
                            index={selectedBankIndex}
                            onClose={handleCloseModal}
                            onSave={handleSaveEditBank}
                        />
                )}
                <div className="bank-card-list">
                    <div
                        onClick={handleAddBankClick}
                        className="bank-card-add">
                        <AddIcon color='rgb(117, 117, 117)' />
                        Thêm tài khoản ngân hàng
                    </div>
                    {bankCardData.map((card, index) => (
                        <BankCardInfo
                            id={card.id}
                            onClick={() => handleShowInfoCardModal(index)}
                            key={index + '' + card.bankName}
                            bankName={card.bankName}
                            lastCardNumber={card.lastCardNumber}
                            cardHolderName={card.cardHolderName}
                            defaultCard={defaultCard === index}
                            verified={card.verified}
                            imgUrl={card.imgUrl}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export interface BankCardInfoPros {
    id: number;
    bankName: string;
    bankCode?: string;
    accountNumber?: string;
    lastCardNumber: string;
    cmndNumber?: string;
    username?: string;
    cardHolderName: string;
    bankBrand?: string;
    defaultCard?: boolean;
    verified: boolean;
    imgUrl?: string;
    onClick?: () => void;
}

const BankCardInfo: React.FC<BankCardInfoPros> = ({
    bankName,
    lastCardNumber,
    cardHolderName,
    defaultCard,
    verified = false,
    onClick,
    imgUrl = ''
}) => {
    return (
        <div
            onClick={() => {
                if (onClick) {
                    onClick();
                }
            }}
            className="bank-card-info">
            <div className='bank-card-info-header'>
                <h3>{bankName.slice(0, 7)}</h3>
            </div>
            <div className='bank-card-info-body'>
                <div className='bank-card-info-title'>
                    <img src={imgUrl} alt={cardHolderName} />
                    <div className='info-title-content'>
                        <p>{bankName}</p>
                        {verified && <span className='verified'>
                            <Verified color='#00bfa5' size={14} />
                            Đã xác thực
                        </span>}
                    </div>
                </div>
                <h2>**** {lastCardNumber}</h2>
                <div className='bank-card-info-footer'>
                    <h3>
                        {cardHolderName}
                    </h3>
                    {
                        defaultCard && <Bagde name="Mặc định" color="rgb(232, 249, 247)" textColor="rgb(64, 208, 189)" />
                    }
                </div>
            </div>

        </div>
    );
}

interface BadgeProps {
    name?: string;
    color?: string;
    textColor?: string;
}
const Bagde: React.FC<BadgeProps> = ({ name, color, textColor }) => {
    return (
        <span className="badge" style={{ backgroundColor: color, color: textColor, borderColor: textColor }}>
            {name}
        </span>
    );
}
export default PaymentSetting;