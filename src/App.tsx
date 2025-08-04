import { useTimeDate } from "./hooks/useTimedata";
import data from "./data.json";
import type { Activity } from "./types/activity";

import Card from "./components/Card";
import ProfileCard from "./components/ProfileCard";

import { iconMap } from "./constants/iconMap";

function App() {
  const { timeframe, setTimeframe, timeframeLabel } = useTimeDate();
  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-[#0f1424]">
        <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:items-center  gap-6 px-6 py-10 max-w-6xl w-full">
          <div className="sm:col-span-2 md:row-span-2 md:col-span-1 ">
            <ProfileCard timeframe={timeframe} setTimeframe={setTimeframe} />
          </div>

          {(data as Activity[]).map((activity) => {
            const { icon, bgColor } = iconMap[activity.title];

            return (
              <Card
                key={activity.title}
                title={activity.title}
                current={activity.timeframes[timeframe].current}
                previous={activity.timeframes[timeframe].previous}
                timeframeLabel={timeframeLabel}
                icon={icon}
                bgColor={bgColor}
              />
            );
          })}

          {/* <Card
            title="Work"
            current={32}
            previous={36}
            timeframeLabel="Last Week"
            icon={iconWork}
            bgColor="bg-[#ff8c66]"
          />
          */}
        </main>
      </div>
    </>
  );
}

export default App;
