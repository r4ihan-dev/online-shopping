// import { Calendar } from "@/components/ui/calendar";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";
// import { CalendarIcon } from "lucide-react";
// import React from "react";

// function EndDateShamsi() {
//   return (
//     <div className="pt-2">
//       <Popover>
//         <PopoverTrigger className="w-full border rounded-lg px-2 py-1.5">
//           <CalendarIcon />
//         </PopoverTrigger>
//         <PopoverContent>
//           <Calendar mode="single" />
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// }

// export default EndDateShamsi;
import { Input } from "@/components/ui/input";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import React from "react";

function EndDateShamsi({
  expDate,
  setExpDate,
}: {
  expDate: Date;
  setExpDate: any;
}) {
  return (
    <DatePicker
      value={expDate}
      onChange={setExpDate}
      calendar={persian}
      locale={persian_fa}
      calendarPosition="bottom-right"
      format="YYYY/MM/DD"
      render={<EndDateShamsiInput />}
    />
  );
}

function EndDateShamsiInput({ openCalendar, value, ...props }: any) {
  return (
    <Input
      {...props}
      value={value ?? ""}
      onClick={openCalendar}
      readOnly
      className=" mt-3 px-40 flex "
    />
  );
}
// function EndDateShamsiInput(props: any) {
//   const { onOpen, openCalendar, ...inputProps } = props;
//   return <Input {...inputProps} readOnly className="w-full" />;
// }

export default EndDateShamsi;
