import type { DayOrBus, DirectionType, Period, PeriodType } from "../types/types"
import PeriodComp from "./PeriodComp.tsx"

type DirectionProps = {
  directionType: DirectionType
  period: Period
}

export default function DirectionComp({ directionType, period }: DirectionProps) {
  return (
    <>
      <details className="container-1">
        <summary className="text-3xl font-black">{directionType}</summary>
        <div className="container-1 gap-4">
          {Object.entries(period).map(([periodType, period]) => (
            <PeriodComp
              key={periodType}
              periodType={periodType as PeriodType}
              dayOrBus={period as unknown as DayOrBus}
            />
          ))}
        </div>
      </details>
    </>
  )
}
