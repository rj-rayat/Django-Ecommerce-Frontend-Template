import { Contact, Globe, Mail } from "lucide-react"
import { Link } from "react-router"

export const Navbar = () => {
    return (
        <>

            {/* Top Nav bar */}
            <section>
                <div className="max-w-7xl flex justify-between lexend font-normal h-10 items-center mx-auto border-b border-gray-200">
                    <div className="flex gap-2 text-xs">
                        <div className="flex gap-1 items-center"> <Mail className="text-blue-600" size={18} /> Email: sample@gmail.com</div>
                        <div className="flex gap-1 items-center"> <Contact className="text-blue-600" size={18} /> Call : +00 019873409833</div>
                    </div>

                    <div>
                        < Globe size={18} className="text-blue-600" />
                    </div>
                </div>
            </section>

            <nav className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-5 py-5 items-center px-4 lg:px-0">
                <div className="font-extrabold lexend text-4xl italic text-gray-600">
                    <Link to={'/'}><span className="text-blue-600">Fav</span>Shop</Link>
                </div>
                <div className="flex gap-3 items-center">
                    <div>
                        <div className="dropdown ">
                            <div tabIndex={0} role="button" className="btn bg-blue-600 border-none text-white m-1">All Category</div>
                            <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                                <li className=""><a>Item 1</a></li>
                                <li><a>Item 2</a></li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <Link to={'/store'}><button  className="btn btn-soft btn-accent border-accent">Store</button></Link>


                    </div>
                </div>

                <div className="md:col-span-2">
                    <label className="input w-xs md:w-lg">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input type="search" className="grow" placeholder="Search" />
                        <kbd className="kbd kbd-sm">⌘</kbd>
                        <kbd className="kbd kbd-sm">K</kbd>
                    </label>
                </div>

                <div className="flex gap-3 justify-end items-center">
                    <div className="flex-none">
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                                <div className="indicator">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /> </svg>
                                    <span className="badge badge-sm indicator-item">8</span>
                                </div>
                            </div>
                            <div
                                tabIndex={0}
                                className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow">
                                <div className="card-body">
                                    <span className="text-lg font-bold">8 Items</span>
                                    <span className="text-info">Subtotal: $999</span>
                                    <div className="card-actions">
                                        <button className="btn btn-primary btn-block">View cart</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full">
                                    <img
                                        alt="Tailwind CSS Navbar component"
                                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                                </div>
                            </div>
                            <ul
                                tabIndex="-1"
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li>
                                    <a className="justify-between">
                                        Profile
                                        <span className="badge">New</span>
                                    </a>
                                </li>
                                <li><a>Settings</a></li>
                                <li><a>Logout</a></li>
                            </ul>
                        </div>
                    </div>


                </div>
            </nav>
        </>
    )
}