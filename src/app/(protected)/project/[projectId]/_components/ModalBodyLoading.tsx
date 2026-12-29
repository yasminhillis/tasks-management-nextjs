import { shimmer } from "../../_components/loadingStyle";

// export default function ModalBodyLoading() {
//   return (
//     <div className="px-8 py-6 flex flex-col overflow-y-auto">
//       <h1 className="section-label pb-[11.13px]">Description</h1>
      // <div className="flex flex-col gap-2">
      //   <div className={`w-full h-[17px] ${shimmer}`}></div>
      //   <div className={`w-full h-[17px] ${shimmer}`}></div>
      //   <div className={`w-3/4 h-[17px] ${shimmer}`}></div>
      // </div>
//       {/* <textarea value={descriptionValue} onChange={e => setDescriptionValue(e.target.value)} className="h-[472px] body-md pt-[12px] px-[12px] resize-none border border-surface-highest rounded-[12px] focus:outline-none focus:border-primary-container"/> */}
//     </div>
//   );
// }


export default function ModalBodyLoading() {
  

  return (
    <div className="px-8 py-6 flex flex-col overflow-y-auto">
      <h1 className="section-label pb-[11.13px]">Description</h1>
      <div className="h-[472px] body-md pt-[12px] px-[12px] resize-none border border-surface-highest rounded-[12px] focus:outline-none focus:border-primary-container">
        <div className="flex flex-col gap-3">
        <div className={`w-full h-[12px] ${shimmer} rounded-sm`}></div>
        <div className={`w-full h-[12px] ${shimmer} rounded-sm`}></div>
        <div className={`w-3/4 h-[12px] ${shimmer} rounded-sm`}></div>
      </div>
      </div>  
      
    </div>
  );
}
