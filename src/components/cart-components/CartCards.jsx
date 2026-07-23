import React from 'react'
import * as Icons from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useCurrency } from '../../hooks/useCurrency'

export default function CartCards({
  cart,
  removeFromCart,
  updateQuantity,
  handleColorChange,
}) {
  const navigate = useNavigate()
  const { convert } = useCurrency()

  return (
    <div className="flex flex-col gap-4">
      {cart.map((item) => {
        const Icon = Icons[item.icon] || Icons.Package
        const activeColor =
          item.selectedColor || (item.colors && item.colors[0])
        const isOutOfStock = item.quantity >= item.stockCount

        return (
          <>
            <div
              key={item.id}
              className="lg:hidden flex items-center bg-white dark:bg-text-light p-4 rounded-2xl border border-gray-200 dark:border-text-dark/20 shadow-sm hover:border-primary transition-all group"
            >
              <div className="w-20 lg:w-24 h-20 lg:h-24 bg-[#9b98983c] rounded-xl flex items-center justify-center shrink-0">
                <Icon
                  size={32}
                  className="lg:size-40 text-gray-700 dark:text-text-dark/70"
                />
              </div>

              <div className="flex-1 ml-4 lg:ml-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-800 dark:text-text-dark text-[16px] lg:text-lg leading-tight font-saira">
                      {item.name}
                    </h3>
                    <p
                      onClick={() => navigate(`/brand/${item.brand}`)}
                      className="text-[12px] lg:text-sm text-gray-400 dark:text-text-dark/40 font-narrow uppercase tracking-tighter hover:underline cursor-pointer"
                    >
                      {item.brand}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors p-1"
                  >
                    <Icons.Trash2
                      size={18}
                      className="lg:size-20 cursor-pointer"
                    />
                  </button>
                </div>
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mt-3">
                  <div className="flex flex-wrap items-center gap-2 lg:gap-4 w-full lg:w-auto mb-2 lg:mb-0">
                    <div className="flex items-center justify-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="px-2 lg:px-3 py-1 hover:bg-gray-100 text-gray-600 dark:text-text-dark/60 transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3 lg:px-4 py-1 font-bold text-sm dark:text-text-dark border-x border-gray-200 min-w-8 lg:min-w-10 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => {
                          if (!isOutOfStock) {
                            updateQuantity(item.id, 1)
                          }
                        }}
                        disabled={isOutOfStock}
                        className={`px-2 lg:px-3 py-1 hover:bg-gray-100 text-gray-600 dark:text-text-dark/60 transition-colors cursor-pointer ${
                          isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                      >
                        +
                      </button>
                    </div>

                    <span className="text-[10px] lg:text-xs text-gray-400 dark:text-text-dark/40 font-medium">
                      {item.stockCount} left in stock
                    </span>

                    {item.colors && item.colors.length > 0 && (
                      <div className="flex justify-start items-center gap-2 lg:gap-4 ml-0 lg:ml-4 w-full lg:w-auto">
                        <span className="text-[12px] lg:text-[14px] text-gray-400 dark:text-text-dark/40 font-medium uppercase tracking-tight">
                          Color :
                        </span>
                        <div className="flex gap-2">
                          {item.colors.map((color) => (
                            <button
                              key={color}
                              onClick={() => handleColorChange(item.id, color)}
                              className={`w-6 lg:w-7 h-6 lg:h-7 rounded-full border-2 transition-all cursor-pointer ${
                                activeColor === color
                                  ? 'border-primary scale-110'
                                  : 'border-gray-200'
                              }`}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="text-right w-full lg:w-auto">
                    <p className="text-[18px] lg:text-xl font-bold text-primary">
                      {convert(item.price * item.quantity)}
                    </p>
                    <p className="text-[10px] text-gray-400 dark:text-text-dark/40">
                      {convert(item.price)} per unit
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              key={item.id}
              className="hidden lg:flex items-center bg-white dark:bg-text-light p-4 rounded-2xl border border-gray-200 dark:border-text-dark/20 shadow-sm hover:border-primary transition-all group"
            >
              <div className="w-24 h-24 bg-[#9b98983c] rounded-xl flex items-center justify-center shrink-0">
                <Icon
                  size={40}
                  className="text-gray-700 dark:text-text-dark/70"
                />
              </div>
              <div className="flex-1 ml-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-800 dark:text-text-dark text-lg leading-tight font-saira">
                      {item.name}
                    </h3>
                    <p
                      onClick={() => navigate(`/brand/${item.brand}`)}
                      className="text-sm text-gray-400 dark:text-text-dark/40 font-narrow uppercase tracking-tighter hover:underline cursor-pointer"
                    >
                      {item.brand}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors p-1"
                  >
                    <Icons.Trash2 size={20} className="cursor-pointer" />
                  </button>
                </div>

                <div className="flex justify-between items-end mt-3">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="px-3 py-1 hover:bg-gray-100 text-gray-600 dark:text-text-dark/60 transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-4 py-1 font-bold text-sm dark:text-text-dark border-x border-gray-200 min-w-10 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => {
                          if (!isOutOfStock) {
                            updateQuantity(item.id, 1)
                          }
                        }}
                        disabled={isOutOfStock}
                        className={`px-3 py-1 hover:bg-gray-100 text-gray-600 dark:text-text-dark/60 transition-colors cursor-pointer ${
                          isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs text-gray-400 dark:text-text-dark/40 font-medium">
                      {item.stockCount} left in stock
                    </span>
                    {item.colors && item.colors.length > 0 && (
                      <div className="flex justify-center items-center gap-4 ml-4">
                        <span className="text-[14px] text-gray-400 dark:text-text-dark/40 font-medium uppercase tracking-tight">
                          Color :
                        </span>
                        <div className="flex gap-2">
                          {item.colors.map((color) => (
                            <button
                              key={color}
                              onClick={() => handleColorChange(item.id, color)}
                              className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                                activeColor === color
                                  ? 'border-primary scale-110'
                                  : 'border-gray-200'
                              }`}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="text-xl font-bold text-primary">
                      {convert(item.price * item.quantity)}
                    </p>
                    <p className="text-[10px] text-gray-400 dark:text-text-dark/40">
                      {convert(item.price)} per unit
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )
      })}
    </div>
  )
}
