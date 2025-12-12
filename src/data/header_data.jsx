import language from "./json/language_opt.json";
import currency from "./json/currency_opt.json";

import { IoMdPerson } from "react-icons/io";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { IoCart, IoCartOutline } from "react-icons/io5";
import { BsGearWide } from "react-icons/bs";
import { BsGearWideConnected } from "react-icons/bs";

class Button {
  constructor(
    id,
    value,
    hidden = false,
    primary = null,
    secondary = null,
    ...args
  ) {
    this._id = id;
    this.value = value;
    this.hidden = hidden || false;
    this.primary = primary;
    this.secondary = secondary || primary;
    this.color = args[0] || "";
    this.onHover = args[1] ? args[1] : "";
  }

  show(value) {
    this.hidden = !(value || false);
  }
}

export async function fetchData() {
  return {
    mail: "mhhasanul@gmail.com",
    contact: "(12345)67890",
    top: {
      select: {
        language,
        currency,
      },
      button: [
        new Button("login-btn", "login", false, <IoMdPerson />),
        new Button(
          "wishlist-btn",
          "wishlist",
          false,
          <FaRegHeart />,
          <FaHeart />
        ),
        new Button("account-btn", "empty", true, <IoMdPerson />),
        new Button("cart-btn", "empty", false, <IoCartOutline />, <IoCart />),
      ],
      navigation: ["home", "blog", "shop", "contact", "help"],
    },
    sidePannel: {
      buttons: [
        new Button(
          "login-btn",
          "login",
          false,
          <IoMdPerson />,
          null,
          "bg-green-500 text-white",
          "hover:bg-green-400"
        ),
        new Button(
          "wishlist-btn",
          "wishlist",
          false,
          <FaRegHeart />,
          <FaHeart />,
          "bg-pink-500 text-white",
          "hover:bg-pink-400"
        ),
        new Button("account-btn", "empty", true, <IoMdPerson />),
        new Button(
          "cart-btn",
          "cart",
          false,
          <IoCartOutline />,
          <IoCart />,
          "bg-yellow-400 text-black",
          "hover:bg-yellow-500"
        ),
        new Button(
          "setting-btn",
          "setting",
          false,
          <BsGearWide />,
          <BsGearWideConnected />,
          "bg-gray-500 text-white",
          "hover:bg-black"
        ),
      ],
    },
  };
}
