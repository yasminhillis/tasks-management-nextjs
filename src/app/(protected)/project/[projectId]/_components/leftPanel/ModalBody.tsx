export default function ModalBody() {
  return (
    <div className="px-8 py-6 flex flex-col overflow-y-auto">
      <h1 className="section-label pb-[11.13px]">Description</h1>
      <textarea  className="h-[472px] body-md pt-[12px] px-[12px] resize-none border border-surface-highest rounded-[12px] focus:outline-none focus:border-primary-container"/>
    </div>
  );
}
