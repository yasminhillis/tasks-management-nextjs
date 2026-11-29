
export default function ModalWrapper({children}: {children: React.ReactNode}){
    return <div className="fixed inset-0 z-50 bg-[#041B3C66]/40 flex items-center justify-center">
        {children}
    </div>
}