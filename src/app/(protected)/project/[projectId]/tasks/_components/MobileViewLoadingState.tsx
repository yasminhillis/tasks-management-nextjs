import MobileTaskCardLoading from './MobileTaskCardLoading';

export default function MobileViewLoadingState() {
  return (
    <ul className='flex flex-col gap-3'>
      {Array.from({ length: 3 }).map((_, i) => (
        <li key={i}>
          <MobileTaskCardLoading />
        </li>
      ))}
    </ul>
  );
}
