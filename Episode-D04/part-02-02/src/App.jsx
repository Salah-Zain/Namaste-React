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

const ResCard = ({ resdata }) => {
  const { cloudinaryImageId, name, costForTwo, locality, sla, cuisines } =
    resdata?.card?.card?.info;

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
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
            cloudinaryImageId
          }
          alt="resDish"
        />
      </div>
      {/* </div> */}
      {/* cardDetails */}
      <div className="p-2 text-[12px]">
        <div className="py- flex justify-between items-center ">
          <p>{name}</p>
          <p>{costForTwo}</p>
        </div>
        <div className="pb-2 flex justify-between items-center ">
          <p>{locality}</p>
          <p>{sla?.slaString}</p>
        </div>
        <div>
          <span className="bg-gray-300 rounded-lg px-2 py-[3px] ">
            {cuisines?.join(", ")}
          </span>
        </div>
      </div>
    </div>
  );
};

const resObj = {
  card: {
    card: {
      "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
      info: {
        id: "3241",
        name: "Meghana Foods",
        cloudinaryImageId:
          "FOOD_CATALOG/IMAGES/CMS/2025/6/6/f6c81999-57b6-4eb7-ac66-dc1c3485f2e4_6ba607a5-1751-462a-a73d-68ae91ade469.jpg",
        locality: "Residency Road",
        areaName: "Residency Road",
        costForTwo: "₹500 for two",
        cuisines: ["Biryani", "Andhra", "South Indian", "Chinese", "Seafood"],
        avgRating: 4.7,
        parentId: "635",
        avgRatingString: "4.7",
        totalRatingsString: "87K+",
        promoted: true,
        sla: {
          deliveryTime: 45,
          lastMileTravel: 4.9,
          slaString: "45-50 mins",
          lastMileTravelString: "4.9 km",
        },
        availability: {
          nextCloseTime: "2025-08-07 23:59:00",
          opened: true,
        },
        badges: {
          imageBadges: [
            {
              imageId: "Rxawards/_CATEGORY-Biryani.png",
              description: "Delivery!",
            },
          ],
        },
        isOpen: true,
        externalRatings: {
          aggregatedRating: {
            rating: "4.3",
            ratingCount: "21K+",
          },
          source: "GOOGLE",
          sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
        },
        ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      },
      cta: {
        link: "swiggy://menu?restaurant_id=3241&source=collection&query=Biryani",
        text: "RESTAURANT_MENU",
        type: "DEEPLINK",
      },
    },
  },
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
          <ResCard resdata={resObj} />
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
