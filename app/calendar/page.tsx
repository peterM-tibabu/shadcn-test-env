import { Calendar } from "@/components/ui/calendar";

export default function PageLayout(){
  return <div>Calendar Page
    <Calendar
      mode="single"
      // selected={date}
      // onSelect={setDate}
      className="rounded-md border shadow-sm"
      captionLayout="dropdown"
    />
  </div>

}