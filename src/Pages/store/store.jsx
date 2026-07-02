import { ShoppingCartIcon } from 'lucide-react'
import React from 'react'

export default function Store() {
    return (
        <div className=' bg-blue-50'>
            <div className='flex justify-between py-10 max-w-7xl mx-auto '>
                <div className='text-3xl font-bold lexend '>Our Store</div>
            </div>

            <div className=' max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 pb-10'>
                <aside className='col-span-3 px-2.5 '>
                    <div className='bg-white p-2.5 rounded-2xl shadow-sm '>
                        <div className='border-b border-gray-200 pb-2.5'>
                            <h3 className='text-lg font-bold lexend mb-4 text-blue-600'>Categories</h3>

                            <ul className=''>
                                <li className='mt-1'>People</li>
                                <li className='mt-1'>Watches</li>
                                <li className='mt-1'>Cinema</li>
                                <li className='mt-1'>Cloths</li>
                                <li className='mt-1'>Home Items</li>
                                <li className='mt-1'>Animals</li>
                                <li className='mt-1'>People</li>
                            </ul>
                        </div>

                        <div className='mt-4'>
                            <h3 className='text-lg font-bold lexend mb-4 text-blue-600'>Sizes</h3>

                            <div className='flex gap-1'>
                                <button className='btn btn-outline btn-accent '>XS</button>
                                <button className='btn btn-outline btn-accent '>SM</button>
                                <button className='btn btn-outline btn-accent '>MD</button>
                                <button className='btn btn-outline btn-accent '>LG</button>
                                <button className='btn btn-outline btn-accent '>XL</button>

                            </div>
                        </div>
                       
                    </div>
                </aside>

                <section className='col-span-9'>
                    <h1 className='text-gray-600'>8 Item found</h1>
                     <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
          <div className="card bg-base-100 w-75 mt-2.5 shadow-sm p-2.5">
            <figure className="">
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body  text-start p-0">
              <h2 className="card-title mt-4">This is the shirt</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                <button class="btn btn-outline btn-accent mt-4 w-full">Buy Now <ShoppingCartIcon size={18}/> </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-75 mt-2.5 shadow-sm p-2.5">
            <figure className="">
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body  text-start p-0">
              <h2 className="card-title mt-4">This is the shirt</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                <button class="btn btn-outline btn-accent mt-4 w-full">Buy Now <ShoppingCartIcon size={18}/> </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-75 mt-2.5 shadow-sm p-2.5">
            <figure className="">
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body  text-start p-0">
              <h2 className="card-title mt-4">This is the shirt</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                <button class="btn btn-outline btn-accent mt-4 w-full">Buy Now <ShoppingCartIcon size={18}/> </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-75 mt-2.5 shadow-sm p-2.5">
            <figure className="">
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body  text-start p-0">
              <h2 className="card-title mt-4">This is the shirt</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                <button class="btn btn-outline btn-accent mt-4 w-full">Buy Now <ShoppingCartIcon size={18}/> </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-75 mt-2.5 shadow-sm p-2.5">
            <figure className="">
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body  text-start p-0">
              <h2 className="card-title mt-4">This is the shirt</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                <button class="btn btn-outline btn-accent mt-4 w-full">Buy Now <ShoppingCartIcon size={18}/> </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-75 mt-2.5 shadow-sm p-2.5">
            <figure className="">
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body  text-start p-0">
              <h2 className="card-title mt-4">This is the shirt</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                <button class="btn btn-outline btn-accent mt-4 w-full">Buy Now <ShoppingCartIcon size={18}/> </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-75 mt-2.5 shadow-sm p-2.5">
            <figure className="">
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body  text-start p-0">
              <h2 className="card-title mt-4">This is the shirt</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                <button class="btn btn-outline btn-accent mt-4 w-full">Buy Now <ShoppingCartIcon size={18}/> </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-75 mt-2.5 shadow-sm p-2.5">
            <figure className="">
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body  text-start p-0">
              <h2 className="card-title mt-4">This is the shirt</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                <button class="btn btn-outline btn-accent mt-4 w-full">Buy Now <ShoppingCartIcon size={18}/> </button>
              </div>
            </div>
          </div>
        </div>
                </section>
            </div>
        </div>
    )
}
