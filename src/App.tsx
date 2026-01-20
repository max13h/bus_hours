import busHours from "./assets/bus.json"
import type { Data, DirectionType } from "./types/types"
import DirectionComp from "./components/DirectionComp.tsx"
import type { JSX } from "react"
import LegendBlock from "./components/LegendBlock.tsx"

const data = busHours as unknown as Data

function App(): JSX.Element {
  return (
    <div className="w-screen h-screen lg:p-16 md:p-8 sm:p-0">
      <div className="container-1 gap-16">
        {Object.entries(data).map(([directionType, period]) => (
          <DirectionComp
            key={directionType}
            directionType={directionType as DirectionType}
            period={period}
          />
        ))}
        <div className="container-1 gap-2 border w-fit rounded-xl">
          <p>Légende</p>
          <LegendBlock
            className="outline-8 outline-amber-400 -outline-offset-8"
            label={"Vendredi uniquement"}
          />
          <LegendBlock className="bus-230" label={"230"} />
          <LegendBlock className="bus-205" label={"205"} />
        </div>
      </div>
    </div>
  )
}

export default App
