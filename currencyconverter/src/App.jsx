import { useState } from 'react'
import bgimage from './assets/currency.jpg'
import { InputBox } from './component/input'
import useCurrencyData from './hook/hooks'

function App() {
  const [from, setFrom] = useState('usd')
  const [to, setTo] = useState('inr')
  const [amount, setAmount] = useState(0)
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyList = useCurrencyData(from)
  const options = Object.keys(currencyList)

  const handleConvert = () => {
    if (currencyList[to]) {
      setConvertedAmount(amount * currencyList[to])
    }
  }

  const swap = () => {
    const temp = from
    setFrom(to)
    setTo(temp)
  }

  return (
    <div
      className="h-screen w-screen flex items-center justify-center bg-cover bg-center"
                  style={{
        backgroundImage: `url(${bgimage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        height: '100vh',
        width: '100vw',
        textAlign: 'center',
        color: 'white'
      }}
    >
      <div className="bg-blue-600 backdrop-blur-md p-8 rounded-2xl shadow-lg w-[400px] text-white">
        <h1 className="text-2xl font-semibold text-center mb-6">
          Currency Converter
        </h1>

        {/* From Section */}
        <div className="mb-4">
          <InputBox
            label="From"
            amount={amount}
            currencyList={options}
            currencyChange={(currency) => setFrom(currency)}
            amountChange={(val) => setAmount(val)}
           selectedCurrency={from}
          />
        </div>

        {/* Swap Button */}
        <div className="flex justify-center mb-4">
          <button
            onClick={swap}
            type="button"
            className="bg-blue-500 px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-all"
          >
            Swap
          </button>
        </div>

        {/* To Section */}
        <div className="mb-6">
          <InputBox
            label="To"
            amount={convertedAmount}
            amountDisable={true}
            currencyList={options}
            currencyChange={(currency) => setTo(currency)}
            selectedCurrency={to}
          />
        </div>

        {/* Convert Button */}
        <button
          onClick={handleConvert}
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition-all"
        >
          Convert {from.toUpperCase()} to {to.toUpperCase()}
        </button>
      </div>
    </div>
  )
}

export default App
