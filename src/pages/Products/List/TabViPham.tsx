import { Card, TabsProps, Tabs } from 'antd';
import './TabAll.scss'
import TabContentProductsViPham from './TabContentProductsViPham';

const onChange = (key: string) => {
  console.log(key);
};

const items: TabsProps['items'] = [
  {
    key: '1',
    label: 'Tất cả',
    children: <TabContentProductsViPham />,
  },
  {
    key: '2',
    label: 'Cần bổ sung hàng (13)',
    children: <TabContentProductsViPham />,
  },
  {
    key: '3',
    label: 'Cần Cải Thiện Nội Dung (14)',
    children: 'Content of Tab Pane 3',
  },
];

const TabViPham: React.FC = () => {
  return (
    <Card className='t-tab-all'>
      <Tabs className='t-ctrl-tab-sub' defaultActiveKey="1" items={items} onChange={onChange} />
    </Card>
  )
}
export default TabViPham
