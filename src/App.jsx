
import { useState } from 'react'
import InputBox from './components/InputBox'
import useCurrencyInfo from './hooks/useCurrencyInfo.js'


function App() {


  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState('bdt')
  const [to, setTo] = useState('usd')
  const [convertedAmount, setConvertedAmount] = useState(0)


  const currencyInfo = useCurrencyInfo(from)

  const options = Object.keys(currencyInfo)
  
  

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }


  return (
    <div className='w-full h-screen flex items-center justify-center bg-gray-900'>
      <form onSubmit={(e) => {
        e.preventDefault()
        convert()
      }} className='max-w-md relative w-full flex flex-col gap-4 bg-white px-6 py-2'>
        <InputBox
          label="From"
          currencyOption={options}
          amount={amount}
          selectedCurrency={from}
          onCurrencyChange={setFrom}
          onAmountChange={setAmount}
                     />
        <div className="flex w-full items-center justify-center ">
          <button onClick={swap} className='bg-blue-500  cursor-pointer text-white rounded px-3 py-2'>swap</button>
        </div>
        <InputBox
          label="To"
          amount={convertedAmount}
          currencyOption={options}
          selectedCurrency={to}
          onCurrencyChange={setTo}
          onAmountChange={setConvertedAmount}
          isOutput={true}
        />

        <button className='px-4 py-2 rounded-2xl bg-blue-600 text-white cursor-pointer'>Convert {from.toUpperCase()}to {to.toUpperCase()} </button>
      </form>
    </div>
  )
}

export default App