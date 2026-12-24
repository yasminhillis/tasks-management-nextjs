import { components, SingleValueProps, OptionProps } from 'react-select';
import Initials from '../Initials';

export type AssigneeOptions = {
  value: string;
  label: string;
};

export const customAssigneeOption = (props: OptionProps<AssigneeOptions>) => {
  return (
    <components.Option
      {...props}
      className={`${props.className} flex items-center gap-2`}
    >
      <DisplayAssignee data={props.data} />
    </components.Option>
  );
};

export const DisplayAssignee = ({ data, textClass = 'body-md-medium font-normal' }: { data: AssigneeOptions, textClass?: string }) => {
  const isUnassigned = data.value === '';
  return (
    <div className={`flex items-center gap-2 ${textClass}`}>
      {isUnassigned ? (
        <div className="flex items-center justify-center w-[28px] h-[28px] bg-[#E0E8FF] rounded-full">
          <span
            className="material-symbols-outlined"
            style={{ fontSize: '15px', color: '#4F5F7B' }}
          >
            person_off
          </span>
        </div>
      ) : (
        <Initials
          name={data.label}
          mode="desktop"
          state="success"
          extraStyles="rounded-full w-4.5 h-4 bg-[#CDDDFF] font-normal text-[9px]"
        />
      )}
      {data.label}
    </div>
  );
};

export const panelAssigneeSingleValue = (
  props: SingleValueProps<AssigneeOptions>
) => (
  <components.SingleValue {...props}>
    <DisplayAssignee data={props.data} textClass="body-sm" />
  </components.SingleValue>
);

export const customAssigneeSingleValue = (
  props: SingleValueProps<AssigneeOptions>
) => {
  return (
    <components.SingleValue {...props}>
      <DisplayAssignee data={props.data} />
    </components.SingleValue>
  );
};
