import React from 'react'


function formatNumber(num, isOutput) {
  if (!num && num !== 0) return ''
  if (isOutput) {
    return Math.round(num)
  }
  return parseFloat(num.toFixed(2))
}


function InputBox({
  amount,
  label,
  currencyOption = [],
  selectedCurrency='usd',
  onCurrencyChange,
  onAmountChange,
  isOutput=false

}) {
  const displayAmount = amount ? formatNumber(amount, isOutput) : ''
  return (
    <div className='flex justify-between text-white bg-gray-500 px-6 py-2'>
         <div className="flex flex-col gap-4">
                 <label htmlFor="">{label}</label>
                 <input 
                    value={displayAmount} 
                    onChange={(e)=> !isOutput && onAmountChange(Number(e.target.value))}  
                    readOnly={isOutput}
                    className={`w-1/2 bg-gray-600 outline-none text-white ${isOutput ? 'cursor-not-allowed opacity-80' : ''}`} 
                    type="number" 
                 />
         </div>

         <div className="flex flex-col gap-4">
                 <label htmlFor=""> Currency Type</label>
                    <select className='text-black bg-white px-0.5 py-0.5' value={selectedCurrency} onChange={(e)=> onCurrencyChange(e.target.value)} name="" id="">  
                      {
                        currencyOption.map((currency,index)=>{
                                return  <option key={index} value={currency}>
                                  {currency}
                                 </option>
                        })
                      }  
                      
                     </select>
         </div>

    </div>
  )
}

export default InputBox