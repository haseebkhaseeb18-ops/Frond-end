import React from "react";
import Slider from "react-slick";

const TestimonialData = [
  {
    id: 1,
    name: "Luca Moretti",
    text: "The T-shirt quality is amazing! Super soft and comfortable. Definitely buying more from here!",
    // stable product-like photo (man in tee)
    img: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Oliver Jensen",
    text: "Loved the casual shirts collection. The fit and fabric are perfect for daily wear!",
    // woman wearing shirt / casual apparel
    img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    name: "Isabella Novak",
    text: "Got my sneakers within 3 days! Excellent packaging and quality — feels premium.",
    // shoes / sneaker photo
    img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba1?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    name: "Arthur Dubois",
    text: "Absolutely loved the women's fashion section — trendy designs and great prices!",
    // lifestyle / clothing
    img: "https://images.unsplash.com/photo-1593032457869-9b3d46c0b4af?auto=format&fit=crop&w=400&q=80",
  },

];

const Testimonials = () => {
  var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  // image fallback (picsum) to handle broken URLs / hotlink blocking
  const handleImgError = (e) => {
    e.currentTarget.onerror = null; // prevent loop
    e.currentTarget.src = "https://picsum.photos/400/400?random=1";
    e.currentTarget.classList.add("object-cover");
  };

  return (
    <div className="py-10 mb-10 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary uppercase tracking-wide">
            What our customers are saying
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Happy Shoppers 
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-500">
            Hear from our satisfied customers who love our T-shirts, shoes, and fashion products.
          </p>
        </div>

        {/* Testimonial cards */}
        <div data-aos="zoom-in">
          <Slider {...settings}>
            {TestimonialData.map((data) => (
              <div key={data.id} className="my-6">
                <div className="flex flex-col items-center gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl dark:bg-gray-800 bg-white relative">
                  <img
                    src={data.img}
                    alt={data.name}
                    onError={handleImgError}
                    className="rounded-full w-20 h-20 object-cover border-4 border-primary/30"
                  />
                  <div className="flex flex-col items-center text-center gap-3">
                    <p className="text-sm text-gray-600 italic dark:text-gray-300">
                      "{data.text}"
                    </p>
                    <h1 className="text-lg font-bold text-black/80 dark:text-white">
                      {data.name}
                    </h1>
                  </div>
                  <p className="text-black/10 text-9xl font-serif absolute top-0 right-3">,,</p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

















// import React from "react";
// import Slider from "react-slick";

// const TestimonialData = [
//   {
//     id: 1,
//     name: "Victor",
//     text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
//     img: "https://picsum.photos/101/101",
//   },
//   {
//     id: 2,
//     name: "Satya Nadella",
//     text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
//     img: "https://picsum.photos/102/102",
//   },
//   {
//     id: 3,
//     name: "Virat Kohli",
//     text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
//     img: "https://picsum.photos/104/104",
//   },
//   {
//     id: 5,
//     name: "Sachin Tendulkar",
//     text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
//     img: "https://picsum.photos/103/103",
//   },
// ];

// const Testimonials = () => {
//   var settings = {
//     dots: true,
//     arrows: false,
//     infinite: true,
//     speed: 500,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     cssEase: "linear",
//     pauseOnHover: true,
//     pauseOnFocus: true,
//     responsive: [
//       {
//         breakpoint: 10000,
//         settings: {
//           slidesToShow: 3,
//           slidesToScroll: 1,
//           infinite: true,
//         },
//       },
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 1,
//           initialSlide: 2,
//         },
//       },
//       {
//         breakpoint: 640,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//         },
//       },
//     ],
//   };

//   return (
//     <div className="py-10 mb-10">
//       <div className="container">
//         {/* header section */}
//         <div className="text-center mb-10 max-w-[600px] mx-auto">
//           <p data-aos="fade-up" className="text-sm text-primary">
//             What our customers are saying
//           </p>
//           <h1 data-aos="fade-up" className="text-3xl font-bold">
//             Testimonials
//           </h1>
//           <p data-aos="fade-up" className="text-xs text-gray-400">
//             Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
//             asperiores modi Sit asperiores modi
//           </p>
//         </div>

//         {/* Testimonial cards */}
//         <div data-aos="zoom-in">
//           <Slider {...settings}>
//             {TestimonialData.map((data) => (
//               <div className="my-6">
//                 <div
//                   key={data.id}
//                   className="flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl dark:bg-gray-800 bg-primary/10 relative"
//                 >
//                   <div className="mb-4">
//                     <img
//                       src={data.img}
//                       alt=""
//                       className="rounded-full w-20 h-20"
//                     />
//                   </div>
//                   <div className="flex flex-col items-center gap-4">
//                     <div className="space-y-3">
//                       <p className="text-xs text-gray-500">{data.text}</p>
//                       <h1 className="text-xl font-bold text-black/80 dark:text-light">
//                         {data.name}
//                       </h1>
//                     </div>
//                   </div>
//                   <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">
//                     ,,
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </Slider>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Testimonials;









