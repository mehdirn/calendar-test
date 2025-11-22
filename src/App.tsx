// App.jsx

import { useState } from 'react';
import CalendarInput from './components/CalendarInput';
import './App.css';

function App() {
  const [dateRange, setDateRange] = useState<[string, string]>(['', '']);

  const handleDateRangeChange = (dates: [string, string]) => {
    setDateRange(dates);
  };

  return (
    <>
      <CalendarInput
        title='بازه زمانی تراکنش'
        minDate='1403/08/30'
        maxRangeDays={5}
        value={dateRange}
        onChange={handleDateRangeChange}
      />
      <p style={{ marginTop: '20px', textAlign: 'center' }}>
        تاریخ انتخاب شده: {dateRange[0]} تا {dateRange[1]}
      </p>
    </>
  );
}

export default App;
