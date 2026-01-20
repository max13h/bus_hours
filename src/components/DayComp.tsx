import type { Bus, DayType } from "../types/types"
import HoursComp from "./HoursComp.tsx"

type DayProps = {
  dayType: DayType
  bus: Bus
}

export default function DayComp({ dayType, bus }: DayProps) {
  return (
    <>
      <details>
        <summary className="font-bold text-xl">{dayType}</summary>
        <HoursComp bus={bus as Bus} />
      </details>
    </>
  )
}
