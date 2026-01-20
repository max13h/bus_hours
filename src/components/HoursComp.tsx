import type { Bus } from "../types/types"
import { concatenateHours } from "../utils/utils.ts"

type HoursCompProps = {
  bus: Bus
}

export default function HoursComp({ bus }: HoursCompProps) {
  const times = concatenateHours(bus)

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {times.map((time) => {
          const timeSplit = time.split("-")
          const checkFridayOnly = timeSplit[0].includes("#fridayOnly")
          return (
            <p
              key={time}
              className={`p-4 ${timeSplit[1] === "230" ? "bg-[#7f76b7]" : "bg-[#ee3a41]"} text-white text-xl font-bold rounded-xl ${checkFridayOnly && "outline-8 outline-amber-400 -outline-offset-8"}`}
            >
              {checkFridayOnly ? timeSplit[0].replace("#fridayOnly", "") : timeSplit[0]}
            </p>
          )
        })}
      </div>
    </>
  )
}
