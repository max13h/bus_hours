import type { Bus, DayType } from "../types/types"
import HoursComp from "./HoursComp.tsx"

type DayProps = {
  dayType: DayType
  bus: Bus
}

export default function DayComp({ dayType, bus }: DayProps) {
  return (
    <>
      <p className={"bg-blue-500"}>{dayType}</p>
      <HoursComp bus={bus as Bus} />
    </>
  )
}
