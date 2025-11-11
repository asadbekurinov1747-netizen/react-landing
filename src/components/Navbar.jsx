import React, { useState, useEffect } from "react";
import { Navbar, Button, IconButton, Typography } from "@material-tailwind/react";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export function ComplexNavbar() {
  const { i18n, t } = useTranslation();
  const [dark, setDark] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const changeLang = () => {
    i18n.changeLanguage(i18n.language === "en" ? "uz" : "en");
  };

  return (
    <Navbar className="mx-auto max-w-screen-xl p-2 lg:rounded-full lg:pl-6 sticky top-2 z-50 shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
          <img src="/rent.png" alt="logo" className="w-10 h-10 rounded-full" />
          <Typography variant="h6" className="text-blue-900 dark:text-blue-400">
            715 RENT CAR
          </Typography>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-end">
          <Button variant="text" onClick={() => navigate("/comfort")} className="text-gray-700 dark:text-gray-300">
            {t("navbar.comfort")}
          </Button>
          <Button variant="text" onClick={() => navigate("/sport")} className="text-gray-700 dark:text-gray-300">
            {t("navbar.sport")}
          </Button>
          <Button variant="text" onClick={() => navigate("/docs")} className="text-gray-700 dark:text-gray-300">
            {t("navbar.docs")}
          </Button>
          <Button variant="text" onClick={() => navigate("/contacts")} className="text-gray-700 dark:text-gray-300">
            {t("navbar.contacts")}
          </Button>

          <IconButton variant="text" onClick={() => setDark(!dark)}>
            {dark ? <SunIcon className="h-5 w-5 text-yellow-500" /> : <MoonIcon className="h-5 w-5 text-gray-800" />}
          </IconButton>

          <IconButton variant="text" onClick={changeLang}>
            🌐 {i18n.language.toUpperCase()}
          </IconButton>
        </div>
      </div>
    </Navbar>
  );
}
