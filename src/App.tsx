import busHours from "./assets/bus.json"
import type { Data, DirectionType } from "./types/types"
import DirectionComp from "./components/DirectionComp.tsx"
import type { JSX } from "react"

const data = busHours as unknown as Data

function App(): JSX.Element {
  return (
    <div className="w-screen h-screen p-16">
      <div className="container-1 gap-16">
        {Object.entries(data).map(([directionType, period]) => (
          <DirectionComp
            key={directionType}
            directionType={directionType as DirectionType}
            period={period}
          />
        ))}
      </div>
    </div>
  )
}

export default App
