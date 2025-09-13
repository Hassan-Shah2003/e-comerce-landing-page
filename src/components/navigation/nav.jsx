import { CiHeart} from "react-icons/ci";
import { FaCartShopping } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";

const Nav = () => {
  return (
    <nav className="p-5  flex justify-around items-center border-b-2 #f3f3f3">
    <div className="flex justify-between">
      <input type="text" placeholder="Enter Your Search Shoes" className="p-3 w-[360px] bg-gray-100 border-none focus:outline-none rounded-lg"></input>
    </div>
    <div className="flex items-center">
      <a href="#">
        <CiHeart className="w-8 h-8 ml-8 text-black"></CiHeart>
      </a>
      <a href="#"><FaCartShopping className="w-8 h-8 ml-8 text-black"></FaCartShopping></a>
      <a href="#"><FaUser className="w-8 h-8 ml-8 text-black"></FaUser></a>
    </div>
    </nav>
  )
}

export default Nav;