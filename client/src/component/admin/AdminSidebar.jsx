    // import React from 'react'
    // import { assets } from '../../assets/assets'
    // import { LayoutDashboardIcon, ListCollapseIcon, ListIcon, PlusSquareIcon } from 'lucide-react'
    // import { NavLink } from 'react-router-dom'

    // const AdminSidebar = () => {

    //     const user = {
    //         firstName: 'Admin',
    //         lastName: 'User',
    //         imageUrl: assets.profile,
    //     }

    //     const adminNavlinks = [
    //         { name: 'Dashboard', path: "/admin", icon: LayoutDashboardIcon },
    //         { name: 'Add Shows', path: "/admin/add-shows", icon: PlusSquareIcon },
    //         { name: 'List Shows', path: "/admin/list-shows", icon: ListIcon },
    //         { name: 'List Bookings', path: "/admin/list-bookings", icon: ListCollapseIcon },

    //     ]

    //     return (
    //         <div className='h-[calc(100vh-64px)] md:flex flex-col items-center pt-8 max-w-13 md:mx-w-60 w-full border-r border-gray-300/20 text-sm'>
    //             <img className='h-9 md:h-14 w-9 md:w-14 rounded-full mx-auto' src={user.imageUrl} alt="sidebar" />
    //             <p className='mt-2 text-base max-md:hidden'>{user.firstName} {user.lastName}</p>
    //             <div className='w-full'>
    //                 {adminNavlinks.map((link, index) => (
    //                     <NavLink key={index} to={link.path} className={({ isActive }) => `relative flex items-center max-md:justify-center gap-2 w-full py-2.5 max-md:pl-10 min-md:pl-10 first:mt-6 text-gray-400 ${isActive && 'bg-primary/15 text-primary group'}`}>
    //                         {({ isActive })=>(
    //                             <>
    //                             <link.icon className="w-5 h-5" />
    //                             <p className='max-md:hidden'>{link.name}</p>
    //                             <span className={`w-1.5 h-10 rounded-l right-0 absolute ${isActive && 'bg-primary'}`} />
    //                             </>
    //                         )}
    //                     </NavLink>
    //                 ))}
    //             </div>
    //         </div>
    //     )
    // }

    // export default AdminSidebar
import React from 'react'
import { assets } from '../../assets/assets'
import {
  LayoutDashboardIcon,
  ListCollapseIcon,
  ListIcon,
  PlusSquareIcon,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const AdminSidebar = () => {
  const user = {
    firstName: 'Admin',
    lastName: 'User',
    imageUrl: assets.profile,
  }

  const adminNavlinks = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboardIcon },
    { name: 'Add Shows', path: '/admin/add-shows', icon: PlusSquareIcon },
    { name: 'List Shows', path: '/admin/list-shows', icon: ListIcon },
    { name: 'List Bookings', path: '/admin/list-bookings', icon: ListCollapseIcon },
  ]

  return (
    <aside className="h-[calc(100vh-64px)] flex flex-col items-center pt-8 w-16 md:w-60 border-r border-gray-300/20 text-sm">
      {/* Profile */}
      <img
        className="h-9 w-9 md:h-14 md:w-14 rounded-full"
        src={user.imageUrl}
        alt="Admin"
      />
      <p className="mt-2 text-base hidden md:block">
        {user.firstName} {user.lastName}
      </p>

      {/* Nav Links */}
      <nav className="w-full mt-6">
        {adminNavlinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            end
            className={({ isActive }) =>
              `relative flex items-center gap-3 py-2.5 px-3 md:px-6 text-gray-400 transition
               ${isActive ? 'bg-primary/15 text-primary' : 'hover:bg-gray-800/40'}`
            }
          >
            {({ isActive }) => (
              <>
                <link.icon className="w-5 h-5 mx-auto md:mx-0" />
                <span className="hidden md:block">{link.name}</span>

                {isActive && (
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-10 bg-primary rounded-l" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default AdminSidebar
