import fs from "fs";
import path from "path";

const datasetPath = path.join(process.cwd(), "database/lfw-deepfunneled");

export function loadDataset() {
  const people = fs.readdirSync(datasetPath);
  return people.map(person => {
    const images = fs.readdirSync(path.join(datasetPath, person));
    return {
      name: person,
      images: images.map(img => path.join(datasetPath, person, img))
    };
  });
}
