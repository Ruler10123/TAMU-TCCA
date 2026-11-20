import type { StaticImageData } from "next/image";
import adoptAStreet from "../../public/adopt-a-street.jpg";
import campusCleanup from "../../public/campus-cleanup.jpg";
import dumplings from "../../public/dumplings-cultural-exchange.jpg";
import houston from "../../public/houston-based.jpg";
import humanitarian from "../../public/humanitarian-workshops.jpg";
import origami from "../../public/origami.jpg";
import potluck from "../../public/potluck.jpg";

export type Photo = {
  src: StaticImageData;
  title: string;
  caption: string;
};

export const heroPhoto: Photo = {
  src: adoptAStreet,
  title: "Adopt a Street",
  caption: "Members after an Adopt-a-Street cleanup, under the sign with our name on it.",
};

export const gallery: Photo[] = [
  { src: origami, title: "Origami for disaster relief", caption: "An origami workshop that raised money for disaster relief." },
  { src: campusCleanup, title: "Campus cleanup", caption: "Picking up litter around the Texas A&M campus." },
  { src: dumplings, title: "Dumpling making", caption: "Folding dumplings together at a cultural workshop." },
  { src: houston, title: "Visiting Tzu Chi in Houston", caption: "Sharing a meal with Tzu Chi volunteers in Houston." },
  { src: humanitarian, title: "Humanitarian workshops", caption: "A workshop in a classroom at the Tzu Chi Humanistic School." },
  { src: potluck, title: "Potluck", caption: "Dishes from a member potluck." },
];
