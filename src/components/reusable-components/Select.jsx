import React from 'react'

const Select = ({
  divClass,
  label,
  labelClass, 
  id,
  name,
  selectClass,
  value,
  selectTitle,
  selectRef,
  hidden,
  onChange,
  onKeyDown,
  OptionsClass,
  options,
  defaultOptionClass,
  defaultOption,
  errClass,
  error,
}) => {
  return (
    <div className={divClass}>
      <label className={labelClass} htmlFor={id}>{label}</label>
      <select className={selectClass} id={id} name={name} value={value} title={selectTitle} ref={selectRef} onChange={onChange} onKeyDown={onKeyDown} style={{cursor: 'pointer'}}>
        {defaultOption && (<option className={defaultOptionClass} value="" hidden={hidden}>{defaultOption}</option>)}
        {options.map((option) => (
          <option className={OptionsClass} key={option} value={option}>{option}</option>
        ))}
      </select>
      <p className={errClass}>{error}</p>
    </div>
  )
}

export default Select
