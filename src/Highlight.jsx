import React from 'react'
import potplant from './assets/potplant.jpg';
import vaseplant from './assets/vaseplant-tree.jpg';
import flowerplant from './assets/flowerplant-1.jpg';
import forest from './assets/Forest.jpg';


function Highlight() {
  return (
   <div class="bg-white">
    <h2 class="text-2xl font-bold text-gray-900 text-center py-16">Highlights</h2>


  <div class="pt-6">
    
{/* 
    <!-- Image gallery --> */}
    <div class="mx-auto mt-6 max-w-2xl sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:gap-8 lg:px-8">
      <img src={vaseplant} alt="Two each of gray, white, and black shirts laying flat." class="row-span-2 aspect-3/4 size-full rounded-lg object-cover " />
      <img src={flowerplant} alt="Model wearing plain black basic tee." class="col-start-2 aspect-3/2 size-full rounded-lg object-cover " />
      <img src= {forest} alt="Model wearing plain gray basic tee." class="col-start-2 row-start-2 aspect-3/2 size-full rounded-lg object-cover " />
      <img src={potplant} alt="Model wearing plain white basic tee." class="row-span-2 aspect-4/5 size-full object-cover sm:rounded-lg lg:aspect-3/4" />
    </div>

    
  </div>
</div>

  )
}

export default Highlight