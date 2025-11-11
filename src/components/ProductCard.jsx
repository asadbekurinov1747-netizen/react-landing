import React, { useState } from "react";
import { Card, CardBody, CardFooter, Typography, Button, IconButton } from "@material-tailwind/react";
import { HeartIcon } from "@heroicons/react/24/solid";
import { useTranslation } from "react-i18next";

export default function ProductCard({ item }) {
  const [liked, setLiked] = useState(false);
  const { t } = useTranslation();

  const toggleLike = () => setLiked(!liked);

  return (
    <Card className="shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 
      bg-white dark:bg-gray-800 dark:text-gray-100 relative overflow-hidden group">
      <div className="relative">
        <img
          src={item.img || "https://via.placeholder.com/300x200"}
          alt={item.name}
          className="w-full h-48 object-cover rounded-t-xl transition-transform duration-300 group-hover:scale-105"
        />

        <IconButton
          size="sm"
          className={`absolute top-3 right-3 rounded-full transition-all duration-300 ${
            liked ? "bg-red-500 hover:bg-red-600" : "bg-white hover:bg-gray-200"
          }`}
          onClick={toggleLike}
        >
          <HeartIcon
            className={`h-5 w-5 transition-colors duration-300 ${
              liked ? "text-white" : "text-gray-400"
            }`}
          />
        </IconButton>
      </div>

      <CardBody className="text-center">
        <Typography variant="h6" color="blue-gray" className="dark:text-white mb-1">
          {item.name}
        </Typography>
        <Typography color="gray" className="dark:text-gray-300 text-sm mb-3">
          {item.desc || t("product.noDesc")}
        </Typography>
        <Typography color="blue" className="font-semibold text-lg dark:text-blue-900">
          ${item.price || "100"} / day
        </Typography>
      </CardBody>

      <CardFooter className="pt-0 flex justify-center">
        <Button color="blue" className="dark:bg-gray-700 dark:hover:bg-gray-600 transition-all duration-200">
          {t("product.rent")}
        </Button>
      </CardFooter>
    </Card>
  );
}
