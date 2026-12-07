import Select from "react-select";
import { statusColorMap } from "../tasks/_components/BoardView";

export default function RightPanel() {
  return (
    <aside className="w-[320px] border-l border-l-[#E8EDFF] flex flex-col gap-10 p-8 bg-[#F1F3FF]">
      <div className="bg-red-100 flex flex-col gap-4 ">
        <p>status</p>
        <Select className={statusColorMap['TO_DO']}/>
      </div>

      <div className="bg-blue-100 flex flex-col gap-4">
        <p>status</p>
        <Select></Select>
      </div>

      <div className="bg-green-100">
        <p>status</p>
      </div>

      <div className="bg-yellow-100">
        <p>status</p>
      </div>
    </aside>
  );
}
