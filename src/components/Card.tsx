import iconEllipsis from "../assets/images/icon-ellipsis.svg";

type CardProps = {
  title: string;
  current: number;
  previous: number;
  timeframeLabel: string; // e.g., "Last Week"
  icon: string;
  bgColor: string;
};

function Card({
  title,
  current,
  previous,
  timeframeLabel,
  icon,
  bgColor,
}: CardProps) {
  return (
    <div className="relative">
      {/* TOP SECTION */}
      <div
        className={`${bgColor} relative overflow-hidden z-0 h-15 rounded-2xl`}
      >
        <img src={icon} alt="" className="absolute top-[-3px] right-5  z-0" />
      </div>

      {/* BOTTOM SECTION */}
      <div className="-mt-5.5 bg-[#1c1f4a] text-white py-6 px-6 rounded-t-2xl relative z-10 rounded-xl ">
        <div className="flex justify-between items-center ">
          <p className="font-bold text-[17.5px] md:text-base md:font-semibold">
            {title}
          </p>
          <img src={iconEllipsis} alt="Options" className="w-5 h-1" />
        </div>

        <div className="flex justify-between items-center md:flex-col md:items-start">
          <p className="text-[31.5px]  md:text-6xl font-light">
            {current}
            {current === 1 ? "hr" : current === 0 ? "" : "hrs"}
          </p>
          <p className="text-[15px] md:text-base text-blue-300">
            {timeframeLabel} - {previous}
            {previous === 1 ? "hr" : previous === 0 ? "" : "hrs"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Card;
