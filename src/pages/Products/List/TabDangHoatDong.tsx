import { Card, TabsProps, Tabs } from 'antd';
import './TabAll.scss'
import TabContentProducts from './TabContentProducts';

const onChange = (key: string) => {
  console.log(key);
};

const items: TabsProps['items'] = [
  {
    key: '1',
    label: 'Tất cả',
    children: <TabContentProducts />,
  },
  {
    key: '2',
    label: 'Cần bổ sung hàng (13)',
    children: <TabContentProducts />,
  },
  {
    key: '3',
    label: 'Cần Cải Thiện Nội Dung (14)',
    children: 'Content of Tab Pane 3',
  },
];

const TabDangHoatDong: React.FC = () => {
  return (
    <Card className='t-tab-all'>
      <Tabs className='t-ctrl-tab-sub' defaultActiveKey="1" items={items} onChange={onChange} />
    </Card>
  )
}
export default TabDangHoatDong
