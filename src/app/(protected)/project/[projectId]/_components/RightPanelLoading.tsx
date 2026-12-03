import { shimmer } from '../../_components/loadingStyle';

export default function RightPanelLoading() {
  return (
    <div className={`w-[320px] border-l border-l-[#E8EDFF] ${shimmer}`}></div>
  );
}
