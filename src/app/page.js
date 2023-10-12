"use client";
import Image from "next/image";
import Link from "next/link";
import { AiOutlineMenu } from "react-icons/ai";
import { BsLinkedin, BsInstagram } from "react-icons/bs";

import MPLogo from "../assets/img/logo-mariana-philip-color.png";
import MPAvatar from "../assets/img/avatar-mariana-philip.png";
import MPIsotipo from "../assets/img/isotipo-mariana-philip-color.png";

import Avatar from "../assets/avatar.jpeg";

import ImgCasamiento from "../assets/img/background3-2.jpg";
import ImgFiestaXV from "../assets/img/background4.jpg";
import ImgEvCorp from "../assets/img/background5.jpg";
import ImgCumple from "../assets/img/background.jpg";
import ImgInfantiles from "../assets/img/background2.jpg";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";

export default function HomePage() {
  // AOS EFFECT
  useEffect(() => {
    AOS.init({
      once: true,
    });
  }, []);

  // NAVBAR EFFECT
  // NAVBAR EFFECT
  const [openMenu, setOpenMenu] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <main className="w-full min-h-screen bg-black ">
      <nav
        className={` ${
          isScrolled
            ? "bg-black text-champagne-200"
            : "border-none bg-black text-champagne-200"
        } transition-all ease-in-out duration-300 font-bold z-30 w-full h-28  fixed top-0 flex items-center justify-around`}
      >
        {/* LOGO */}
        <div className="flex text-center xs:w-full lg:w-1/6   items-center justify-around  ">
          <Link href={"/"}>
            <Image src={MPIsotipo} width={170} />
          </Link>
          {/* MENU MOBILE */}
          <div
            className="flex lg:hidden justify-center items-center "
            onClick={() => setOpenMenu(!openMenu)}
          >
            <AiOutlineMenu className="text-3xl" />
          </div>
          <div
            className={` ${
              openMenu ? `flex` : "hidden"
            } md:hidden bg-black flex flex-col gap-16 w-full h-screen absolute top-28`}
          >
            <div className="flex flex-col  mt-5 items-center gap-5">
              <ul className="flex flex-col text-xl  items-center gap-2">
                <li>
                  <a href="#about" onClick={() => setOpenMenu(false)}>SOBRE MI</a>
                </li>
                <li className="cursor-pointer group  h-auto " onClick={() => setOpenMenu(false)}>
                  <a href="#eventos">EVENTOS</a>
                </li>
              </ul>
              <Link
                className={`text-xl border px-2 py-1 rounded-md transition-all duration-100 border-champagne-300 text-champagne-200 hover:bg-champagne-400 hover:text-white`}
                href={"#contacto"}
                onClick={() => setOpenMenu(false)}
              >
                CONTACTO
              </Link>
            </div>
            {/* REDES SOCIALES */}
            <ul className="flex flex-col text-3xl gap-3 items-center">
              <li>
                <Link href={"https://linkedin.com"} target="_blank">
                  <BsLinkedin />
                </Link>
              </li>
              <li>
                <Link href={"https://instagram.com"} target="_blank">
                  <BsInstagram />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* NAVEGACION */}
        <div className=" gap-10 xs:hidden lg:flex">
          <div className="flex items-center gap-10">
            <ul className="flex text-md items-center gap-3">
              <li>
                <a href="#about">SOBRE MI</a>
              </li>
              <li className="cursor-pointer group  h-auto ">
                <a href="#eventos">EVENTOS</a>
              </li>
            </ul>
            <Link
              className={`text-sm border px-2 py-1 rounded-md transition-all duration-100 border-champagne-300 text-champagne-200 hover:bg-champagne-400 hover:text-white`}
              href={"#contacto"}
            >
              CONTACTO
            </Link>
          </div>
          {/* REDES SOCIALES */}
          <ul className="flex text-3xl gap-3 items-center">
            <li>
              <Link href={"https://linkedin.com"} target="_blank">
                <BsLinkedin />
              </Link>
            </li>
            <li>
              <Link href={"https://instagram.com"} target="_blank">
                <BsInstagram />
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <header className="w-full bg-black  min-h-screen select-none flex items-center justify-center">
        <div className="flex w-80 xs:w-60 h-auto flex-col items-center justify-center text-white z-10">
          <Image src={MPLogo} className="w-full h-full object-cover" />
        </div>
      </header>

      <section
        data-aos="fade-up"
        data-aos-duration="2000"
        className="  xs:gap-16  flex xs:flex-col md:flex-row   items-center py-4  justify-around  w-full xs:h-auto md:h-auto bg-black"
      >
        <div id="about" className="xs:-translate-y-32  lg:-translate-y-96"></div>
        <div className=" md:w-1/4  md:h-2/4 xs:w-3/4 overflow-hidden  rounded-full md:ml-10 ">
          <Image
            src={Avatar}
            alt="Mariana Philip, Event Planner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:w-1/2 md:h-auto  xs:w-full xs:h-auto xs:p-4   rounded-lg flex items-center justify-center ">
          <p className="md:text-left  xs:text-left  md:leading-snug xs:leading-snug  tracking-wider text-champagne-200 font-normal md:text-sm lg:text-md xs:text-md xl:text-lg   font-poppins">
            Soy Mariana Philip, Psicopedagoga recibida, con la carrera de
            Psicología cursada completa; comencé a organizar eventos en el año
            2000. Pionera en el rubro, fui tomada como referente del mercado
            desde entonces y he sido convocada en innumerables ocasiones por
            diferentes medios de prensa y comunicación de radio, televisión,
            diarios y revistas, para opinar acerca de diversos temas
            relacionados al mundo de los eventos. <br />
            <br /> Me especialice en Bodas de destino; pero organizo todo tipo
            de fiestas: Casamientos, cumpleaños de 15, cumpleaños en general,
            eventos infantiles, eventos corporativos; partiendo de la premisa de
            que cada momento es único para cada persona en particular. <br />
            <br /> Creamos, diseñamos, imaginamos y producimos los mejores
            eventos de Buenos Aires y nos acompañan los proveedores más
            prestigiosos del mercado. <br />
            <br /> Realizamos eventos en el interior del país, así como en el
            exterior. Y lo más importante: trabajamos con el objetivo de que ese
            día sea inolvidable.
          </p>
        </div>
      </section>

      <section className="  lg:gap-52 xs:gap-32  flex flex-col items-center  justify-center w-full h-auto bg-black">
      <div id="eventos" className="  "></div>

        <div
          data-aos="fade-up"
          data-aos-duration="2000"
          className=" w-full h-auto flex xs:flex-col xs:mt-10 md:mt-0 md:flex-row justify-center md:gap-32 xs:gap-10 items-center "
        >
          <div className="md:w-1/3 md:h-3/4 xs:w-full    rounded-lg flex items-center justify-center ">
            <h2 className="md:text-5xl xl:text-7xl xs:text-4xl text-champagne-200 font-poppins">
              Casamientos
            </h2>
          </div>
          <div
            data-aos="fade-up"
            data-aos-duration="2000"
            className="md:w-1/3 xs:w-3/4    rounded-lg flex items-center justify-center  rounded-bl-lg"
          >
            <Image
              src={ImgCasamiento}
              layout="responsive"
              objectFit="cover"
              className="rounded-lg shadow-sm shadow-champagne-200"
            />
          </div>
        </div>

        <div
          data-aos="fade-up"
          data-aos-duration="2000"
          className="w-full h-auto flex xs:flex-col md:flex-row-reverse justify-center md:gap-32 xs:gap-10 items-center "
        >
          <div className="md:w-1/3 md:h-3/4 xs:w-full    rounded-lg flex items-center justify-center ">
            <h2 className="md:text-5xl xl:text-7xl xs:text-4xl   text-center text-champagne-200 font-poppins">
              Fiestas de 15
            </h2>
          </div>
          <div className="md:w-1/3 xs:w-3/4    rounded-lg flex items-center justify-center  rounded-bl-lg">
            <Image
              src={ImgFiestaXV}
              layout="responsive"
              objectFit="cover"
              className="rounded-lg shadow-sm shadow-champagne-200"
            />
          </div>
        </div>
        <div
          data-aos="fade-up"
          data-aos-duration="2000"
          className="w-full h-auto flex xs:flex-col md:flex-row justify-center md:gap-32 xs:gap-10 items-center "
        >
          <div className="md:w-1/3 md:h-3/4 xs:w-full    rounded-lg flex items-center justify-center ">
            <h2 className="md:text-5xl xl:text-7xl xs:text-4xl   text-center text-champagne-200 font-poppins">
              Eventos Corporativos
            </h2>
          </div>
          <div className="md:w-1/3 xs:w-3/4    rounded-lg flex items-center justify-center  rounded-bl-lg">
            <Image
              src={ImgEvCorp}
              layout="responsive"
              objectFit="cover"
              className="rounded-lg shadow-sm shadow-champagne-200"
            />
          </div>
        </div>
        <div
          data-aos="fade-up"
          data-aos-duration="2000"
          className="w-full h-auto flex xs:flex-col md:flex-row-reverse justify-center md:gap-32 xs:gap-10 items-center "
        >
          <div className="md:w-1/3 md:h-3/4 xs:w-full   rounded-lg flex items-center justify-center ">
            <h2 className="md:text-5xl xl:text-7xl xs:text-4xl   text-center text-champagne-200 font-poppins">
              Cumpleaños
            </h2>
          </div>
          <div className="md:w-1/3 xs:w-3/4    rounded-lg flex items-center justify-center  rounded-bl-lg">
            <Image
              src={ImgCumple}
              className="w-full h-full object-cover rounded-lg shadow-sm shadow-champagne-200"
            />
          </div>
        </div>
        <div
          data-aos="fade-up"
          data-aos-duration="2000"
          className="w-full h-auto flex xs:flex-col md:flex-row justify-center md:gap-32 xs:gap-10 items-center "
        >
          <div className="md:w-1/3 md:h-3/4 xs:w-full    rounded-lg flex items-center justify-center ">
            <h2 className="md:text-5xl xl:text-7xl xs:text-4xl   text-center text-champagne-200 font-poppins">
              Eventos <br /> Infantiles
            </h2>
          </div>
          <div className="md:w-1/3 xs:w-3/4    rounded-lg flex items-center justify-center  rounded-bl-lg">
            <Image
              src={ImgInfantiles}
              layout="responsive"
              objectFit="cover"
              className="rounded-lg shadow-sm shadow-champagne-200"
            />
          </div>
        </div>
      </section>

      <section id="contacto" className="w-full min-h-screen xs:mt-20 md:px-20 flex justify-center items-center bg-black">
        <div className=" w-full  h-auto flex xs:flex-col lg:flex-row xs:gap-10   justify-center items-center ">
          <div
            data-aos="fade-right"
            data-aos-duration="2000"
            className="lg:w-1/2   xs:w-full  flex flex-col items-center gap-5 justify-center"
          >
            <p className="font-poppins  xs:px-10 md:p-2 text-md xl:text-xl leading-normal text-left  text-champagne-200 font-normal">
              Hacemos de este camino un trabajo personalizado, asesorando en la
              elección de cada rubro a contratar teniendo en cuenta ante todo el
              gusto personal y sabiendo que un casamiento, una fiesta de 15 o
              cualquier tipo de evento social es algo que se vive una sola vez.
            </p>
            <div className="flex items-center justify-end w-full px-10">
              <p className="font-poppins xs:text-xl md:text-2xl text-champagne-200">
                Mariana Philip
              </p>
            </div>
          </div>

          <div
            data-aos="fade-up"
            data-aos-duration="2000"
            className=" xs:w-full lg:w-1/2 h-full p-3  flex justify-center items-center"
          >
            <form className="bg-neutral-950 font-poppins p-3 w-full h-3/4 rounded-lg flex flex-col items-center justify-center gap-3">
              <h4 className="font-poppins font-medium text-3xl my-2 text-champagne-200">
                Agenda una cita
              </h4>

              <input
                type="text"
                className="xs:w-full md:w-full py-2 px-2 rounded-lg text-champagne-50 placeholder:text-champagne-50 bg-neutral-700"
                placeholder="Nombre"
              />
              <input
                type="text"
                className="xs:w-full md:w-full py-2 px-2 rounded-lg text-champagne-50 placeholder:text-champagne-50 bg-neutral-700"
                placeholder="Apellido"
              />
              <input
                type="text"
                className="xs:w-full md:w-full py-2 px-2 rounded-lg text-champagne-50 placeholder:text-champagne-50 bg-neutral-700"
                placeholder="Telefono"
              />
              <input
                type="text"
                className="xs:w-full md:w-full py-2 px-2 rounded-lg text-champagne-50 placeholder:text-champagne-50 bg-neutral-700"
                placeholder="E-mail"
              />
              <textarea
                name=""
                id=""
                cols="50"
                rows="7"
                className="resize-none xs:w-full md:w-full py-2 px-2 rounded-lg text-champagne-50 placeholder:text-champagne-50 bg-neutral-700"
                placeholder="Mensaje o consulta"
              ></textarea>
              <button className=" py-2 px-5 text-lg bg-neutral-700  text-champagne-50 hover:bg-neutral-600 rounded-lg">
                Enviar
              </button>
            </form>
          </div>
        </div>
      </section>

      <section
        data-aos="fade-up"
        data-aos-duration="3000"
        className=" w-full xs:h-auto py-20 md:min-h-screen  bg-black flex xs:flex-col-reverse lg:flex-row xs:gap-20 lg:gap-0 justify-end "
      >
        <div className="  flex items-center justify-center w-full">
          <a
            href="https://instagram.com"
            target="_blank"
            className="bg-white group cursor-pointer overflow-hidden shadow-md shadow-champagne-400 rounded-xl bg-[url('../assets/img/instagram-feed.jpg')]  bg-cover bg-left xs:w-3/4 xs:h-96  lg:w-3/4 lg:h-3/4"
          >
            <div className="w-full h-full xs:py-10 md:py-0 flex group hover:backdrop-brightness-100 transition-all duration-100 backdrop-brightness-50 items-center justify-center">
              <BsInstagram className="md:text-9xl xs:text-5xl group-hover:hidden transition-all duration-100 text-champagne-200" />
            </div>
          </a>
        </div>
        <div className=" flex  items-center justify-center flex-col w-full xs:gap-10 md:gap-20">
          <h3 className="xs:text-3xl md:text-5xl xl:text-7xl font-poppins text-champagne-300 text-center font-medium leading-normal tracking-wide">
            Seguinos en nuestras <br /> redes sociales
          </h3>
          <p className="rounded-sm xl:text-2xl   xs:text-md md:text-xl xs:text-center lg:text-left font-poppins text-champagne-200 w-full rounded-l-xl  leading-snug tracking-wide bg-neutral-950 p-4">
            Visita nuestro perfil de Instagram y enterate de las ultimas
            novedades de Mariana Philip
          </p>
        </div>
      </section>

      <footer className="w-full xs:h-auto md:h-56 xs:gap-12 md:gap-0 xs:pb-12 md:pb-0 bg-black flex xs:flex-col md:flex-row items-center justify-evenly ">
        <p className="text-sm text-white text-center">
          Copyright 2023 © <br /> Todos los derechos reservados.
        </p>
        <Image src={MPLogo} width={100} />
        <div className="text-white flex flex-col gap-4 items-center">
          <p className="font-poppins text-sm">
            mariana.eventplanners@gmail.com
          </p>
          <div className="flex gap-3 text-2xl">
            <BsInstagram /> <BsLinkedin />
          </div>
        </div>
      </footer>
    </main>
  );
}
