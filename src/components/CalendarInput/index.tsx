import { useRef, useState, type FC } from 'react';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import DatePicker, { DateObject } from 'react-multi-date-picker';
import clsx from 'clsx';


import { convertFromPersianDisplay } from './utils/index';

import styles from './styles.module.scss';
import CloseSquare from '../../assets/CloseSquare';
import Calendar from '../../assets/Calendar';

interface CustomDatePickerRef {
  openCalendar: () => void;
  closeCalendar: () => void;
  setValue: (dates: (DateObject | null)[]) => void;
}

interface Props {
  title: string;
  className?: string;
  value?: [string, string];
  onChange?: (dates: [string, string]) => void;
  minDate?: string;
  maxRangeDays?: number;
}

const CalendarInput: FC<Props> = ({
  title,
  className,
  value = ['', ''],
  onChange,
  minDate,
  maxRangeDays
}) => {
  const datePickerToRef = useRef<CustomDatePickerRef>(null);

  const [, setDisplayDate] = useState<DateObject | null>(null);

  const minDateObj = minDate ? convertFromPersianDisplay(minDate) : null;

  const fromDateObj = value[0] ? convertFromPersianDisplay(value[0]) : null;
  const toDateObj = value[1] ? convertFromPersianDisplay(value[1]) : null;

  const handlePickerOpen = (pickerType: 'from' | 'to') => {
    const currentValue = pickerType === 'from' ? fromDateObj : toDateObj;
    if (!currentValue) {
      setDisplayDate(new DateObject().set({ hour: 0, minute: 0, second: 0 }));
    } else {
      setDisplayDate(new DateObject(currentValue));
    }
  };

  const handlePickerClose = () => {
    setDisplayDate(null);
  };

  const clearToDate = () => {
    if (onChange) onChange(['', '']);

    datePickerToRef.current?.setValue([null, null]);
    setDisplayDate(null);
  };

  const handleDateChange = (dates: DateObject[] | null) => {
    if (!dates || dates.length < 2) return;

    const start = dates[0];
    const end = dates[1];

    if (maxRangeDays) {
      const diff = end.toUnix() - start.toUnix();
      const diffDays = diff / 86400;

      if (diffDays > maxRangeDays) {
        alert(`حداکثر بازه قابل انتخاب ${maxRangeDays} روز است.`);

        if (onChange) onChange([start.format('YYYY/MM/DD'), '']);

        return;
      }
    }

    if (onChange)
      onChange([start.format('YYYY/MM/DD'), end.format('YYYY/MM/DD')]);
  };

  return (
    <div className={clsx(styles['calendar-input'], className)}>
      <h3 className={styles['calendar-input__title']}>{title}</h3>
      <div className={styles['calendar-input__container']}>
        <DatePicker
          ref={datePickerToRef}
          onOpen={() => handlePickerOpen('to')}
          onClose={handlePickerClose}
          value={[fromDateObj, toDateObj]}
          onChange={handleDateChange}
          style={{ direction: 'rtl' }}
          numberOfMonths={1}
          headerOrder={['LEFT_BUTTON', 'RIGHT_BUTTON', 'MONTH_YEAR']}
          range
          dateSeparator=' تا '
          mapDays={({ date }) => {
            if (minDateObj && date < minDateObj) {
              return {
                disabled: true,
                style: {
                  opacity: 0.4,
                  cursor: 'not-allowed'
                }
              };
            }

            if (date.weekDay.index === 6) {
              return {
                style: { color: 'green' }
              };
            }

            return {};
          }}
          locale={persian_fa}
          calendar={persian}
          calendarPosition='top-center'
          monthYearSeparator=' '
          className='rmdp-mobile'
          mobileLabels={{ OK: 'تایید', CANCEL: 'انصراف' }}
          format='YYYY/MM/DD HH:mm:ss'
        />

        <span
          className={clsx(
            styles['calendar-input__date-label'],
            styles['calendar-input__date-label--to'],
            value[1] !== '' && styles['calendar-input__date-label--filled']
          )}
          onClick={() => datePickerToRef.current?.openCalendar()}
        >
          {value[0] && value[1]
            ? `${value[0]} تا ${value[1]}`
            : 'بازه تاریخی را وارد کنید'}
        </span>

        <div
          className={clsx(
            styles['calendar-input__icon'],
            styles['calendar-input__icon--to']
          )}
        >
          {value[1] !== '' ? (
            <CloseSquare onClick={clearToDate} />
          ) : (
            <Calendar onClick={() => datePickerToRef.current?.openCalendar()} />
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarInput;
