import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import './ProductsList.scss'
import TabAll from './TabAll';
import TabDangHoatDong from './TabDangHoatDong';
import TabViPham from './TabViPham';

const onChange = (key: string) => {
  console.log(key);
};

const items: TabsProps['items'] = [
  {
    key: '1',
    label: 'Tất cả',
    children: <TabAll />,
  },
  {
    key: '2',
    label: 'Đang hoạt động (15)',
    children: <TabDangHoatDong />,
  },
  {
    key: '3',
    label: 'Vi phạm (1)',
    children: <TabViPham />,
  },
  {
    key: '4',
    label: 'Chờ duyệt bởi BEQ (0)',
    children: 'Content of Tab Pane 3',
  },
  {
    key: '5',
    label: 'Chưa được đăng (0)',
    children: 'Content of Tab Pane 3',
  },
];

const ProductsList: React.FC = () => {
  return (
    <Tabs className='sticky-header t-ctrl-tab' defaultActiveKey="1" items={items} onChange={onChange} />
  )
}
export default ProductsList
