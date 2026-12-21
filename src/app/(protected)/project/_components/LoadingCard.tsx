import Card from './Card';
import { shimmer } from './loadingStyle';

export default function LoadingCard() {
  return (
    <Card>
      <div className="flex justify-between mb-2">
        <div className={`w-[170.156px] h-[27px] ${shimmer}`}></div>
        <div className={`w-[24px] h-[24px] ${shimmer}`}></div>
      </div>
      <div className='flex flex-col gap-1'>
        <div className={`w-[464px] h-[22px] ${shimmer}`}></div>
        <div className={`w-[234px] h-[22px] ${shimmer}`}></div>
      </div>
      <div className="flex items-center gap-[4px] md:justify-between pt-6 border-t border-t-[#C3C6D61A]">
        <div className={`w-[62.9375px] h-[16px] ${shimmer}`}></div>

        <div className="md:hidden">
          {/* <span
            className="material-symbols-outlined"
            style={{ fontSize: '14px' }}
          >
            calendar_today
          </span> */}
          {/* <div className={`w-[62.9375px] h-[16px] ${shimmer}`}></div> */}
            <div></div>
        </div>
        <div className={`w-[72.9844px] h-[16px] ${shimmer}`}></div>
      </div>
    </Card>
  );
}
