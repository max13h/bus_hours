import type { DayOrBus, DirectionType, Period, PeriodType } from "../types/types"
import PeriodComp from "./PeriodComp.tsx"

type DirectionProps = {
  directionType: DirectionType
  period: Period
}

export default function DirectionComp({ directionType, period }: DirectionProps) {
  return (
    <>
      <div className="container-1">
        <h2 className="text-xl">{directionType}</h2>
        {Object.entries(period).map(([periodType, period]) => (
          <PeriodComp
            key={periodType}
            periodType={periodType as PeriodType}
            dayOrBus={period as unknown as DayOrBus}
          />
        ))}
      </div>
    </>
  )
}
