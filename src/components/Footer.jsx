import React from "react";
import { Typography } from "@material-tailwind/react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="py-6 text-center border-t border-gray-300 dark:border-gray-700">
      <Typography variant="small" color="gray" className="dark:text-gray-400">
        {t("footer.rights")}
      </Typography>
    </footer>
  );
}
