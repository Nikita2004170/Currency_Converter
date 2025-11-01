
import React from "react";

function InputBox({
  label,
  amount,
  amountChange,//value change from 0 mean input
  currencyChange,//country type change
  currencyList = [],
  selectedCurrency = "usd",
  amountDisable = false, //by defualt 0 after
  currencyDisable = false  // by defualt usd after
}) {
  return (
    <div className="flex items-center justify-between bg-white/20 rounded-xl p-3">
      <div className="flex flex-col w-1/2">
        <label className="text-sm mb-1 text-gray-200">{label}</label>
        <input
          type="number"
          value={amount}
          disabled={amountDisable}
          placeholder="amount"
          onChange={(e) => amountChange && amountChange(Number(e.target.value))}
          className="bg-transparent border border-white/30 rounded-lg px-3 py-2 text-white placeholder-gray-300 focus:outline-none focus:border-blue-400"
        />
      </div>
      <div className="flex flex-col items-end w-1/3">
        <label className="text-sm mb-1 text-gray-200">Currency Type</label>
        <select
          value={selectedCurrency}
          disabled={currencyDisable}
          onChange={(e) => currencyChange && currencyChange(e.target.value)}
          className="bg-transparent border border-white/30 rounded-lg px-2 py-2 text-white focus:outline-none"
        >
          {currencyList.map((currency) => (
            <option key={currency} value={currency} className="text-black">
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export { InputBox };
