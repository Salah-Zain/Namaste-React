import { Logo, ResImage } from "./assets";

const Header = () => {
  return (
    <div className="w-full flex flex-col items-center shadow-sm ">
      <div className="max-w-[1300px] w-full flex items-center justify-between">
        <div className="flex items-center">
          <img className="w-[80px] " src={Logo} alt="LogoImg" />
          <h1 className="text-2xl font-[700] ">Food App</h1>
        </div>
        <div>
          <ul className="flex gap-10">
            <li>Home</li>
            <li>About</li>
            <li>Conatct</li>
            <li>Cart</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const ResCard = () => {
  return (
    <div className="w-[280px] border border-gray-400 rounded-t-2xl cursor-pointer mx-5 my-2">
      {/* resImage */}
      {/* <div
        className="w-full h-[180px] rounded-t-2xl flex flex-col justify-end"
        // style={{ backgroundImage: `url(${ResImage})` }}
      > */}
      <div className="w-full">
        {/* <h2 className="font-[700] text-stone-200 text-[22px]">FLO</h2> */}
        <img
          className="w-full h-[180px] object-cover rounded-2xl "
          src={ResImage}
          alt="resDish"
        />
        {/* <div className="flex items-center gap-1">
            <img src="" alt="rating icon" />
            <p className="text-stone-200">4.2</p>
          </div> */}
      </div>
      {/* </div> */}
      {/* cardDetails */}
      <div className="p-2 text-[12px]">
        <div className="py- flex justify-between items-center ">
          <p>Bar Food • Beverages</p>
          <p>₹2000 for two</p>
        </div>
        <div className="pb-2 flex justify-between items-center ">
          <p>Church Street, Bangalore</p>
          <p>4.3 km</p>
        </div>
        <div>
          <span className="bg-gray-300 rounded-lg px-2 py-[3px] ">
            Table booking
          </span>
        </div>
      </div>
    </div>
  );
};

const Body = () => {
  return (
    <div className="w-full flex flex-col items-center ">
      {/* search */}
      <div className="max-w-[1300px] w-full flex flex-col">
        <div className="w-full flex items-center justify-center gap-1">
          <input
            className="w-[300px] border border-gray-300 focus:border-gray-400 py-2 px-2 rounded-2xl outline-none "
            type="text"
          />
          <button className="border border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-950 px-4 py-2 rounded-xl ">
            Search
          </button>
        </div>
        {/* resContainer */}
        <div className="flex items-center flex-wrap">
          <ResCard resName="FLO" cuisine="Bar Food • Beverages" />
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <>
      <Header />
      <Body />
    </>
  );
};

export default App;
