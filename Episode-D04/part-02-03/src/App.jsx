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
          <p>{sla.lastMileTravelString}</p>
        </div>
        <div>
          <span className="bg-gray-300 rounded-lg px-2 py-[3px] ">
            {cuisines.join(", ")}
          </span>
        </div>
      </div>
    </div>
  );
};

const resList = [
  {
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
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "39063",
          name: "Hotel Navayuga",
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/7/3/a329fa19-95bc-4127-ac18-e08bee3dd139_3d3b2644-9f75-41a9-b7f5-7aa576df2c16.jpg",
          locality: "Majestic",
          areaName: "Majestic",
          costForTwo: "₹400 for two",
          cuisines: ["Andhra"],
          avgRating: 4.5,
          parentId: "21555",
          avgRatingString: "4.5",
          totalRatingsString: "11K+",
          sla: {
            deliveryTime: 34,
            lastMileTravel: 2.5,
            serviceability: "SERVICEABLE",
            slaString: "30-35 mins",
            lastMileTravelString: "2.5 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            nextCloseTime: "2025-08-07 16:00:00",
            opened: true,
          },
          badges: {},
          isOpen: true,
          aggregatedDiscountInfoV2: {},
          type: "F",
          badgesV2: {
            entityBadges: {
              textExtendedBadges: {},
              textBased: {},
              imageBased: {},
            },
          },
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          differentiatedUi: {
            displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
            differentiatedUiMediaDetails: {
              mediaType: "ADS_MEDIA_ENUM_IMAGE",
              lottie: {},
              video: {},
            },
          },
          reviewsSummary: {},
          displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
          restaurantOfferPresentationInfo: {},
          externalRatings: {
            aggregatedRating: {
              rating: "4.2",
              ratingCount: "6.2K+",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
        },
        analytics: {},
        cta: {
          link: "swiggy://menu?restaurant_id=39063&source=collection&query=Biryani",
          text: "RESTAURANT_MENU",
          type: "DEEPLINK",
        },
        widgetId: "collectionV5RestaurantListWidget_SimRestoRelevance_food",
      },
      relevance: {
        type: "RELEVANCE_TYPE_ON_MENU_RETURN",
        sectionId: "MENU_RETURN_FOOD",
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "41102",
          name: "Hotel Empire",
          cloudinaryImageId: "10f8b483521b9359d9c8fcd37f23c9d3",
          locality: "Majestic",
          areaName: "Majestic",
          costForTwo: "₹450 for two",
          cuisines: ["Kebabs", "Biryani"],
          avgRating: 4.3,
          parentId: "475",
          avgRatingString: "4.3",
          totalRatingsString: "16K+",
          promoted: true,
          adTrackingId:
            "cid=31627563~p=6~adgrpid=31627563#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=41102~plpr=COLLECTION~eid=5ff31f4d-f7a1-4d2c-a20c-7ce196d55ab3~srvts=1754555883278~collid=83639",
          sla: {
            deliveryTime: 47,
            lastMileTravel: 2.8,
            serviceability: "SERVICEABLE",
            slaString: "45-50 mins",
            lastMileTravelString: "2.8 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            nextCloseTime: "2025-08-08 02:45:00",
            opened: true,
          },
          badges: {},
          isOpen: true,
          type: "F",
          badgesV2: {
            entityBadges: {
              textBased: {},
              imageBased: {},
              textExtendedBadges: {},
            },
          },
          aggregatedDiscountInfoV3: {
            header: "15% OFF",
            subHeader: "ABOVE ₹3000",
            discountTag: "FLAT DEAL",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          differentiatedUi: {
            displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
            differentiatedUiMediaDetails: {
              mediaType: "ADS_MEDIA_ENUM_IMAGE",
              lottie: {},
              video: {},
            },
          },
          reviewsSummary: {},
          displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
          restaurantOfferPresentationInfo: {},
          externalRatings: {
            aggregatedRating: {
              rating: "4.4",
              ratingCount: "25K+",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          campaignId: "31627563",
        },
        analytics: {},
        cta: {
          link: "swiggy://menu?restaurant_id=41102&source=collection&query=Biryani",
          text: "RESTAURANT_MENU",
          type: "DEEPLINK",
        },
        widgetId: "collectionV5RestaurantListWidget_SimRestoRelevance_food",
      },
      relevance: {
        type: "RELEVANCE_TYPE_ON_MENU_RETURN",
        sectionId: "MENU_RETURN_FOOD",
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "41105",
          name: "Nandhini Deluxe",
          cloudinaryImageId:
            "RX_THUMBNAIL/IMAGES/VENDOR/2024/11/3/c70fe58c-9c46-442d-8787-00c68f765b26_41105.jpg",
          locality: "Kadubisanahalli",
          areaName: "Basavanagudi",
          costForTwo: "₹550 for two",
          cuisines: ["Andhra", "Chinese"],
          avgRating: 4.3,
          parentId: "2451",
          avgRatingString: "4.3",
          totalRatingsString: "14K+",
          sla: {
            deliveryTime: 30,
            lastMileTravel: 1.6,
            serviceability: "SERVICEABLE",
            slaString: "30-35 mins",
            lastMileTravelString: "1.6 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            nextCloseTime: "2025-08-07 23:59:00",
            opened: true,
          },
          badges: {},
          isOpen: true,
          type: "F",
          badgesV2: {
            entityBadges: {
              textBased: {},
              imageBased: {},
              textExtendedBadges: {},
            },
          },
          aggregatedDiscountInfoV3: {
            header: "30% OFF",
            subHeader: "UPTO ₹75",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          differentiatedUi: {
            displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
            differentiatedUiMediaDetails: {
              mediaType: "ADS_MEDIA_ENUM_IMAGE",
              lottie: {},
              video: {},
            },
          },
          reviewsSummary: {},
          displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
          restaurantOfferPresentationInfo: {},
          externalRatings: {
            aggregatedRating: {
              rating: "3.9",
              ratingCount: "2.3K+",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
        },
        analytics: {},
        cta: {
          link: "swiggy://menu?restaurant_id=41105&source=collection&query=Biryani",
          text: "RESTAURANT_MENU",
          type: "DEEPLINK",
        },
        widgetId: "collectionV5RestaurantListWidget_SimRestoRelevance_food",
      },
      relevance: {
        type: "RELEVANCE_TYPE_ON_MENU_RETURN",
        sectionId: "MENU_RETURN_FOOD",
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "440897",
          name: "RNR Biryani - Taste of 1953",
          cloudinaryImageId: "fur8m2ns9ikd4waybpoq",
          locality: "Jayanagar",
          areaName: "Jayanagar",
          costForTwo: "₹350 for two",
          cuisines: [
            "Biryani",
            "South Indian",
            "Kebabs",
            "Beverages",
            "Desserts",
          ],
          avgRating: 4.4,
          parentId: "11620",
          avgRatingString: "4.4",
          totalRatingsString: "7.5K+",
          promoted: true,
          adTrackingId:
            "cid=31627185~p=7~adgrpid=31627185#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=440897~plpr=COLLECTION~eid=60476167-e98b-4dd0-915f-672faa4ccd2c~srvts=1754555883278~collid=83639",
          sla: {
            deliveryTime: 39,
            lastMileTravel: 5,
            serviceability: "SERVICEABLE",
            slaString: "35-40 mins",
            lastMileTravelString: "5.0 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            nextCloseTime: "2025-08-08 00:00:00",
            opened: true,
          },
          badges: {},
          isOpen: true,
          type: "F",
          badgesV2: {
            entityBadges: {
              textExtendedBadges: {},
              textBased: {},
              imageBased: {},
            },
          },
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹199",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          differentiatedUi: {
            displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
            differentiatedUiMediaDetails: {
              mediaType: "ADS_MEDIA_ENUM_IMAGE",
              lottie: {},
              video: {},
            },
          },
          reviewsSummary: {},
          displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
          restaurantOfferPresentationInfo: {},
          externalRatings: {
            aggregatedRating: {
              rating: "4.4",
              ratingCount: "6.1K+",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          campaignId: "31627185",
        },
        analytics: {},
        cta: {
          link: "swiggy://menu?restaurant_id=440897&source=collection&query=Biryani",
          text: "RESTAURANT_MENU",
          type: "DEEPLINK",
        },
        widgetId: "collectionV5RestaurantListWidget_SimRestoRelevance_food",
      },
      relevance: {
        type: "RELEVANCE_TYPE_ON_MENU_RETURN",
        sectionId: "MENU_RETURN_FOOD",
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "423814",
          name: "Hotel Annapoorna",
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/3/14/9689df5b-bf11-46e8-b5ae-a8c571bed50a_e08bef87-1244-4a84-a308-47532fa38248.jpg",
          locality: "Majestic",
          areaName: "Central Bangalore",
          costForTwo: "₹450 for two",
          cuisines: ["Biryani", "Andhra"],
          avgRating: 4.5,
          parentId: "98024",
          avgRatingString: "4.5",
          totalRatingsString: "2.5K+",
          sla: {
            deliveryTime: 36,
            lastMileTravel: 2.6,
            serviceability: "SERVICEABLE",
            slaString: "35-40 mins",
            lastMileTravelString: "2.6 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            nextCloseTime: "2025-08-07 16:00:00",
            opened: true,
          },
          badges: {},
          isOpen: true,
          aggregatedDiscountInfoV2: {},
          type: "F",
          badgesV2: {
            entityBadges: {
              textBased: {},
              imageBased: {},
              textExtendedBadges: {},
            },
          },
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          differentiatedUi: {
            displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
            differentiatedUiMediaDetails: {
              mediaType: "ADS_MEDIA_ENUM_IMAGE",
              lottie: {},
              video: {},
            },
          },
          reviewsSummary: {},
          displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
          restaurantOfferPresentationInfo: {},
          externalRatings: {
            aggregatedRating: {
              rating: "4.2",
              ratingCount: "4.6K+",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
        },
        analytics: {},
        cta: {
          link: "swiggy://menu?restaurant_id=423814&source=collection&query=Biryani",
          text: "RESTAURANT_MENU",
          type: "DEEPLINK",
        },
        widgetId: "collectionV5RestaurantListWidget_SimRestoRelevance_food",
      },
      relevance: {
        type: "RELEVANCE_TYPE_ON_MENU_RETURN",
        sectionId: "MENU_RETURN_FOOD",
      },
    },
  },
];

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
          {resList.map((restaurant) => (
            <ResCard
              key={restaurant?.card?.card?.info?.id}
              resdata={restaurant}
            />
          ))}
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
