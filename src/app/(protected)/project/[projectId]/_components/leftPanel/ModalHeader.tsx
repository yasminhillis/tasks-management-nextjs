'use client';
import { useEffect, useState } from 'react';
import CardIdBadge from '../../../_components/CardBadge';
import { TaskEpic, NullTaskEpic } from '@/lib/types';

import Select, {
  components,
  SingleValueProps,
  OptionProps,
  OnChangeValue,
} from 'react-select';

type epicOption = {
  label: string;
  value: string;
};

const OptionComponent = (props: OptionProps<epicOption>) => {
  return (
    <components.Option {...props}>
      <EpicValue data={props.data} />
    </components.Option>
  );
};

const EpicValue = ({ data }: { data: epicOption }) => {
  return (
    <div className="flex items-center gap-1">
      <span
        className="material-symbols-outlined"
        style={{ fontSize: '15px', color: '#434654' }}
      >
        layers
      </span>
      <div>
        <h3 className="caption-md">{data.label}</h3>
      </div>
    </div>
  );
};

const SingleValueComponent = (props: SingleValueProps<epicOption>) => {
  return (
    <components.SingleValue {...props}>
      <EpicValue data={props.data} />
    </components.SingleValue>
  );
};
export default function ModalHeader({
  title,
  epic,
  id,
  fetchStatus,
}: {
  title: string;
  epic: TaskEpic | NullTaskEpic;
  id: string;
  fetchStatus: string;
}) {
  const epicOptions: epicOption[] = epic.id
    ? [{ value: epic.id, label: `${epic.epic_id} ${epic.title}` }]
    : [];

  const [selectedOption, setSelectedOption] = useState<epicOption | null>(
    epicOptions.find((option) => option.value === epic.id) || null
  );

  useEffect(() => {
    setSelectedOption(epicOptions[0] ?? null);
  }, [epic.id, epic.epic_id, epic.title]);

  const handleChange = (option: OnChangeValue<any, false>) => {
    setSelectedOption(option);
  };

  return (
    <div className="flex flex-col gap-2 px-8 py-6 border-b border-b-[#E8EDFF]">
      <div className="flex items-center gap-3">
        <CardIdBadge
          id={id}
          extraStyles="md:bg-[#DAE2FF] md:card-id-badge md:px-2 md:py-[2px]"
        />
        {epic.id && (
          <Select
            onKeyDown={(e) => e.stopPropagation()}
            unstyled
            isSearchable={false}
            components={{
              SingleValue: SingleValueComponent,
              Option: OptionComponent,
            }}
            classNames={{
              control: () =>
                'flex gap-[6px] border border-[#D7E2FF] p-2 rounded-md',
              dropdownIndicator: () => 'text-[#6B7280] cursor-pointer',
              singleValue: () => 'caption-md',
              placeholder: () => '',
              menu: () =>
                'bg-white rounded-sm  border-box mb-2 w-full shadow-ring',
              option: () => 'caption-md p-2',
            }}
            styles={{
              option: (baseStyles, state) => ({
                ...baseStyles,
                backgroundColor: state.isSelected
                  ? '#E0E8FF'
                  : state.isFocused
                    ? '#F1F3FF'
                    : 'white',
                cursor: 'pointer',
                borderRadius: '2px',
              }),
            }}
            instanceId="epic-select"
            options={epicOptions}
            value={selectedOption}
            onChange={handleChange}
          />
        )}
      </div>
      <h2 className="task-details-title">{title}</h2>
    </div>
  );
}
