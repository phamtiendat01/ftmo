import React from 'react';
import TransportAddressEdit from './addressEdit';
import AddressDisplay from './addressDisplay';
interface SliderChild {
  name: string;
  children: React.ReactNode;
}
const sliderChildren: SliderChild[] = [
  { name: 'Address', children: <AddressDisplay /> }
];
const TransportSetting = () => {
  const [selectedOption, setSelectedOption] = React.useState<number>(0);
  const [children, setChildren] = React.useState<React.ReactNode>(sliderChildren[0].children);
  const handleOptionClick = (index: number) => {
    setSelectedOption(index);
    setChildren(sliderChildren[index].children);
    const sliderItems = document.querySelectorAll('.slider-child-item');

  };
  return (
    <div className="flex flex-col gap-4">
      <div >
        <div className='slider-container-children'>
          {
            sliderChildren.map((item, index) => (
              <div
                key={index+ '-slider-item'}
                onClick={e => handleOptionClick(index)}
                className={`slider-child-item${selectedOption === index ? ' active' : ''}`}
                ref={el => {
                  if (selectedOption === index && el) {
                    const container = el.parentElement as HTMLElement;
                    if (container) {
                      container.style.setProperty('--active-line-width', `${el.offsetWidth}px`);
                      container.style.setProperty('--active-line-left', `${el.offsetLeft}px`);
                    }
                  }
                }}
              >
                <h3>{item.name}</h3>
              </div>
            ))
          }
          <div className="slider-active-line" />
        </div>

        <div className='slider-content-children'>
          {children}
        </div>
      </div>
    </div>
  );
}
export default TransportSetting;