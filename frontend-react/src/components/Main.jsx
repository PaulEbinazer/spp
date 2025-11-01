import React from "react";
import Button from "./Button";

const Main = () => {
  return (
    <>
      <div className="container ">
        <div className="p-5 text-center bg-light-dark rounded">
          <h1 className="text-light">Stock Prediction Portal</h1>
          <p className="text-light lead">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum
            nobis quisquam minus molestiae ullam incidunt voluptatibus
            consectetur at tempora? Perferendis, sed explicabo laudantium
            mollitia minus assumenda. Blanditiis in libero beatae. Itaque
            pariatur repellat commodi quod laudantium cupiditate necessitatibus
            fuga doloremque magni sed ex aspernatur, impedit nesciunt officia
            eius, sapiente sint quo ducimus nihil deleniti exercitationem
            dolorem, quos et. Alias, blanditiis.
          </p>
          <Button text="Login" className="btn-outline-info" />
        </div>
      </div>
    </>
  );
};

export default Main;
