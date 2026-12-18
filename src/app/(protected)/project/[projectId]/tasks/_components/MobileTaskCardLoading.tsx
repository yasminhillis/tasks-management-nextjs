import { shimmer } from '../../../_components/loadingStyle';

export default function MobileTaskCardLoading() {
  return (
    <div className="task-card gap-3">
      <div className="">
        <div className="flex justify-between gap-3 items-start">
          <div className="flex-1 min-w-0">
            <div className={` w-[61.23px] h-[17px] ${shimmer} mb-1`}></div>
            <div className={`w-[155px] h-[20px] ${shimmer}`}></div>
          </div>
          <div className={`w-[69px] h-[20px] ${shimmer}`}></div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-[9px] h-[10px] ${shimmer}`}></div>
          <div className={`w-[36px] h-[15px] ${shimmer}`}></div>
        </div>
        <div className={`w-[28px] h-[28px] rounded-full ${shimmer}`}></div>
      </div>
    </div>
  );
}
