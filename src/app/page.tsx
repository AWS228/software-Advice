"use client";

import { useEffect } from "react";
import Aos from "aos";

export default function Home() {
  useEffect(function () {
    Aos.init({ duration: 1000 });
  }, []);

  return (
    <div>
      <div id="wrapper">
        <div className="banner">
          <div
            className="bannerHolder bgGradient parallex"
            style={{ backgroundImage: "url(images/banner01-1.png)" }}
          >
            <div className="container" data-aos="flip-up">
              <div className="col">
                <h1>
                  Empowering<span> Digital Innovation </span>
                </h1>
                <p>
                  At TechBolted, we 0think technology is most powerful when it
                  2019s personal. We 2019re not here to unleash more code 20upon
                  the world we 2019re here to create experiences that matter.
                </p>
                <p>
                  We 2019re 20not making apps or websites, but rather building
                  solutions that solve real, actual business problems and
                  deliver measurable results. We collaborate with you 20to build
                  tech that serves your vision. Real problems. Business
                  challenges. Growth blockers. Creative gaps. And we do it
                  together with a team 20of thinkers and makers: strong
                  developers, tasteful designers, and strategists who understand
                  context.
                </p>
              </div>
              <div className="col">
                <div className="img-box">
                  <img src="images/banner01.png" alt="#" />
                </div>
              </div>
            </div>
          </div>
          <div className="bannerBottom">
            <div className="container" data-aos="flip-up">
              <p>
                We help startups build, launch, and scale faster 2014with
                tailored tech solutions that drive real growth. From MVP to
                market dominance, we 2019re your tech partner for speed,
                efficiency, and results. See why we stand out here!
              </p>
              <a href="#ContactUs" className="btn">
                Learn more
              </a>
            </div>
          </div>
        </div>

        <main id="main">
          <section className="section">
            <div className="container" data-aos="flip-up">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="img-box p-3">
                    <img src="images/img02.png" alt="#" />
                  </div>
                </div>
                <div className="col-lg-6">
                  <h2>
                    Did <span>You</span> Know?
                  </h2>
                  <p>
                    <b>Blockchain isn 2019t just for crypto.</b> <br />
                    We 2019ve helped businesses use blockchain for voting
                    systems, data security, and affiliate tracking.
                  </p>
                  <p>
                    <b>
                      Custom CMS saves businesses 30 2050% in operational
                      overhead.
                    </b>{" "}
                    <br />
                    We build CMS platforms that give you full control
                    2014without the tech headaches.
                  </p>
                  <p>
                    <b>
                      Digital marketing delivers 3x the ROI of traditional
                      methods.
                    </b>{" "}
                    <br />
                    Our strategies don 2019t just look good 2014they 2019re
                    backed by data and built to perform.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="section bg1">
            <div className="container" data-aos="flip-up">
              <div className="sectionHeader text-center">
                <h2>
                  <span>Our</span> Services
                </h2>
                <p>
                  We offer end-to-end digital solutions tailored to grow your
                  business and elevate your brand.
                </p>
              </div>
              <div className="row colList waveList text-center">
                <div className="col-lg-4">
                  <div className="box">
                    <h5>Web & Mobile Development</h5>
                    <p>
                      Your vision meets our technical magic to craft fast,
                      beautiful, and intuitive platforms that don't just
                      function flawlessly, but feel like a natural extension of
                      your brand. From the first click to the final conversion,
                      we engineer every interaction to delight users and drive
                      results.
                    </p>
                    <a href="#ContactUs" className="btn">
                      Learn More
                    </a>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="box">
                    <h5>E-Commerce Solutions</h5>
                    <p>
                      Turn browsers into buyers with online stores built for
                      speed and sales. We integrate powerful platforms like
                      Shopify to create shopping experiences that feel
                      effortless 2014and drive serious revenue.
                    </p>
                    <a href="#ContactUs" className="btn">
                      Learn More
                    </a>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="box">
                    <h5>Blockchain Development</h5>
                    <p>
                      Beyond the hype, we build real blockchain solutions
                      2014secure smart contracts, decentralized apps, and
                      transparent systems that put trust back into digital
                      transactions.
                    </p>
                    <a href="#ContactUs" className="btn">
                      Learn More
                    </a>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="box">
                    <h5>Custom CMS Development</h5>
                    <p>
                      Tired of wrestling with clunky content systems? We build
                      intuitive CMS platforms that let you update content with
                      ease 2014no tech headaches required.
                    </p>
                    <a href="#ContactUs" className="btn">
                      Learn More
                    </a>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="box">
                    <h5>Affiliate Systems</h5>
                    <p>
                      Grow your tribe with affiliate platforms designed to turn
                      partners into profit. We create systems that make scaling
                      your reach (and revenue) effortless.
                    </p>
                    <a href="#ContactUs" className="btn">
                      Learn More
                    </a>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="box">
                    <h5>Digital Marketing</h5>
                    <p>
                      Cut through the noise with marketing that actually works.
                      We combine data and creativity to attract your ideal
                      customers 2014and keep them engaged
                    </p>
                    <a href="#ContactUs" className="btn">
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="section">
            <div className="container" data-aos="flip-up">
              <div className="sectionHeader text-center">
                <h2>
                  <span>Our</span> Process
                </h2>
                <p>
                  At DevDoc, the key to successful marketing lies in
                  understanding your audience and <br /> delivering targeted
                  strategies. Here's how we do it:
                </p>
              </div>
              <ul className="processList">
                <li>
                  <div className="box">
                    <div className="description">
                      <h5>Discovery & Strategy</h5>
                      <p>
                        Understanding your vision and setting clear objectives.
                      </p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="box">
                    <div className="description">
                      <h5>Design & Development</h5>
                      <p>
                        Creating user-centric designs and developing robust
                        solutions.
                      </p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="box">
                    <div className="description">
                      <h5>Testing & Quality Assurance</h5>
                      <p>
                        Guaranteeing reliability, speed, and protection with
                        thorough quality checks.
                      </p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="box">
                    <div className="description">
                      <h5>Launch & Support</h5>
                      <p>
                        Deploying your solution and providing ongoing support
                        for continuous improvement.
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </section>
          <section className="section bg-transparent" id="ContactUs">
            <div className="container" data-aos="flip-up">
              <div className="row">
                <div className="col-lg-12">
                  <div className="sectionHeader">
                    <h2>Get in touch with us!</h2>
                    <p>
                      Please fill out the contact form to discuss how we can
                      collaborate to create exceptional and impactful digital
                      experiences. We look forward to partnering with you and
                      making your brand shine.
                    </p>
                  </div>
                </div>
                <div className="col-lg-12">
                  <form
                    className="contactForm row"
                    id="contactForm"
                    action="https://www.techbolted.com/validation"
                    method="post"
                  >
                    <div className="form-group col-md-6">
                      <div className="inputBox">
                        <label>Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Name"
                          name="name"
                          required
                        />
                        <div className="iconBox">
                          <i className="fal fa-user"></i>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="inputBox">
                        <label>Email</label>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="Enter Email"
                          name="email"
                          required
                        />
                        <div className="iconBox">
                          <i className="fal fa-envelope-open"></i>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12">
                      <div className="inputBox">
                        <label>Subject</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Subject"
                          name="subject"
                          required
                        />
                        <div className="iconBox">
                          <i className="fal fa-heading"></i>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12">
                      <div className="inputBox">
                        <label>Message</label>
                        <textarea
                          placeholder="Enter Message"
                          name="message"
                          required
                        ></textarea>
                        <div className="iconBox">
                          <i className="fal fa-pencil"></i>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-12 d-flex justify-content-center mt-3">
                        <button type="submit" className="btn col-4 ">
                          Submit
                        </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Success Modal */}
      <div
        className="modal fade"
        id="successModal"
        tabIndex={-1}
        aria-labelledby="successModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header border-0">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body text-center">
              <div className="mb-4">
                <h2 className="mb-0">
                  Thank <span className="themeColor">You!</span>
                </h2>
              </div>
              <div className="mb-4">
                <p className="fw-bold">YOUR MESSAGE IS WELL RECEIVED.</p>
                <p>
                  We appreciate you reaching out to us. Our team will review
                  your message and respond as soon as possible. In the meantime,
                  feel free to explore our website or check your inbox for any
                  updates.
                </p>
              </div>
              <div className="modal-footer border-0 justify-content-center">
                <button type="button" className="btn" data-bs-dismiss="modal">
                  Close
                </button>
                <a href="https://www.techbolted.com" className="btn border">
                  Back To Homepage
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Error Modal */}
      <div
        className="modal fade"
        id="errorModal"
        tabIndex={-1}
        aria-labelledby="errorModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header border-0">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body text-center">
              <div className="mb-4">
                <h2 className="mb-0">
                  Oh <span className="themeColor">No!</span>
                </h2>
              </div>
              <div className="mb-4">
                <p className="fw-bold">
                  THERE WAS AN ISSUE WITH YOUR SUBMISSION.
                </p>
                <p className="show_contact_error">
                  We encountered an error while processing your request. Please
                  go back and try again. If the issue persists, ensure all
                  required fields are filled out correctly or refresh the page
                  before resubmitting. For further assistance, feel free to
                  contact our support team.
                </p>
              </div>
              <div className="modal-footer border-0 justify-content-center">
                <button type="button" className="btn" data-bs-dismiss="modal">
                  Close
                </button>
                <a href="https://www.techbolted.com/" className="btn border">
                  Back To Homepage
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
