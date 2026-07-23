import React, { createContext, useContext, useRef, useState } from 'react'

const ConfirmContext = createContext()

export const ConfirmProvider = ({ children }) => {
  const [confirmDialog, setConfirmDialog] = useState({ open: false })
  const confirmResolveRef = useRef(null)

  const showConfirm = (title, message) => {
    return new Promise((resolve) => {
      confirmResolveRef.current = resolve
      setConfirmDialog({ open: true, title, message })
    })
  }

  const handleConfirm = () => {
    if (confirmResolveRef.current) {
      confirmResolveRef.current(true)
      confirmResolveRef.current = null
    }
    setConfirmDialog({ open: false })
  }

  const handleCancel = () => {
    if (confirmResolveRef.current) {
      confirmResolveRef.current(false)
      confirmResolveRef.current = null
    }
    setConfirmDialog({ open: false })
  }

  return (
    <ConfirmContext.Provider value={{ showConfirm }}>
      {children}
      {confirmDialog.open && (
        <div className="fixed inset-0 z-99999999 flex items-center justify-center bg-black/50 backdrop-blur-sm p-8">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {confirmDialog.title}
            </h3>
            <p className="text-gray-600 text-sm mb-6">
              {confirmDialog.message}
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="px-4 py-2 text-sm font-medium text-white bg-[#5F61B5] hover:bg-[#4a4c9e] rounded-lg shadow transition"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  )
}

export const useConfirm = () => useContext(ConfirmContext)
