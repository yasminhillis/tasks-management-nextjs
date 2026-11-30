export default function ModalWrapper({children}: {children: React.ReactNode}){
    return <div className="fixed inset-0 z-100 backdrop-blur-[4px] flex items-center justify-center bg-[#041B3C]/40">
        {children}
    </div>
}