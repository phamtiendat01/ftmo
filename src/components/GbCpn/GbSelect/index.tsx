import React, { useEffect, useState } from 'react'
import { Select } from 'antd'
import './style.scss'
const GbSelect = ({ option = {} as any, onChange = null as any }) => {
  const {
    placeholder = 'Select a person',
    list = [],
    style = {},
    isVal = 'id',
    isLabel = 'name',
    showSearch = true,
    allowClear = false,
    defaultValue = null,
    disabled = false
  } = option;
  const selectChange = (value: string) => {
    if (value) {
      const item = list.find((x: any) => x[isVal] === value)
      onChange({value, item})
    } else {
      onChange(undefined)
    }
  };
  const [listData, setListData] = useState([] as any)
  useEffect(() => {
    const temp = [] as any
    list.map((val: any) => {
      temp.push({
        label: val[isLabel],
        value: val[isVal],
      })
      return true
    })
    setListData([...temp])
  }, [list, isLabel, isVal])
  return (
    <Select
      disabled={disabled}
      defaultValue={defaultValue}
      allowClear={allowClear}
      showSearch={showSearch}
      placeholder={placeholder}
      optionFilterProp="label"
      onChange={selectChange}
      style={style}
      options={[...listData]}
    />
  );
};

export default GbSelect;
