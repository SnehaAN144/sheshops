// import React, { useContext, useEffect, useState } from 'react'
// import { ShopContext } from '../context/ShopContext'
// import { assets } from '../assets/assets';
// import Title from '../components/Title';
// import ProductItem from '../components/ProductItem';

// const Collection = () => {

//   const { products , search , showSearch } = useContext(ShopContext);
//   const [showFilter,setShowFilter] = useState(false);
//   const [filterProducts,setFilterProducts] = useState([]);
//   const [category,setCategory] = useState([]);
//   const [subCategory,setSubCategory] = useState([]);
//   const [sortType,setSortType] = useState('relavent')

//   const toggleCategory = (e) => {

//     if (category.includes(e.target.value)) {
//         setCategory(prev=> prev.filter(item => item !== e.target.value))
//     }
//     else{
//       setCategory(prev => [...prev,e.target.value])
//     }

//   }

//   const toggleSubCategory = (e) => {

//     if (subCategory.includes(e.target.value)) {
//       setSubCategory(prev=> prev.filter(item => item !== e.target.value))
//     }
//     else{
//       setSubCategory(prev => [...prev,e.target.value])
//     }
//   }

//   const applyFilter = () => {

//     let productsCopy = products.slice();

//     if (showSearch && search) {
//       productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
//     }

//     if (category.length > 0) {
//       productsCopy = productsCopy.filter(item => category.includes(item.category));
//     }

//     if (subCategory.length > 0 ) {
//       productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
//     }

//     setFilterProducts(productsCopy)

//   }

//   const sortProduct = () => {

//     let fpCopy = filterProducts.slice();

//     switch (sortType) {
//       case 'low-high':
//         setFilterProducts(fpCopy.sort((a,b)=>(a.price - b.price)));
//         break;

//       case 'high-low':
//         setFilterProducts(fpCopy.sort((a,b)=>(b.price - a.price)));
//         break;

//       default:
//         applyFilter();
//         break;
//     }

//   }

//   useEffect(()=>{
//       applyFilter();
//   },[category,subCategory,search,showSearch,products])

//   useEffect(()=>{
//     sortProduct();
//   },[sortType])

//   return (
//     <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      
//       {/* Filter Options */}
//       <div className='min-w-60'>
//         <p onClick={()=>setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
//           <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
//         </p>
//         {/* Category Filter */}
//         <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' :'hidden'} sm:block`}>
//           <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
//           <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
//             <p className='flex gap-2'>
//               <input className='w-3' type="checkbox" value={'Men'} onChange={toggleCategory}/> Men
//             </p>
//             <p className='flex gap-2'>
//               <input className='w-3' type="checkbox" value={'Women'} onChange={toggleCategory}/> Women
//             </p>
//             <p className='flex gap-2'>
//               <input className='w-3' type="checkbox" value={'Kids'} onChange={toggleCategory}/> kids
//             </p>
//           </div>
//         </div>
//         {/* SubCategory Filter */}
//         <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' :'hidden'} sm:block`}>
//           <p className='mb-3 text-sm font-medium'>TYPE</p>
//           <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
//             <p className='flex gap-2'>
//               <input className='w-3' type="checkbox" value={'Topwear'} onChange={toggleSubCategory}/> Topwear
//             </p>
//             <p className='flex gap-2'>
//               <input className='w-3' type="checkbox" value={'Bottomwear'} onChange={toggleSubCategory}/> Bottomwear
//             </p>
//             <p className='flex gap-2'>
//               <input className='w-3' type="checkbox" value={'Winterwear'} onChange={toggleSubCategory}/> Winterwear
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Right Side */}
//       <div className='flex-1'>

//         <div className='flex justify-between text-base sm:text-2xl mb-4'>
//             <Title text1={'ALL'} text2={'COLLECTIONS'} />
//             {/* Porduct Sort */}
//             <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
//               <option value="relavent">Sort by: Relavent</option>
//               <option value="low-high">Sort by: Low to High</option>
//               <option value="high-low">Sort by: High to Low</option>
//             </select>
//         </div>

//         {/* Map Products */}
//         <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
//           {
//             filterProducts.map((item,index)=>(
//               <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
//             ))
//           }
//         </div>
//       </div>

//     </div>
//   )
// }

// export default Collection

import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {

  const { products , search , showSearch } = useContext(ShopContext);
  const [showFilter,setShowFilter] = useState(false);
  const [filterProducts,setFilterProducts] = useState([]);
  const [category,setCategory] = useState([]);
  const [subCategory,setSubCategory] = useState([]);
  const [sortType,setSortType] = useState('relavent')

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
        setCategory(prev=> prev.filter(item => item !== e.target.value))
    }
    else{
      setCategory(prev => [...prev,e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev=> prev.filter(item => item !== e.target.value))
    }
    else{
      setSubCategory(prev => [...prev,e.target.value])
    }
  }

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (showSearch && search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }
    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }
    if (subCategory.length > 0 ) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
    }

    setFilterProducts(productsCopy)
  }

  const sortProduct = () => {
    let fpCopy = filterProducts.slice();

    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpCopy.sort((a,b)=>(a.price - b.price)));
        break;
      case 'high-low':
        setFilterProducts(fpCopy.sort((a,b)=>(b.price - a.price)));
        break;
      default:
        applyFilter();
        break;
    }
  }

  useEffect(()=>{
      applyFilter();
  },[category,subCategory,search,showSearch,products])

  useEffect(()=>{
    sortProduct();
  },[sortType])

  const clearAll = () => {
    setCategory([]);
    setSubCategory([]);
  }

  const activeFilterCount = category.length + subCategory.length;

  return (
    <div className='pt-10 border-t border-[#e8ddd4]'>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes panelDrop {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .grid-item {
          animation: fadeInUp 0.5s ease-out both;
        }
        .filter-panel {
          animation: panelDrop 0.25s ease-out both;
        }
        .chip {
          border: 1px solid #e0d5c8;
          transition: all 0.2s ease;
        }
        .chip:hover {
          border-color: #2b2622;
          background: #faf6f1;
        }
        .chip.active {
          background: #2b2622;
          border-color: #2b2622;
          color: #fdf8f5;
        }
        .filter-card {
          transition: box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .filter-card:hover {
          box-shadow: 0 4px 18px rgba(43,38,34,0.06);
          border-color: #d8bfa3;
        }
        .sort-select {
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
          background-color: #fdf8f5;
        }
        .sort-select:hover, .sort-select:focus {
          border-color: #2b2622;
          box-shadow: 0 0 0 3px rgba(43,38,34,0.06);
          outline: none;
        }
        .filters-toggle:hover {
          letter-spacing: 0.4px;
        }
        .clear-link:hover {
          text-decoration: underline;
        }
      `}</style>

      <div className='flex flex-col sm:flex-row gap-1 sm:gap-12'>

        {/* Filter Options */}
        <div className='min-w-64'>

          <div className='flex items-center justify-between'>
            <p onClick={()=>setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2 filters-toggle transition-all duration-200 text-[#2b2622] font-medium'>
              FILTERS
              {activeFilterCount > 0 && (
                <span className='text-[10px] bg-[#2b2622] text-[#fdf8f5] rounded-full w-4 h-4 flex items-center justify-center'>{activeFilterCount}</span>
              )}
              <img className={`h-3 sm:hidden transition-transform duration-300 ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
            </p>
            {activeFilterCount > 0 && (
              <p onClick={clearAll} className='text-xs text-[#8a8074] cursor-pointer clear-link sm:hidden'>Clear</p>
            )}
          </div>

          <div className={`${showFilter ? 'filter-panel' : 'hidden'} sm:block sm:!animate-none`}>

            {/* Category Filter */}
            <div className='border border-[#e8ddd4] rounded-xl px-5 py-4 mt-6 bg-white/60 filter-card'>
              <p className='mb-3 text-xs font-semibold tracking-widest text-[#8a8074]'>CATEGORIES</p>
              <div className='flex flex-wrap gap-2'>
                {['Men','Women','Kids'].map((cat) => (
                  <label key={cat} className={`chip px-3 py-1.5 rounded-full text-xs cursor-pointer select-none ${category.includes(cat) ? 'active' : 'text-[#5c554d]'}`}>
                    <input type="checkbox" value={cat} checked={category.includes(cat)} onChange={toggleCategory} className='hidden' />
                    {cat}
                  </label>
                ))}
              </div>
            </div>

            {/* SubCategory Filter */}
            <div className='border border-[#e8ddd4] rounded-xl px-5 py-4 my-5 bg-white/60 filter-card'>
              <p className='mb-3 text-xs font-semibold tracking-widest text-[#8a8074]'>TYPE</p>
              <div className='flex flex-wrap gap-2'>
                {['Topwear','Bottomwear','Winterwear'].map((sub) => (
                  <label key={sub} className={`chip px-3 py-1.5 rounded-full text-xs cursor-pointer select-none ${subCategory.includes(sub) ? 'active' : 'text-[#5c554d]'}`}>
                    <input type="checkbox" value={sub} checked={subCategory.includes(sub)} onChange={toggleSubCategory} className='hidden' />
                    {sub}
                  </label>
                ))}
              </div>
            </div>

            {activeFilterCount > 0 && (
              <p onClick={clearAll} className='hidden sm:block text-xs text-[#8a8074] cursor-pointer clear-link mt-1'>Clear all filters</p>
            )}
          </div>
        </div>

        {/* Right Side */}
        <div className='flex-1'>

          <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-4 border-b border-[#e8ddd4]'>
            <div>
              <Title text1={'ALL'} text2={'COLLECTIONS'} />
              <p className='text-xs text-[#8a8074] mt-1'>{filterProducts.length} {filterProducts.length === 1 ? 'piece' : 'pieces'} curated for you</p>
            </div>

            <select onChange={(e)=>setSortType(e.target.value)} className='border border-[#e0d5c8] text-sm px-3 py-2 rounded-lg sort-select cursor-pointer text-[#2b2622] w-fit'>
              <option value="relavent">Sort by: Relevant</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High to Low</option>
            </select>
          </div>

          {/* Map Products */}
          {filterProducts.length > 0 ? (
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-8'>
              {
                filterProducts.map((item,index)=>(
                  <div key={index} className='grid-item' style={{ animationDelay: `${Math.min(index * 40, 400)}ms` }}>
                    <ProductItem name={item.name} id={item._id} price={item.price} image={item.image} />
                  </div>
                ))
              }
            </div>
          ) : (
            <div className='flex flex-col items-center justify-center py-24 text-center'>
              <p className='text-[#2b2622] font-medium mb-1'>No pieces match these filters</p>
              <p onClick={clearAll} className='text-xs text-[#8a8074] cursor-pointer clear-link'>Clear filters and start over</p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default Collection