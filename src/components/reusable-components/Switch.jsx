import React from 'react';

export const IOSSwitch = ({ checked, onChange, id }) => {
return (
    <label
      htmlFor={id}
      className="relative inline-flex items-center cursor-pointer"
    >
      <input
        id={id}
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        onChange={onChange}
      />
      <div
        className={`w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full 
        peer-checked:bg-[#34C759] dark:peer-checked:bg-[#34C759] 
        transition-colors duration-200 ease-in-out shadow-inner`}
      ></div>
      <div
        className={`absolute left-0.5 bg-white border border-gray-300 
        rounded-full h-5 w-5 transition-all duration-200 ease-in-out shadow-sm
        peer-checked:translate-x-5 peer-checked:border-white`}
      ></div>
    </label>
  );
};