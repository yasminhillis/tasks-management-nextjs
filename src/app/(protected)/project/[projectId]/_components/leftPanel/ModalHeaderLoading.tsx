import { shimmer } from '../../../_components/loadingStyle';

export default function ModalHeaderLoading() {
  return (
    <div className="flex flex-col gap-2 px-8 py-6 border-b border-b-[#E8EDFF]">
      <div className="flex items-center gap-3">
        <div className={`w-[82.7px] h-[20px] ${shimmer}`}></div>
        <div className={`w-[222px] h-[34px] rounded-md ${shimmer}`}></div>
      </div>
      <div className={`w-3/4 h-[27px] ${shimmer}`}></div>
      <div className={`w-1/2 h-[27px] ${shimmer}`}></div>
    </div>
  );
}
