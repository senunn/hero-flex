import MainText from "../components/main-text";
import NewsCard from "../components/news-card";
import SecondaryText from "../components/secondary-text";

const NewsUpdates = () => {
  return (
    <div className="lg:mx-32 lg:mt-[30vh]">
      <div className="flex flex-col items-center ">
        <MainText className="lg:max-w-[40vw] max-lg:max-w-[80vw]">
          News & Updates
        </MainText>
        <SecondaryText className="lg:max-w-[40vw] text-center pt-4 max-lg:max-w-[80vw]">
          Get updated about real estate and full fill your mind with best tips
          and habits for a successful investment life.
        </SecondaryText>
      </div>
      <div className="grid lg:grid-cols-3 items-center w-full gap-10 mt-12 max-lg:grid-rows-1 max-lg:justify-center">
        <NewsCard
          image="./image-2.jpg"
          title="Tips for home buyers"
          description="Article Description We aims to alleviate burdens by offering comprehensive guidance and support to our clients."
        />
        <NewsCard
          image="./image-3.jpg"
          title="Tips for home buyers"
          description="Article Description We aims to alleviate burdens by offering comprehensive guidance and support to our clients."
        />
        <NewsCard
          image="./image-1.png"
          title="Tips for home buyers"
          description="Article Description We aims to alleviate burdens by offering comprehensive guidance and support to our clients."
        />
      </div>
    </div>
  );
};

export default NewsUpdates;
