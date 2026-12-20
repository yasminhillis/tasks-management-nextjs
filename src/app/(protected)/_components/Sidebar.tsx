'use client';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { toggleMobile, toggleSidebar } from '@/lib/store/slices/uiSlice';
import { mainNavItems, projectNavItems } from './navItems';
import { usePathname } from 'next/navigation';
import LogoutIcon from '@/components/icons/LogoutIcon';
import CollapseIcon from '@/components/icons/CollapseIcon';

export default function Sidebar() {
  const { isMobileOpen, isSidebarOpen } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();

  const pathname = usePathname();

  const isOnProjectRoute =
    pathname.split('/').length < 3 && pathname.split('/')[1] === 'project';

  const isOnAddRoute = pathname.split('/')[2] === 'add';

  const projectId = isOnProjectRoute ? null : pathname.split('/')[2];

  const items =
    !isOnProjectRoute && !isOnAddRoute && projectId
      ? projectNavItems(projectId)
      : mainNavItems;

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden bg-[#041B3C66]/40 backdrop-blur-[1px]"
          onClick={() => dispatch(toggleMobile())}
        ></div>
      )}
      <div
        className={` bg-[#F1F3FF]
          p-4 fixed top-0 left-0 h-full z-50
          ${isMobileOpen ? 'block' : 'hidden'}
          md:block  md:static overflow-y-auto
                    flex-shrink-0`}
      >
        <div className="flex flex-col justify-between h-full">
          <div>
            <header className={` pb-8 mt-4 backdrop-blur-md`}>
              <Logo isExpanded={isSidebarOpen} />
            </header>

            <div
              className={`flex flex-col gap-1`}
            >
              {items.map((item) => (
                <Link
                  key={item.label}
                  className={`flex items-center cursor-pointer py-[10px] ${isSidebarOpen ? 'pl-3 pr-20 gap-2' : 'justify-center p-2'}  text-sm font-medium ${item.href.split('?')[0] === pathname ? 'bg-white text-[#003D9B]' : 'text-[#041B3C99] hover:text-primary-container'} transition-colors rounded-sm md:rounded-sm`}
                  href={item.href}
                  style={{
                    fontVariationSettings: item.mobileIconFilled
                      ? "'FILL' 1"
                      : "'FILL'0",
                  }}
                >
                  {isSidebarOpen ? (
                    <span className="material-symbols-outlined">
                      {item.icon}
                    </span>
                  ) : (
                    <span className="material-symbols-outlined">
                      {item.collapsedIcon}
                    </span>
                  )}
                  {isSidebarOpen && <span>{item.label}</span>}
                </Link>
              ))}
            </div>
          </div>
          <div className={`text-sm font-sans font-medium flex flex-col justify-start border-t border-t-[#C3C6D633]`}>
            <div
              className={`text-slate-900 hidden md:flex md:items-center md:gap-2  md:py-[10px] hover:text-slate-600 transition-colors cursor-pointer ${isSidebarOpen ? 'px-3' : 'justify-center'}`}
              onClick={() => dispatch(toggleSidebar())}
            >
              {/* <span className="material-symbols-outlined">chevron_left</span> */}
              <CollapseIcon rotate={!isSidebarOpen}/>
              {isSidebarOpen && <div>Collapse</div>}
            </div>

            <div className={`text-[#BA1A1A] flex items-center gap-2 py-[10px] hover:text-[#f96363] transition-colors cursor-pointer ${isSidebarOpen ? 'px-3' : 'justify-center'}`}>
              {/* <span
                className="material-symbols-outlined"
                style={{ fontSize: '20px' }}
              >
                logout
              </span> */}
              <LogoutIcon />
              {isSidebarOpen && <div>Logout</div>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
