"use client"

import * as React from 'react'
import { DayPicker } from 'react-day-picker'
import { cn } from '@/lib/utils'
import { buttonVariants } from './Button'

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('cedar-calendar-surface', className)}
      captionLayout="dropdown"
      navLayout="around"
      startMonth={new Date(1980, 0, 1)}
      endMonth={new Date(new Date().getFullYear() + 2, 11, 1)}
      classNames={{
        months: 'cedar-calendar-months',
        month: 'cedar-calendar-month',
        caption: 'cedar-calendar-caption',
        caption_label: 'sr-only',
        dropdowns: 'cedar-calendar-dropdowns',
        dropdown_root: 'cedar-calendar-dropdown-root',
        dropdown: 'cedar-calendar-dropdown',
        nav: 'cedar-calendar-nav',
        button_previous: cn(buttonVariants({ variant: 'outline', size: 'icon' }), 'cedar-calendar-nav-btn'),
        button_next: cn(buttonVariants({ variant: 'outline', size: 'icon' }), 'cedar-calendar-nav-btn'),
        chevron: 'cedar-calendar-chevron',
        month_grid: 'cedar-calendar-month-grid',
        weekdays: 'cedar-calendar-weekdays',
        weekday: 'cedar-calendar-weekday',
        weeks: 'cedar-calendar-weeks',
        week: 'cedar-calendar-week',
        day: 'cedar-calendar-day',
        day_button: 'cedar-calendar-day-btn',
        selected: 'cedar-calendar-selected',
        today: 'cedar-calendar-today',
        outside: 'cedar-calendar-outside',
        disabled: 'cedar-calendar-disabled',
        hidden: 'cedar-calendar-hidden',
        ...classNames,
      }}
      {...props}
    />
  )
}
Calendar.displayName = 'Calendar'

export { Calendar }
