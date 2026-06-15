import React from 'react'
import indoor from './assets/indoor.jpg';
import outdoor from './assets/outdoor.jpg';
import aesthetic from './assets/aesthetic.jpg'
function Category() {
  return (
    <div class="bg-gray-100">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl py-16 sm:py-24 lg:max-w-none lg:py-32">
      <h2 class="text-2xl font-bold text-gray-900 text-center">Category</h2>

      <div class="mt-6 space-y-12 lg:grid lg:grid-cols-3 lg:space-y-0 lg:gap-x-6">
        <div class="group relative">
          <img src= {indoor} alt="Desk with leather desk pad, walnut desk organizer, wireless keyboard and mouse, and porcelain mug." class="w-full rounded-lg bg-white object-cover group-hover:opacity-75 max-sm:h-80 sm:aspect-2/1 lg:aspect-square" />
          <h3 class="mt-6 text-sm text-gray-500">
            
          </h3>
          <p class="text-base font-bold text-green-900 text-center">INDOOR PLANTS</p>
        </div>
        <div class="group relative">
          <img src={outdoor} alt="Wood table with porcelain mug, leather journal, brass pen, leather key ring, and a houseplant." class="w-full rounded-lg bg-white object-cover group-hover:opacity-75 max-sm:h-80 sm:aspect-2/1 lg:aspect-square" />
          <h3 class="mt-6 text-sm text-gray-500">
            
          </h3>
          <p class="text-base font-bold text-green-900 text-center">OUTDOOR PLANTS</p>
        </div>
        <div class="group relative">
          <img src={aesthetic} alt="Collection of four insulated travel bottles on wooden shelf." class="w-full rounded-lg bg-white object-cover group-hover:opacity-75 max-sm:h-80 sm:aspect-2/1 lg:aspect-square" />
          <h3 class="mt-6 text-sm text-gray-500">
           
          </h3>
          <p class="text-base font-bold text-green-900 text-center">AESTHETIC PLANTS</p>
        </div>
        
      </div>
      <div class="mt-10 flex items-center justify-center gap-x-6 lg:justify-center">
          <a href="#" class="rounded-md bg-green-950 px-3.5 py-2.5 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-gray-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"> View More. </a></div>
    </div>
    
  </div>
   
</div>


  )
}

export default Category