import React, { useState } from 'react';
import './index.css'

const App = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [minValue, setMinValue] = useState(-100);
  const [maxValue, setMaxValue] = useState(100);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const increaseCount = () => {
    if (count + step <= maxValue) {
      setCount(count + step);
    }
  };

  const decreaseCount = () => {
    if (count - step >= minValue) {
      setCount(count - step);
    }
  };

  const resetCount = () => {
    setCount(0);
    setStep(1);
    setMinValue(-100);
    setMaxValue(100);
  };

  const handleStepChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setStep(isNaN(value) ? 1 : value);
  };

  const handleMinValueChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setMinValue(isNaN(value) ? -100 : value);
  };

  const handleMaxValueChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setMaxValue(isNaN(value) ? 100 : value);
  };

  const isIncreaseDisabled = count + step > maxValue;
  const isDecreaseDisabled = count - step < minValue;

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`flex items-center justify-center min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <div className={`p-8 rounded-2xl shadow-lg flex flex-col items-center w-full max-w-sm sm:max-w-md md:max-w-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        
        <div className="flex items-center justify-end w-full mb-4">
          <span className={`text-sm mr-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Dark Mode</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" value="" className="sr-only peer" checked={isDarkMode} onChange={toggleDarkMode} />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          </label>
        </div>

        <h1 className={`text-4xl font-bold mb-4 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Advanced Counter</h1>
        <div className={`text-7xl font-mono my-8 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
          {count}
        </div>

        <div className="flex flex-col space-y-4 w-full mb-6">
          <div className="flex items-center justify-between">
            <label htmlFor="step" className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Step Value:</label>
            <input
              type="number"
              id="step"
              value={step}
              onChange={handleStepChange}
              className={`w-24 px-3 py-2 border rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-100 text-gray-900 border-gray-300'}`}
            />
          </div>
          <div className="flex items-center justify-between">
            <label htmlFor="min" className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Minimum:</label>
            <input
              type="number"
              id="min"
              value={minValue}
              onChange={handleMinValueChange}
              className={`w-24 px-3 py-2 border rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-100 text-gray-900 border-gray-300'}`}
            />
          </div>
          <div className="flex items-center justify-between">
            <label htmlFor="max" className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Maximum:</label>
            <input
              type="number"
              id="max"
              value={maxValue}
              onChange={handleMaxValueChange}
              className={`w-24 px-3 py-2 border rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-100 text-gray-900 border-gray-300'}`}
            />
          </div>
        </div>

        <div className="flex space-x-4 w-full justify-center">
          <button
            onClick={increaseCount}
            disabled={isIncreaseDisabled}
            className={`flex-1 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all duration-200 ease-in-out transform hover:scale-105 shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed`}
          >
            Increase
          </button>
          <button
            onClick={decreaseCount}
            disabled={isDecreaseDisabled}
            className={`flex-1 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-full transition-all duration-200 ease-in-out transform hover:scale-105 shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed`}
          >
            Decrease
          </button>
        </div>
        <button
            onClick={resetCount}
            className={`mt-4 w-full px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-full transition-all duration-200 ease-in-out transform hover:scale-105 shadow-md`}
          >
            Reset All
          </button>
      </div>
    </div>
  );
};

export default App;
