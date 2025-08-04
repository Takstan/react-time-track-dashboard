import imgProfile from "../assets/images/image-jeremy.png";
import type { TimeframeKey } from "../types/activity";
import { TIMEFRAME_KEYS } from "../constants/timeframe";

type ProfileCardProps = {
  timeframe: TimeframeKey;
  setTimeframe: (tf: TimeframeKey) => void;
};

function ProfileCard({ timeframe, setTimeframe }: ProfileCardProps) {
  return (
    <div className="bg-[#1C1F4A] rounded-2xl overflow-hidden text-white w-full md:w-60">
      {/* TOP: Profile Info */}
      <div className="bg-[#5746EA] py-8.5 px-7.5 rounded-2xl md:rounded-xl">
        <div className="flex items-center sm:justify-center  md:block gap-4 md:gap-0">
          <img
            src={imgProfile}
            alt="Jeremy Robson"
            className="w-17 h-17 border-3 border-white rounded-full"
          />
          <div className="md:mt-6">
            <p className="text-sm text-blue-200 md:text-base">Report for</p>
            <p className="text-2xl font-light leading-tight md:text-4xl">
              Jeremy Robson
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM*/}
      <div className="bg-[#1C1F4A] px-8 py-5.5 text-lg space-y-2 md:text-xl flex gap-13 md:flex-col md:gap-1 md:items-start sm:justify-center">
        {TIMEFRAME_KEYS.map((label) => (
          <button
            key={label}
            className={`cursor-pointer hover:text-white ${
              timeframe === label ? "text-white" : "text-[#7078C9]"
            }`}
            onClick={() => setTimeframe(label as TimeframeKey)}
          >
            {label.charAt(0).toUpperCase() + label.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProfileCard;
