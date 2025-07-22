import React from "react";

function Header() {
  return (
    <>
      <div className="animHolder">
        <div className="snowflake">
          <img src="images/anim1.png" />
        </div>
        <div className="snowflake">
          <img src="images/anim2.png" />
        </div>
        <div className="snowflake">
          <img src="images/anim4.svg" />
        </div>
        <div className="snowflake">
          <img src="images/anim5.svg" />
        </div>
        <div className="snowflake">
          <img src="images/anim6.svg" />
        </div>
        <div className="snowflake">
          <img src="images/anim7.svg" />
        </div>
        <div className="snowflake">
          <img src="images/anim8.svg" />
        </div>
        <div className="snowflake">
          <img src="images/anim9.svg" />
        </div>
        <div className="snowflake">
          <img src="images/anim10.svg" />
        </div>
      </div>
      <header id="header">
        <div className="container">
          <div className="logo">
            <a href="/">
              <img src="images/logo-h.png" />
            </a>
          </div>
          {/* <!--        <nav id="nav">-->
<!--            <a href="#" className="nav-opener"><i className="fal fa-close"></i> </a>-->
<!--            <ul>-->
<!--                <li><a href="index.php">Home</a></li>-->
<!--                <li><a href="#ContactUs">Let's Connect</a></li>-->
<!--            </ul>-->
<!--            <div className="blobAnim">-->
<!--                <div className="blob-btn">-->
<!--                    <span className="blob-btn__inner">-->
<!--                      <span className="blob-btn__blobs">-->
<!--                        <span className="blob-btn__blob"></span>-->
<!--                        <span className="blob-btn__blob"></span>-->
<!--                        <span className="blob-btn__blob"></span>-->
<!--                        <span className="blob-btn__blob"></span>-->
<!--                      </span>-->
<!--                    </span>-->
<!--                </div>-->
<!--                <br/>-->
<!--                <svg xmlns="http://www.w3.org/2000/svg" version="1.1">-->
<!--                    <defs>-->
<!--                        <filter id="goo">-->
<!--                            <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="10"></feGaussianBlur>-->
<!--                            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 21 -7" result="goo"></feColorMatrix>-->
<!--                            <feBlend in2="goo" in="SourceGraphic" result="mix"></feBlend>-->
<!--                        </filter>-->
<!--                    </defs>-->
<!--                </svg>-->
<!--            </div>-->
<!--        </nav>--> */}
          <div className="rightCol">
            <a href="#ContactUs" className="btn">
              Let's Connect
            </a>
            {/* <!-- <a href="#" className="btn border">Let’s Connect</a>--> */}
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
