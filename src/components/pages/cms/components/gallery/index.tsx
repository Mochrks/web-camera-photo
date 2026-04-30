"use client";

import React from "react";
import { useGallery } from "./gallery-hook";
import { GalleryUI } from "./gallery-ui";

const Gallery = () => {
  const gallery = useGallery();
  return <GalleryUI {...gallery} />;
};

export default Gallery;
