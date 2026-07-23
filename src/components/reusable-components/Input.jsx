import React from 'react'

const Input = ({
  divClass,
  label,
  labelClass,
  id,
  inputDivClass,
  inputClass,
  name,
  value,
  type,
  placeholder,
  readOnly,
  min,
  checked,
  inputRef,
  inputTitle,
  onChange,
  onKeyDown,
  onSubmit,
  onFocus,
  onBlur,
  buttonClass,
  buttonStyle,
  buttonTitle,
  buttonOnClick,
  imgClass,
  imgStyle,
  imgSrc,
  imgName,
  errClass,
  error,
}) => {
  return (
    <div className={divClass}>
      <div className={inputDivClass}>
        <input
          className={inputClass}
          id={id}
          name={name}
          value={value}
          type={type}
          placeholder={placeholder}
          readOnly={readOnly}
          min={min}
          checked={checked}
          ref={inputRef}
          title={inputTitle}
          onChange={onChange}
          onKeyDown={onKeyDown}
          onSubmit={onSubmit}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        <button onClick={buttonOnClick} className={buttonClass} style={buttonStyle} title={buttonTitle}>
          <img src={imgSrc} alt={imgName} className={imgClass} style={imgStyle} />
        </button>
      </div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <p className={errClass} data-has-error={!!error}>{error}</p>
    </div>
  )
}

export default Input