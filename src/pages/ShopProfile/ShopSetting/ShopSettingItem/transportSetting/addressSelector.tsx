import React, { useEffect, useState } from "react"
import { mixGetV2 } from "services/mixin";

interface ProvincesProps{
    id: number,
    name: string,
    code: string,
    prefix: string
}
interface ProvinceResponse {
  status: boolean;
  data: {
    items: ProvincesProps[]; 
  };
}
interface DistrictProps{
    id: number,
    name: string,
    code: string,
    prefix: string,
    province_id: number,
    province: ProvincesProps
}
interface WardProps{
    id: number,
    name: string,
    code: string,
    prefix: string,
    district_id: number,
    district: DistrictProps
}

interface SelectAddressBoxPros {
    onClose: () => void;
    onSelect: (address: string) => void; 
    address: string[];
    setProvinceId: (e: number) => void
    setDistrictId: (e: number) => void
    setWardId: (e: number) => void
    provinceId: number
    districtId: number
    wardId: number
}

const SelectAddressBox = (props: SelectAddressBoxPros) => {

    const {onClose, onSelect, address, setProvinceId, setDistrictId, setWardId, provinceId, districtId, wardId} = props

    const [step, setStep] = React.useState<number>(0);
    const [selected, setSelected] = React.useState<string[]>([]);
    const addressBoxRef = React.useRef<HTMLDivElement | null>(null);

    const [getProvinces, setGetProvinces] = useState<ProvincesProps[] | null>(null)
    const [getDistricts, setGetDistricts] = useState<DistrictProps[] | null>(null)
    const [getWards, setGetWards] = useState<WardProps[] | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        setIsLoading(true)
        const fetchProvinces = async () => {
            const res = await mixGetV2('/api/v1/locations/provinces') as ProvinceResponse;

            if (res.status) {
                setGetProvinces(res.data.items)
                setIsLoading(false)
            }
        };

        fetchProvinces();
    }, [])

    useEffect(() => {
        setIsLoading(true)
        const fetchDistrict = async() => {
            const res = await mixGetV2(`/api/v1/locations/districts?province_id=${provinceId}`)

            if (res.status) {
                setGetDistricts(res.data.items)
                setIsLoading(false)
            }
        }

        fetchDistrict()
    }, [provinceId])

    useEffect(() => {
        setIsLoading(true)
        const fetchWard = async() => {
            const res = await mixGetV2(`/api/v1/locations/wards?district_id=${districtId}`)

            if (res.status) {
                setGetWards(res.data.items)
                setIsLoading(false)
            }
        }

        fetchWard()
    }, [districtId])

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (addressBoxRef.current && !addressBoxRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose]);

    function nextStep(e: string, id: number) {
        const newSelected = [...selected, e];
        setSelected(newSelected);
        if (step < 2) {
            setStep(step + 1);
        } else {
            onSelect(newSelected.join(", "));
            onClose();
        }

        if (step === 0) {
            setProvinceId(id)
            setStep(step + 1)
        } else if (step === 1) {
            setDistrictId(id)
            setStep(step + 1)
        } else {
            setWardId(id)
        }
    }

    const [addressList, setAddressList] = useState<ProvincesProps[]>([])

    useEffect(() => {
        if (step === 0 && getProvinces && getProvinces.length > 0) {
            setAddressList(getProvinces);
        } else if (step === 1 && getDistricts && getDistricts.length > 0) {
            setAddressList(getDistricts)
        } else if (step === 2 && getWards && getWards.length > 0) {
            setAddressList(getWards)
        }
    }, [step, getProvinces, getDistricts, getWards])

    return (
        <div className="selectAddressBox" ref={addressBoxRef}>
            <div className="selectAddressStep-container">
                <div className={(step === 0 ? `active` : ``) + ` selectAddressStep-child ` + (step > 0 ? 'complete' : '')} onClick={() => { if (step > 0) setStep(0); }}>Tỉnh/Thành phố</div>
                <div className={(step === 1 ? `active` : ``) + ` selectAddressStep-child ` + (step > 1 ? 'complete' : '')} onClick={() => { if (step > 1) setStep(1); }}>Quận/Huyện</div>
                <div className={(step === 2 ? `active` : ``) + ` selectAddressStep-child ` + (step > 2 ? 'complete' : '')} onClick={() => { if (step > 2) setStep(2); }}>Phường/Xã</div>
            </div>
            {!isLoading && <div className="addressSelectPhaseContainer">
                {addressList.map((item, index) => (
                    <ItemAddress item={item} onClick={nextStep} key={index} />
                ))}
            </div>}
        </div>
    );
};

interface ItemAddressPros {
    item: any
    onClick: (e: string, id: number) => void;
}

const ItemAddress: React.FC<ItemAddressPros> = ({ onClick, item }) => {
    return (
        <div className="item-address " onClick={() => onClick(item.name, item.code)}>
            {item.name}
        </div>
    )
}

export default SelectAddressBox

