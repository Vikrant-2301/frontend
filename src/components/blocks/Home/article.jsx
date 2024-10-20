"use client";
import Link from "next/link";
import Image from "next/image";
import Slider from "react-slick";

// CAROUSEL DATA

const postData = [
  {
    time: "3 min",
    heading: "Nagaland Vernacular Homes",
    name: "By- Rinku Pradhan",
    date: "April 21, 2022",
    imgSrc: "/assets/articles/Nagaland_Blog.jpg",
    link: "https://medium.com/@pradhanrinku158/nagaland-vernacular-homes-da747765eea2",
  },
  {
    time: "3 min",
    heading: "Architecture student in India",
    name: "By- Vikrant Yadav",
    date: "January 30, 2022",
    imgSrc: "/assets/articles/Life_Architecture.png",
    link: "https://medium.com/@vikrant-yadav/life-of-an-architecture-student-in-india-425a084bcc39",
  },
  {
    time: "4 min",
    heading: "ISKCON Temple, Delhi",
    name: "By- Pratham Garg",
    date: "February 22, 2022",
    imgSrc: "/assets/articles/Iskcon1.jpg",
    link: "https://medium.com/@gargpratham675/iskcon-temple-delhi-690fff85d64a",
  },
  {
    time: "3 min",
    heading: "A Walkthrough In Puri",
    name: "By- Omm Dhal Mahapatra",
    date: "April 21, 2022",
    imgSrc: "/assets/articles/Puri.jpg",
    link: "https://medium.com/@ommy/a-walkthrough-in-puri-29d652671f2",
  },
];

const Articles = ({ className }) => {
  return (
    <div className={`bg-lightgrey py-20 ${className}`} id="blog-section">
      <div className="mx-auto max-w-7xl sm:py-4 lg:px-8">
        <div className="text-center">
          <h3 className="text-blue text-lg font-normal tracking-widest">
            ARTICLES
          </h3>
          <h3 className="text-4xl sm:text-6xl font-bold">Our latest post.</h3>
        </div>
        <div className="flex w-full overflow-scroll hide-scrollbar ">
          {postData.map((items, i) => (
            <div key={i}>
              <div className="bg-white m-3 px-3 pt-3 pb-12 my-10 shadow-lg rounded-3xl relative  min-w-[25vw] ">
                <Image
                  src={items.imgSrc}
                  alt="article image"
                  width={389}
                  height={262}
                  className="inline-block m-auto"
                />

                <Link href={items.link}>
                  <h3 className="absolute right-5 bottom-52 bg-blue-500 text-white hover:bg-black hover:shadow-xl py-3 px-6 rounded-full article-img">
                    {items.time} read
                  </h3>
                </Link>
                <h4 className="text-2xl font-bold pt-6 text-black">
                  {items.heading}
                </h4>

                <div>
                  <h3 className="text-base font-normal pt-6 pb-2 opacity-75">
                    {items.name}
                  </h3>
                  <h3 className="text-base font-normal pb-1 opacity-75">
                    {items.date}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Articles;
