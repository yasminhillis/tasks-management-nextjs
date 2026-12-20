import Sidebar from './_components/Sidebar';
import Navbar from './_components/Navbar';
import BottomBar from './_components/BottomBar';
export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <Navbar />
        <main className='flex-1 overflow-y-auto'>{children}</main>
        <BottomBar />
      </div>
    </div>
  );
}
