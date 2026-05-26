"use client";
import { useState } from "react";
import { SiGmail } from "react-icons/si";
import { FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/app/api/firebase/firebase.config";
import toast from "react-hot-toast";
import { usePathname } from "next/navigation";
import SocialMediaButton, {
  socialMediaLinks,
} from "@/app/components/button/SocialMediaButton";

export default function Contact() {
  const [name, setName] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const dbref = collection(db, "Contact");
  const pathname = usePathname();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name || !subject || !email || !message) {
      toast.error("Oh no, message failed to send, bro! 😢");
      return;
    }

    try {
      await addDoc(dbref, {
        Name: name,
        Subject: subject,
        Email: email,
        Message: message,
      });
      toast.success("Message sent successfully. Thanks, bro! 😄");
      setName("");
      setSubject("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error(error);
      toast.error("Oh no, message failed to send, bro! 😢");
    }

    window.history.replaceState(null, "", pathname);
  };

  return (
    <section
      className="py-16 lg:section bg-secondary/70 backdrop-blur-[3px]"
      id="contact"
    >
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row px-3 lg:px-0 lg:py-8 pb-0">
          {/* Contact Content */}
          <div className="flex-1">
            <motion.div
              variants={useFadeIn("down", 0.5)}
              initial="hidden"
              whileInView={"show"}
              viewport={{ once: false, amount: 0.7 }}
            >
              <h3 className="text-[20px] lg:text-[26px] font-bold italic mb-2 tracking-wide">
                <span className="text-red">Contact </span> Me
              </h3>
              <h2 className="text-[38px] lg:text-[50px] leading-none mb-12">
                Get in touch if <br /> You have a need!
              </h2>
              {/* Info Content */}
              <div className="flex flex-col pt-5 lg:pt-10 space-y-5">
                <div className="items-center inline-flex space-x-2 pb-5">
                  <motion.div
                    animate={{ opacity: [1, 0.5, 1], scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <SiGmail size={65} color="#ff0000" />
                  </motion.div>
                  <span className="pl-3 font-semibold text-[17px] lg:text-xl">
                    Email :
                    <span className="text-xs lg:text-sm font-normal">
                      <br />
                      <a href="mailto:john.doe@example.com?subject=Subject%20of%20the%20email&body=Fill%20the%20message%20here">
                        john.doe@example.com
                      </a>
                    </span>
                  </span>
                </div>
                <div className="items-center inline-flex space-x-2">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  >
                    <FaMapMarkerAlt size={65} color="#008000" />
                  </motion.div>
                  <span className="pl-3 font-semibold text-[17px] lg:text-xl">
                    Address :
                    <span className="text-xs lg:text-sm font-normal">
                      <br />
                      Based in Jakarta, Indonesia
                    </span>
                  </span>
                </div>
              </div>
            </motion.div>
            {/* Social Media Content */}
            <div className="flex pb-10 lg:pb-0 pt-20 lg:pt-[130px] text-[16px] lg:text-[18px] gap-x-3 lg:gap-x-5">
              {socialMediaLinks.map(
                ({ href, icon, animation, delay }, index) => (
                  <SocialMediaButton
                    key={index}
                    href={href}
                    icon={icon}
                    animation={animation}
                    delay={delay}
                  />
                ),
              )}
            </div>
          </div>
          {/* Form Content */}
          <motion.form
            variants={useFadeIn("up", 0.5)}
            initial="hidden"
            whileInView={"show"}
            onSubmit={handleSubmit}
            viewport={{ once: false, amount: 0.7 }}
            className="flex flex-col flex-1 items-start gap-y-6 pt-5 pb-11 px-5 rounded-2xl border"
          >
            <div className="flex flex-col w-full lg:w-[600px] items-center justify-start p-2 pb-5 gap-4">
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                name="fullName"
                type="text"
                className="bg-transparent placeholder:focus:text-red_ori focus:border-red_ori border-b transition-all py-3 outline-none w-full"
                placeholder="Full Name :"
              />
              <input
                onChange={(e) => setSubject(e.target.value)}
                value={subject}
                name="subject"
                type="text"
                className="bg-transparent placeholder:focus:text-red_ori focus:border-red_ori border-b transition-all py-3 outline-none w-full"
                placeholder="Subject :"
              />
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                name="email"
                type="email"
                className="bg-transparent placeholder:focus:text-red_ori focus:border-red_ori border-b transition-all py-3 outline-none w-full"
                placeholder="Email :"
              />
              <textarea
                onChange={(e) => setMessage(e.target.value)}
                value={message}
                cols={0}
                rows={4}
                name="message"
                className="bg-transparent placeholder:focus:text-red_ori focus:border-red_ori border-b transition-all pt-3 pb-12 resize-none outline-none w-full"
                placeholder="Message :"
              />
            </div>
            <div className="flex justify-start items-start w-full">
              <button className="btn btn-lg" type="submit">
                Send Message
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
