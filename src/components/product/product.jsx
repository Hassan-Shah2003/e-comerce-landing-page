import { FaStar } from "react-icons/fa6";
import { IoBagCheckSharp } from "react-icons/io5";
const Product = () => {
  return (

    <section className="flex">
      <section className="flex flex-wrap">
        <section className="mt-14 p-8 flex flex-col shadow-sm rounded-lg border border-gray-200 ml-[200px]">
          <div>
            <img src="https://m.media-amazon.com/images/I/6125yAfsJKL._AC_UX575_.jpg" className="w-60"></img>
          </div>
          <section className="mt-6">
            <h3 className="font-bold text-xl">Sheo</h3>
            <div className="flex gap-1 mt-2 items-center">
              <FaStar className="text-yellow-400" /> <FaStar className="text-yellow-400" /> <FaStar className="text-yellow-400" /> <FaStar className="text-yellow-400" /> <span className="font-medium text-xl ml-2">4</span>
            </div>
            <div className="flex gap-3 mt-2 pl-6 items-center">
              <p className="line-through">5300<span className="font-bold ml-1">PKR</span></p>
              <p>3300<span className="font-bold ml-1">PKR</span></p>
              <IoBagCheckSharp className="w-6 h-6 ml-5" />
            </div>
          </section>
        </section>
      </section>
    </section>
  )
}

export default Product