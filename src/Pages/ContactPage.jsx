import React from 'react'
import Button from '../Components/Button'

export default function ContactPage() {
  return (
     <section className="contact-us py-5">
        <div className="container">
          <h2 className="text-center mb-4">Contact Us</h2>

          <p className="text-center  mb-4">
            Have questions or want to know more? Get in touch with us and we’ll
            respond as soon as possible.
          </p>

          <div className="row justify-content-center">
            <div className="col-md-6">
              <form>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                    required
                  />
                </div>
                <div className="mb-3">
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Your Message"
                    required
                  ></textarea>
                </div>
                <div className="text-center">
                  <Button Name="Send Message" />
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
  )
}
