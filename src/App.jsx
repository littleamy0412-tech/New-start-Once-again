import React, { useEffect, useState } from "react";
import { fetchData } from "./data/header_data";
import { LuMail } from "react-icons/lu";
import { BiSolidPhoneCall } from "react-icons/bi";
import { HiMagnifyingGlass } from "react-icons/hi2";
import { useTranslation } from "react-i18next";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoCloseSharp } from "react-icons/io5";
import Logo from "./assets/Hekto.png";

function App() {
  const [headerData, setHeaderData] = useState({});
  const [menu, setMenu] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const init = async () => {
      const fetchedData = await fetchData();
      setHeaderData(fetchedData);
    };

    init();
  }, []);

  // #region Header Top
  const Header_Top = () => {
    // #region Button Creator
    const Button = ({ data }) => {
      const { _id, value, primary, secondary, hidden } = data;
      const [hover, setHover] = useState(false);
      return (
        <button
          id={_id}
          key={_id}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className={`flex items-center gap-1 px-4 cursor-pointer ${
            hidden ? "hidden" : ""
          } ${_id == "cart-btn" ? "text-xl" : ""}`}
        >
          {t(`header.top.button.${value}`)} {hover ? secondary : primary}
        </button>
      );
    };

    return (
      <>
        <div
          id="header_top"
          className="min-h-10 max-w-[1300px] m-auto flex justify-between text-white font-bold gap-2"
        >
          {
            // #region Contact Section
          }
          <div id="contact" className="flex gap-2 pl-2">
            <div id="mail" className="flex items-center gap-2">
              <LuMail /> {headerData.mail}
            </div>
            <div id="contact" className="flex items-center gap-2">
              <BiSolidPhoneCall /> {headerData.contact}
            </div>
          </div>

          {
            // #region Other Section
          }
          <div id="others" className="flex">
            {
              // #region select
            }
            <select
              name="language"
              id="language"
              className="max-w-[200px] px-4"
              onChange={(e) => i18n.changeLanguage(e.target.value)}
              value={i18n.language}
            >
              {headerData.top?.select?.language.map((el) => {
                return (
                  <option value={el.sh} key={el.sh}>
                    {el.value}
                  </option>
                );
              })}
            </select>
            <select name="currency" id="currency" className="px-4">
              {headerData.top?.select?.currency.map((el) => {
                return (
                  <option value={el} key={el}>
                    {el}
                  </option>
                );
              })}
            </select>

            {
              // #region button
            }
            {headerData.top?.button.map((el) => {
              return <Button data={el} />;
            })}
          </div>
        </div>
      </>
    );
  };

  // #region Header Bottom
  const Header_Bottom = () => {
    return (
      <>
        <div className="border-b border-gray-200 max-w-[1300px] m-auto flex justify-between gap-2 h-[50px]">
          {
            // #region Logo
          }
          <div id="logo" className="flex items-center px-2">
            <img
              src={Logo || ""}
              alt="logo"
              className="h-full w-full max-h-[80%] object-contain"
            />
          </div>

          {
            // #region Navigation
          }
          <div id="navigation" className="flex max-[940px]:hidden">
            {headerData.top?.navigation.map((el) => {
              return (
                <li
                  key={el}
                  id={`-${el}`}
                  className="list-none cursor-pointer hover:bg-gray-100 px-4 flex items-center hover:text-pink-500"
                >
                  {t(`header.top.navigation.${el}`)}
                </li>
              );
            })}
          </div>

          {
            // #region Search Bar
          }
          <div
            id="search-bar"
            className="min-w-[200px] flex overflow-hidden rounded-[2px] my-2 mr-1 max-[520px]:hidden"
          >
            <input
              type="text"
              name="search"
              id="search-input"
              placeholder={t("header.top.search")}
              className="border border-r-0 pl-4 py-2 border-gray-300"
            />
            <button className="bg-pink-500 text-white text-2xl px-2">
              <HiMagnifyingGlass />
            </button>
          </div>

          {
            // #region Menu Button
          }
          <button
            onClick={() => setMenu(true)}
            className="text-2xl px-5 cursor-pointer transition duration-200 hover:bg-gray-100 min-[1000px]:hidden"
          >
            <RxHamburgerMenu />
          </button>
        </div>
      </>
    );
  };

  const Menu = () => {
    const Button = ({ data }) => {
      const { _id, value, primary, secondary, hidden, color, onHover } = data;
      const [hover, setHover] = useState(false);
      return (
        <button
          id={_id}
          key={_id}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className={` ${onHover} flex items-center gap-1 px-4 cursor-pointer transition duration-200 justify-center rounded py-4 ${
            hidden ? "hidden" : ""
          } ${color}`}
        >
          {t(`header.side-pannel.${value}`)}{" "}
          <span className={` ${_id == "cart-btn" ? "text-xl" : ""}`}>
            {hover ? secondary : primary}
          </span>
        </button>
      );
    };
    return (
      <>
        <div
          className={`fixed top-0 left-0 right-0 bottom-0 p-2 bg-[rgba(200,200,200,.2)] backdrop-blur-sm pt-40 h-svh overflow-auto ${
            menu ? "" : "hidden"
          }`}
        >
          {
            // #region Title
          }
          <div className="h-38 absolute top-0 left-0 right-0 flex items-center px-2">
            <img
              src={Logo || ""}
              alt="logo"
              className="h-full object-contain max-h-[50%]"
            />
            <button
              className="bg-red-500 text-white absolute top-1 right-1 h-[50px] w-[50px] text-4xl flex items-center justify-center rounded cursor-pointer transition duration-200 hover:bg-red-400"
              onClick={() => setMenu(false)}
            >
              <IoCloseSharp />
            </button>
          </div>

          {
            // #region Header Top
          }
          <div className="min-h-50 w-full rounded flex flex-col min-[795px]:flex-row min-[940px]:flex-col gap-2">
            <div className="flex-1 flex flex-col gap-2">
              <div className="border flex-1 flex py-4 items-center px-5 rounded gap-2">
                <LuMail /> {headerData.mail}
              </div>
              <div className="border flex-1 flex py-4 items-center px-5 rounded gap-2">
                <BiSolidPhoneCall /> {headerData.contact}
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <section className="flex gap-2">
                <select
                  className="border px-5 flex py-2 rounded flex-1 w-0"
                  id="language"
                  onChange={(e) => i18n.changeLanguage(e.target.value)}
                  value={i18n.language}
                >
                  {headerData.top?.select?.language.map((el) => {
                    return (
                      <option value={el.sh} key={el.sh}>
                        {el.value}
                      </option>
                    );
                  })}
                </select>
                <select
                  className="border px-5 flex py-2 rounded min-w-[200px]"
                  id="currency"
                >
                  {headerData.top?.select?.currency.map((el) => {
                    return (
                      <option value={el} key={el}>
                        {el}
                      </option>
                    );
                  })}
                </select>
              </section>
              <div className="rounded flex-1 grid grid-cols-2 gap-2">
                {headerData.sidePannel?.buttons.map((el) => {
                  return <Button data={el} />;
                })}
              </div>
            </div>
          </div>

          {
            // #region Header Bottom
          }
          <div className="min-h-50 flex flex-col py-4 gap-2 pb-30 min-[940px]:hidden">
            {headerData.top?.navigation.map((el) => {
              return (
                <button
                  key={el}
                  id={`-${el}`}
                  className="border font-bold border-gray-400 py-3 cursor-pointer px-4 rounded transition duration-200 hover:text-white hover:bg-pink-500"
                >
                  {t(`header.top.navigation.${el}`)}
                </button>
              );
            })}
          </div>
        </div>
      </>
    );
  };

  return (
    <>
      <header className="shadow-lg">
        <div className="bg-purple-500 max-[1000px]:hidden">
          <Header_Top />
        </div>
        <div className="bg-white">
          <Header_Bottom />
        </div>
      </header>
      <Menu />
    </>
  );
}

export default App;
