import type { Bus } from "../types/types"
import { concatenateHours } from "../utils/utils.ts"

type HoursCompProps = {
  bus: Bus
}

export default function HoursComp({ bus }: HoursCompProps) {
  const times = concatenateHours(bus)

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {times.map((time) => {
          const timeSplit = time.split("-")
          const checkFridayOnly = timeSplit[0].includes("#fridayOnly")
          return (
            <p
              key={time}
              className={`p-4 bus-${timeSplit[1] === "230" ? "230" : "205"} text-white text-xl font-bold rounded-xl ${checkFridayOnly && "outline-8 outline-amber-400 -outline-offset-8"}`}
            >
              {checkFridayOnly ? timeSplit[0].replace("#fridayOnly", "") : timeSplit[0]}
            </p>
          )
        })}
      </div>
    </>
  )
}
