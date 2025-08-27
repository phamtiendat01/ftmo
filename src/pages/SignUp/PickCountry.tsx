import React from "react";
import { Select } from "antd";
import countries from "./../../components/Country/countries.json";

interface Country {
    name: string;
    unicode: string;
    flag: string;
}

const CountryPicker: React.FC<{
  value?: string;
  onChange?: (value: string) => void;
}> = ({ value, onChange }) => {
  const countryList: Country[] = countries;

  return (
    <select
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      className="bg-transparent border border-gray-300 rounded-full px-2 py-2 focus:outline-none text-white"
    >
      <option value="" disabled>
        Select your country
      </option>
      {countryList.map((country) => (
        <option key={country.unicode} value={country.unicode}>
          <span className="!text-white">{country.flag} <span className="text-white">{country.name}</span></span>
        </option>
      ))}
    </select>
  );
};

export default CountryPicker;
